"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import {
  clearAdminSession,
  clearInvestorSession,
  getAdminSession,
  getInvestorSession,
  hashPassword,
  matches,
  setAdminSession,
  setInvestorSession,
  verifyPassword,
} from "@/lib/auth/session";
import { getDataBankHtml, getDataBankToc } from "@/lib/databank";
import { demo, isDemoMode } from "@/lib/demo/store";

async function requireInvestor() {
  const session = await getInvestorSession();
  if (!session.unlocked || !session.accountId) return null;
  if (isDemoMode()) {
    const acct = demo.getAccount(session.accountId);
    // Cold serverless instances recreate memory; signed session is enough for demo.
    if (acct && !acct.active) return null;
    return { db: null as ReturnType<typeof getSupabaseAdmin> | null, accountId: session.accountId, session, demo: true as const };
  }
  const db = getSupabaseAdmin();
  const { data: acct } = await db
    .from("investor_accounts")
    .select("active")
    .eq("id", session.accountId)
    .maybeSingle();
  if (!acct?.active) return null;
  return { db, accountId: session.accountId, session, demo: false as const };
}

async function requireAdmin() {
  const session = await getAdminSession();
  if (!session.admin) return null;
  if (isDemoMode()) return { demo: true as const, db: null };
  return { demo: false as const, db: getSupabaseAdmin() };
}

export async function investorLogin(formData: FormData) {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase()
    .slice(0, 200);
  const password = String(formData.get("password") ?? "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) {
    return { ok: false as const, error: "Please enter your email and password." };
  }

  if (isDemoMode()) {
    const acct = demo.getAccountByEmail(email);
    if (!acct || !(await verifyPassword(password, acct.password_hash))) {
      return { ok: false as const, error: "Incorrect email or password." };
    }
    if (!acct.active) {
      return { ok: false as const, error: "Your access has been revoked. Please contact Wellness Tech." };
    }
    await setInvestorSession({
      unlocked: true,
      accountId: acct.id,
      name: acct.name,
      email: acct.email,
    });
    demo.touchSignIn(acct.id);
    demo.addActivity(acct.id, "login", "Investor Data Room sign-in");
    demo.addActivity(acct.id, "portal_opened", "");
    revalidatePath("/");
    revalidatePath("/investors");
    revalidatePath("/joa");
    revalidatePath("/kian");
    revalidatePath("/login");
    return { ok: true as const };
  }

  const db = getSupabaseAdmin();
  const { data: acct } = await db
    .from("investor_accounts")
    .select("id, name, email, password_hash, active")
    .eq("email", email)
    .maybeSingle();
  if (!acct || !(await verifyPassword(password, acct.password_hash))) {
    return { ok: false as const, error: "Incorrect email or password." };
  }
  if (!acct.active) {
    return { ok: false as const, error: "Your access has been revoked. Please contact Wellness Tech." };
  }
  await setInvestorSession({
    unlocked: true,
    accountId: acct.id,
    name: acct.name,
    email: acct.email,
  });
  try {
    await db.from("investor_access_log").insert({ name: acct.name, email: acct.email });
    await db.from("investor_accounts").update({ last_sign_in_at: new Date().toISOString() }).eq("id", acct.id);
    await db.from("investor_activity").insert({
      account_id: acct.id,
      action: "login",
      detail: "Investor Data Room sign-in",
    });
    await db.from("investor_activity").insert({
      account_id: acct.id,
      action: "portal_opened",
      detail: "",
    });
  } catch (e) {
    console.error("investor log insert failed", e);
  }
  revalidatePath("/");
  revalidatePath("/investors");
  revalidatePath("/joa");
  revalidatePath("/kian");
  revalidatePath("/login");
  return { ok: true as const };
}

export async function investorLogout() {
  const session = await getInvestorSession();
  if (session.accountId) {
    try {
      if (isDemoMode()) {
        demo.addActivity(session.accountId, "logout", "Investor Data Room sign-out");
      } else {
        const db = getSupabaseAdmin();
        await db.from("investor_activity").insert({
          account_id: session.accountId,
          action: "logout",
          detail: "Investor Data Room sign-out",
        });
      }
    } catch (e) {
      console.error("investor logout log failed", e);
    }
  }
  await clearInvestorSession();
  revalidatePath("/");
  revalidatePath("/investors");
  revalidatePath("/joa");
  revalidatePath("/kian");
  revalidatePath("/login");
  return { ok: true as const };
}

export async function getDataBankState() {
  const session = await getInvestorSession();
  if (!session.unlocked || !session.accountId) return { unlocked: false as const };

  if (isDemoMode()) {
    const acct = demo.getAccount(session.accountId);
    // Serverless cold starts recreate the in-memory store; trust a valid signed session.
    if (acct && !acct.active) return { unlocked: false as const };
    if (acct) demo.addActivity(session.accountId, "data_bank_viewed", "");
    return {
      unlocked: true as const,
      name: acct?.name ?? session.name ?? "Investor",
      html: getDataBankHtml(),
      toc: getDataBankToc(),
    };
  }

  const db = getSupabaseAdmin();
  const { data: acct } = await db
    .from("investor_accounts")
    .select("active, name")
    .eq("id", session.accountId)
    .maybeSingle();
  if (!acct?.active) {
    return { unlocked: false as const };
  }
  try {
    await db.from("investor_activity").insert({
      account_id: session.accountId,
      action: "data_bank_viewed",
      detail: "",
    });
  } catch (e) {
    console.error("data_bank_viewed log failed", e);
  }
  return {
    unlocked: true as const,
    name: acct.name ?? session.name ?? "",
    html: getDataBankHtml(),
    toc: getDataBankToc(),
  };
}

export async function adminLogin(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const expected = process.env.INVESTOR_LOG_ADMIN_PASSWORD ?? (isDemoMode() ? "AdminLocal1!" : "");
  if (!expected) return { ok: false as const, error: "The admin password has not been set yet." };
  if (!matches(password, expected)) return { ok: false as const, error: "Incorrect admin password." };
  await setAdminSession({ admin: true });
  revalidatePath("/investors/log");
  return { ok: true as const };
}

export async function adminLogout() {
  await clearAdminSession();
  revalidatePath("/investors/log");
  return { ok: true as const };
}

export async function getPortalExtras() {
  const inv = await requireInvestor();
  if (!inv) return { ok: false as const };
  if (inv.demo) {
    return { ok: true as const, docs: demo.listDocs(), funding: demo.getFunding() };
  }
  const [{ data: docs }, { data: funding }] = await Promise.all([
    inv.db!
      .from("investor_documents")
      .select("id, title, description, file_name, size_bytes, created_at")
      .order("created_at", { ascending: false }),
    inv.db!.from("investor_funding").select("goal, raised, investor_count, updated_at").eq("id", 1).maybeSingle(),
  ]);
  return { ok: true as const, docs: docs ?? [], funding: funding ?? { goal: 3000000, raised: 0, investor_count: 0 } };
}

export async function sendInvestorMessage(formData: FormData) {
  const inv = await requireInvestor();
  if (!inv) return { ok: false as const, error: "Please sign in again." };
  const subject = String(formData.get("subject") ?? "").trim().slice(0, 200);
  const message = String(formData.get("message") ?? "").trim().slice(0, 5000);
  if (!subject || !message) return { ok: false as const, error: "Subject and message are required." };
  if (inv.demo) {
    demo.sendMessage({
      account_id: inv.accountId,
      name: inv.session.name ?? "",
      email: inv.session.email ?? "",
      subject,
      message,
      direction: "to_admin",
    });
  } else {
    await inv.db!.from("investor_messages").insert({
      account_id: inv.accountId,
      name: inv.session.name ?? "",
      email: inv.session.email ?? "",
      subject,
      message,
      direction: "to_admin",
    });
  }
  revalidatePath("/investors");
  return { ok: true as const };
}

export async function listInvestorQuestions() {
  const inv = await requireInvestor();
  if (!inv) return [];
  if (inv.demo) return demo.listQuestionsFor(inv.accountId);
  const { data } = await inv.db!
    .from("investor_questions")
    .select("id, question, answer, status, created_at, answered_at")
    .eq("account_id", inv.accountId)
    .order("created_at", { ascending: true })
    .limit(200);
  return data ?? [];
}

export async function askDataBank(formData: FormData) {
  const inv = await requireInvestor();
  if (!inv) return { ok: false as const, error: "Please sign in again." };
  const question = String(formData.get("question") ?? "").trim().slice(0, 1000);
  if (!question) return { ok: false as const, error: "Please type a question." };

  try {
    if (inv.demo) {
      const row = demo.askQuestion(inv.accountId, question);
      revalidatePath("/investors");
      revalidatePath("/investors/log");
      return { ok: true as const, row };
    }
    const { data: row, error } = await inv.db!
      .from("investor_questions")
      .insert({
        account_id: inv.accountId,
        question,
        answer: "",
        status: "pending",
      })
      .select("id, question, answer, status, created_at, answered_at")
      .single();
    if (error) {
      console.error(error);
      return { ok: false as const, error: "Could not save your question. Please try again." };
    }
    await inv.db!.from("investor_activity").insert({
      account_id: inv.accountId,
      action: "question_asked",
      detail: question.slice(0, 200),
    });
    revalidatePath("/investors");
    revalidatePath("/investors/log");
    return { ok: true as const, row };
  } catch (e) {
    console.error(e);
    return { ok: false as const, error: "Something went wrong saving that. Please try again." };
  }
}

export async function answerInvestorQuestion(formData: FormData) {
  const admin = await requireAdmin();
  if (!admin) return { ok: false as const, error: "Unauthorized" };
  const id = String(formData.get("id") ?? "");
  const answer = String(formData.get("answer") ?? "").trim().slice(0, 8000);
  if (!id || !answer) return { ok: false as const, error: "Answer is required." };

  if (admin.demo) {
    const q = demo.answerQuestion(id, answer);
    if (!q) return { ok: false as const, error: "Question not found." };
    revalidatePath("/investors");
    revalidatePath("/investors/log");
    return { ok: true as const };
  }

  const { data: q } = await admin.db!.from("investor_questions").select("account_id").eq("id", id).maybeSingle();
  if (!q) return { ok: false as const, error: "Question not found." };
  await admin.db!
    .from("investor_questions")
    .update({ answer, status: "answered", answered_at: new Date().toISOString() })
    .eq("id", id);
  await admin.db!.from("investor_activity").insert({
    account_id: q.account_id,
    action: "question_answered",
    detail: `Admin answered question ${id.slice(0, 8)}`,
  });
  revalidatePath("/investors");
  revalidatePath("/investors/log");
  return { ok: true as const };
}

export async function logDataBankPdfDownload() {
  const inv = await requireInvestor();
  if (!inv) return { ok: false as const };
  if (inv.demo) {
    demo.addActivity(inv.accountId, "pdf_downloaded", "Investment Data Bank.pdf");
    demo.addActivity(inv.accountId, "document_downloaded", "Investment Data Bank.pdf");
    return { ok: true as const };
  }
  await inv.db!.from("investor_activity").insert({
    account_id: inv.accountId,
    action: "pdf_downloaded",
    detail: "Investment Data Bank.pdf",
  });
  await inv.db!.from("investor_activity").insert({
    account_id: inv.accountId,
    action: "document_downloaded",
    detail: "Investment Data Bank.pdf",
  });
  return { ok: true as const };
}

export async function getInvestorDashboard() {
  const inv = await requireInvestor();
  if (!inv) return { ok: false as const };
  if (inv.demo) {
    const profile = demo.getAccount(inv.accountId)!;
    return {
      ok: true as const,
      profile,
      uploads: demo.listUploadsFor(inv.accountId),
      inbox: demo.listMessagesFor(inv.accountId),
      meetings: demo.listMeetingsFor(inv.accountId),
    };
  }
  const [{ data: profile }, { data: uploads }, { data: inbox }, { data: meetings }] = await Promise.all([
    inv.db!
      .from("investor_accounts")
      .select("name, email, company, phone, job_title, investor_type, preferred_contact")
      .eq("id", inv.accountId)
      .maybeSingle(),
    inv.db!
      .from("investor_uploads")
      .select("id, title, note, file_name, size_bytes, created_at")
      .eq("account_id", inv.accountId)
      .order("created_at", { ascending: false }),
    inv.db!
      .from("investor_messages")
      .select("id, subject, message, direction, read_at, created_at")
      .eq("account_id", inv.accountId)
      .order("created_at", { ascending: false })
      .limit(200),
    inv.db!
      .from("investor_meetings")
      .select("id, preferred_at, alternate_at, format, topic, status, admin_note, created_at")
      .eq("account_id", inv.accountId)
      .order("preferred_at", { ascending: false }),
  ]);
  return {
    ok: true as const,
    profile: profile!,
    uploads: uploads ?? [],
    inbox: inbox ?? [],
    meetings: meetings ?? [],
  };
}

export async function updateInvestorProfile(formData: FormData) {
  const inv = await requireInvestor();
  if (!inv) return { ok: false as const, error: "Please sign in again." };
  const data = {
    name: String(formData.get("name") ?? "").trim().slice(0, 120),
    company: String(formData.get("company") ?? "").trim().slice(0, 150),
    phone: String(formData.get("phone") ?? "").trim().slice(0, 40),
    job_title: String(formData.get("job_title") ?? "").trim().slice(0, 120),
    investor_type: String(formData.get("investor_type") ?? "").trim().slice(0, 60),
    preferred_contact: String(formData.get("preferred_contact") ?? "") === "phone" ? "phone" : "email",
  };
  if (!data.name) return { ok: false as const, error: "Name is required." };
  if (inv.demo) {
    demo.updateProfile(inv.accountId, data);
  } else {
    const { error } = await inv.db!.from("investor_accounts").update(data).eq("id", inv.accountId);
    if (error) return { ok: false as const, error: "Could not save your profile." };
  }
  await setInvestorSession({ ...inv.session, name: data.name });
  revalidatePath("/investors");
  return { ok: true as const };
}

export async function requestMeeting(formData: FormData) {
  const inv = await requireInvestor();
  if (!inv) return { ok: false as const, error: "Please sign in again." };
  const preferred_at = String(formData.get("preferred_at") ?? "");
  const topic = String(formData.get("topic") ?? "").trim().slice(0, 2000);
  const format = String(formData.get("format") ?? "video");
  if (!preferred_at || !topic) return { ok: false as const, error: "Preferred time and topic are required." };
  if (inv.demo) {
    demo.addMeeting({
      account_id: inv.accountId,
      preferred_at: new Date(preferred_at).toISOString(),
      alternate_at: formData.get("alternate_at")
        ? new Date(String(formData.get("alternate_at"))).toISOString()
        : null,
      format,
      topic,
    });
  } else {
    await inv.db!.from("investor_meetings").insert({
      account_id: inv.accountId,
      preferred_at: new Date(preferred_at).toISOString(),
      alternate_at: formData.get("alternate_at")
        ? new Date(String(formData.get("alternate_at"))).toISOString()
        : null,
      format,
      topic,
    });
  }
  revalidatePath("/investors");
  return { ok: true as const };
}

export async function getAdminBundle() {
  const admin = await requireAdmin();
  if (!admin) return { unlocked: false as const };

  if (admin.demo) {
    const acts = demo.listActivity();
    const stats = new Map<
      string,
      { portal: number; databank: number; questions: number; downloads: number; logins: number; last: string | null }
    >();
    for (const a of acts) {
      const s = stats.get(a.account_id) ?? {
        portal: 0,
        databank: 0,
        questions: 0,
        downloads: 0,
        logins: 0,
        last: null,
      };
      if (!s.last) s.last = a.created_at;
      if (a.action === "portal_opened") s.portal++;
      else if (a.action === "data_bank_viewed") s.databank++;
      else if (a.action === "question_asked") s.questions++;
      else if (a.action === "document_downloaded" || a.action === "pdf_downloaded") s.downloads++;
      else if (a.action === "login") s.logins++;
      stats.set(a.account_id, s);
    }
    return {
      unlocked: true as const,
      accounts: demo.listAccounts().map((r) => ({
        ...r,
        activity: stats.get(r.id) ?? {
          portal: 0,
          databank: 0,
          questions: 0,
          downloads: 0,
          logins: 0,
          last: null,
        },
      })),
      log: demo.listAccessLog(),
      visitors: demo.listVisitors(),
      funding: demo.getFunding(),
      docs: demo.listDocs(),
      messages: demo.listAllMessages(),
      meetings: demo.listAllMeetings(),
      uploads: demo.listAllUploads(),
      questions: demo.listAllQuestions(),
      activity: acts,
    };
  }

  const db = admin.db!;
  const [
    { data: accounts },
    { data: log },
    { data: visitors },
    { data: funding },
    { data: docs },
    { data: messages },
    { data: meetings },
    { data: uploads },
    { data: acts },
    { data: questions },
  ] = await Promise.all([
    db
      .from("investor_accounts")
      .select(
        "id, name, email, active, created_at, last_sign_in_at, company, phone, job_title, investor_type, preferred_contact",
      )
      .order("created_at", { ascending: false }),
    db.from("investor_access_log").select("id, name, email, signed_in_at").order("signed_in_at", { ascending: false }).limit(1000),
    db
      .from("site_visitor_log")
      .select("id, visitor_id, event, path, device, created_at")
      .order("created_at", { ascending: false })
      .limit(1000),
    db.from("investor_funding").select("goal, raised, investor_count, updated_at").eq("id", 1).maybeSingle(),
    db
      .from("investor_documents")
      .select("id, title, description, file_name, size_bytes, created_at")
      .order("created_at", { ascending: false }),
    db
      .from("investor_messages")
      .select("id, name, email, subject, message, direction, created_at")
      .order("created_at", { ascending: false })
      .limit(500),
    db
      .from("investor_meetings")
      .select("id, account_id, preferred_at, alternate_at, format, topic, status, admin_note")
      .order("created_at", { ascending: false })
      .limit(500),
    db
      .from("investor_uploads")
      .select("id, account_id, title, note, file_name, size_bytes, created_at")
      .order("created_at", { ascending: false })
      .limit(500),
    db
      .from("investor_activity")
      .select("id, account_id, action, detail, created_at")
      .order("created_at", { ascending: false })
      .limit(10000),
    db
      .from("investor_questions")
      .select("id, account_id, question, answer, status, created_at, answered_at")
      .order("created_at", { ascending: false })
      .limit(500),
  ]);

  const stats = new Map<
    string,
    { portal: number; databank: number; questions: number; downloads: number; logins: number; last: string | null }
  >();
  for (const a of acts ?? []) {
    const s = stats.get(a.account_id) ?? {
      portal: 0,
      databank: 0,
      questions: 0,
      downloads: 0,
      logins: 0,
      last: null,
    };
    if (!s.last) s.last = a.created_at;
    if (a.action === "portal_opened") s.portal++;
    else if (a.action === "data_bank_viewed") s.databank++;
    else if (a.action === "question_asked") s.questions++;
    else if (a.action === "document_downloaded" || a.action === "pdf_downloaded") s.downloads++;
    else if (a.action === "login") s.logins++;
    stats.set(a.account_id, s);
  }

  return {
    unlocked: true as const,
    accounts: (accounts ?? []).map((r) => ({
      ...r,
      activity: stats.get(r.id) ?? {
        portal: 0,
        databank: 0,
        questions: 0,
        downloads: 0,
        logins: 0,
        last: null,
      },
    })),
    log: log ?? [],
    visitors: visitors ?? [],
    funding: funding ?? { goal: 3000000, raised: 0, investor_count: 0 },
    docs: docs ?? [],
    messages: messages ?? [],
    meetings: meetings ?? [],
    uploads: uploads ?? [],
    questions: questions ?? [],
    activity: acts ?? [],
  };
}

export async function createInvestorAccount(formData: FormData) {
  const admin = await requireAdmin();
  if (!admin) return { ok: false as const, error: "Unauthorized" };
  const name = String(formData.get("name") ?? "").trim().slice(0, 100);
  const email = String(formData.get("email") ?? "").trim().toLowerCase().slice(0, 200);
  const password = String(formData.get("password") ?? "");
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false as const, error: "Enter a name and valid email." };
  }
  if (password.length < 8) return { ok: false as const, error: "Password must be at least 8 characters." };
  const password_hash = await hashPassword(password);

  if (admin.demo) {
    const res = demo.createAccount({ name, email, password_hash });
    if (!res.ok) {
      return {
        ok: false as const,
        error: res.error === "duplicate" ? "An account with this email already exists." : "Could not create account.",
      };
    }
    revalidatePath("/investors/log");
    return { ok: true as const };
  }

  const { error } = await admin.db!.from("investor_accounts").insert({ name, email, password_hash });
  if (error) {
    return {
      ok: false as const,
      error: error.code === "23505" ? "An account with this email already exists." : "Could not create account.",
    };
  }
  revalidatePath("/investors/log");
  return { ok: true as const };
}

export async function setInvestorActive(id: string, active: boolean) {
  const admin = await requireAdmin();
  if (!admin) return { ok: false as const };
  if (admin.demo) demo.setActive(id, active);
  else await admin.db!.from("investor_accounts").update({ active }).eq("id", id);
  revalidatePath("/investors/log");
  return { ok: true as const };
}

export async function updateFunding(formData: FormData) {
  const admin = await requireAdmin();
  if (!admin) return { ok: false as const, error: "Unauthorized" };
  const goal = Number(formData.get("goal"));
  const raised = Number(formData.get("raised"));
  const investor_count = Number(formData.get("investor_count"));
  if (!goal) return { ok: false as const, error: "Enter a funding goal." };
  if (admin.demo) demo.setFunding(goal, raised, investor_count);
  else
    await admin.db!
      .from("investor_funding")
      .upsert({ id: 1, goal, raised, investor_count, updated_at: new Date().toISOString() });
  revalidatePath("/investors/log");
  return { ok: true as const };
}

export async function updateMeetingStatus(formData: FormData) {
  const admin = await requireAdmin();
  if (!admin) return { ok: false as const };
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "pending");
  const admin_note = String(formData.get("admin_note") ?? "").slice(0, 500);
  if (admin.demo) demo.updateMeeting(id, status, admin_note);
  else await admin.db!.from("investor_meetings").update({ status, admin_note }).eq("id", id);
  revalidatePath("/investors/log");
  return { ok: true as const };
}

export async function sendMessageToInvestor(formData: FormData) {
  const admin = await requireAdmin();
  if (!admin) return { ok: false as const, error: "Unauthorized" };
  const accountId = String(formData.get("accountId") ?? "");
  const subject = String(formData.get("subject") ?? "").trim().slice(0, 200);
  const message = String(formData.get("message") ?? "").trim().slice(0, 5000);
  if (!accountId || !subject || !message) return { ok: false as const, error: "All fields required." };

  if (admin.demo) {
    const acct = demo.getAccount(accountId);
    if (!acct) return { ok: false as const, error: "Investor not found." };
    demo.sendMessage({
      account_id: accountId,
      name: "Wellness Tech",
      email: "investors@wellnesstech.com",
      subject,
      message,
      direction: "to_investor",
    });
    revalidatePath("/investors/log");
    return { ok: true as const };
  }

  const { data: acct } = await admin.db!.from("investor_accounts").select("name, email").eq("id", accountId).maybeSingle();
  if (!acct) return { ok: false as const, error: "Investor not found." };
  await admin.db!.from("investor_messages").insert({
    account_id: accountId,
    name: "Wellness Tech",
    email: "investors@wellnesstech.com",
    subject,
    message,
    direction: "to_investor",
  });
  revalidatePath("/investors/log");
  return { ok: true as const };
}

export async function logSitePage(path: string) {
  try {
    if (isDemoMode()) {
      demo.addVisitor(path);
      return;
    }
    const db = getSupabaseAdmin();
    await db.from("site_visitor_log").insert({
      visitor_id: "V-NEXT",
      event: "page_view",
      path: path.slice(0, 200),
      device: "Computer · Next",
    });
  } catch {
    /* ignore local logging failures */
  }
}
