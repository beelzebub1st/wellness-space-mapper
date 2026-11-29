import { createServerFn } from "@tanstack/react-start";
import { useSession, getRequestHeader } from "@tanstack/react-start/server";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { sessionCookieOptions } from "@/lib/session-cookie";

type InvestorSession = { unlocked?: boolean; accountId?: string; name?: string; email?: string };

function sessionConfig() {
  return {
    password: process.env["INVESTOR_SESSION_SECRET"] ?? "",
    name: "wt-investor",
    maxAge: 60 * 60 * 8,
    cookie: sessionCookieOptions(),
  };
}

// Sign-in is remembered by a cookie AND by a signed token the browser sends in a header,
// because embedded/privacy-strict browsers often drop cookies.
type SessCfg = ReturnType<typeof sessionConfig>;
function signToken(data: object, cfg: SessCfg) {
  const body = Buffer.from(JSON.stringify({ d: data, exp: Date.now() + cfg.maxAge * 1000 })).toString("base64url");
  const sig = createHmac("sha256", cfg.password + "|" + cfg.name).update(body).digest("base64url");
  return `${body}.${sig}`;
}
function readToken<T>(token: string, cfg: SessCfg): T | null {
  const [body, sig] = token.split(".");
  if (!body || !sig || !cfg.password) return null;
  const expected = createHmac("sha256", cfg.password + "|" + cfg.name).update(body).digest("base64url");
  if (!matches(sig, expected)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as { d: T; exp: number };
    return p.exp > Date.now() ? p.d : null;
  } catch { return null; }
}
async function wtSession<T extends object>(cfg: SessCfg) {
  const s = await useSession<T>(cfg);
  let data = (s.data ?? {}) as T;
  if (Object.keys(data).length === 0) {
    const tok = getRequestHeader("x-" + cfg.name);
    const d = tok ? readToken<T>(tok, cfg) : null;
    if (d) data = d;
  }
  return { data, update: async (d: T): Promise<void> => { await s.update(d); }, clear: async (): Promise<void> => { await s.clear(); } };
}

function matches(input: string, expected: string) {
  const a = createHash("sha256").update(input, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}

async function hashPassword(password: string, saltHex?: string) {
  const salt = saltHex ? Uint8Array.from(saltHex.match(/../g)!.map((h) => parseInt(h, 16))) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, key, 256);
  const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${hex(salt)}:${hex(new Uint8Array(bits))}`;
}

async function verifyPassword(password: string, stored: string) {
  const [salt] = stored.split(":");
  if (!salt) return false;
  return matches(await hashPassword(password, salt), stored);
}

export const investorLogin = createServerFn({ method: "POST" })
  .inputValidator((d: { email: string; password: string }) => ({
    email: String(d.email ?? "").trim().toLowerCase().slice(0, 200),
    password: String(d.password ?? ""),
  }))
  .handler(async ({ data }) => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || !data.password)
      return { ok: false as const, reason: "invalid_details" as const, error: "Please enter your email and password." };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: acct } = await supabaseAdmin
      .from("investor_accounts").select("id, name, email, password_hash, active").eq("email", data.email).maybeSingle();
    if (!acct || !(await verifyPassword(data.password, acct.password_hash)))
      return { ok: false as const, reason: "wrong_password" as const, error: "Incorrect email or password." };
    if (!acct.active)
      return { ok: false as const, reason: "revoked" as const, error: "Your access has been revoked. Please contact Wellness Tech." };
    const session = await wtSession<InvestorSession>(sessionConfig());
    const sessData = { unlocked: true, accountId: acct.id, name: acct.name, email: acct.email };
    await session.update(sessData);
    try {
      await supabaseAdmin.from("investor_access_log").insert({ name: acct.name, email: acct.email });
      await supabaseAdmin.from("investor_accounts").update({ last_sign_in_at: new Date().toISOString() }).eq("id", acct.id);
    } catch (e) {
      console.error("investor log insert failed", e);
    }
    return { ok: true as const, token: signToken(sessData, sessionConfig()) };
  });

export const getDataBank = createServerFn({ method: "GET" }).handler(async () => {
  const session = await wtSession<InvestorSession>(sessionConfig());
  if (!session.data.unlocked || !session.data.accountId) return { unlocked: false as const };
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: acct } = await supabaseAdmin.from("investor_accounts").select("active, name").eq("id", session.data.accountId).maybeSingle();
  if (!acct?.active) {
    await session.clear();
    return { unlocked: false as const };
  }
  await logActivity(supabaseAdmin, session.data.accountId, "data_bank_viewed");
  const { getDataBankHtml } = await import("../server/databank.server");
  return { unlocked: true as const, name: acct.name ?? session.data.name ?? "", html: getDataBankHtml() };
});

export const investorLogout = createServerFn({ method: "POST" }).handler(async () => {
  const session = await wtSession<InvestorSession>(sessionConfig());
  await session.clear();
  return { ok: true as const };
});

type AdminSession = { admin?: boolean };
function adminSessionConfig() {
  return { ...sessionConfig(), name: "wt-investor-admin" };
}

export const adminLogin = createServerFn({ method: "POST" })
  .inputValidator((d: { password: string }) => ({ password: String(d.password ?? "") }))
  .handler(async ({ data }) => {
    const expected = process.env["INVESTOR_LOG_ADMIN_PASSWORD"];
    if (!expected) return { ok: false as const, error: "The admin password has not been set yet." };
    if (!matches(data.password, expected)) return { ok: false as const, error: "Incorrect admin password." };
    const session = await wtSession<AdminSession>(adminSessionConfig());
    await session.update({ admin: true });
    return { ok: true as const, token: signToken({ admin: true }, adminSessionConfig()) };
  });

export const getInvestorLog = createServerFn({ method: "GET" }).handler(async () => {
  const session = await wtSession<AdminSession>(adminSessionConfig());
  if (!session.data.admin) return { unlocked: false as const };
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("investor_access_log")
    .select("id, name, email, signed_in_at")
    .order("signed_in_at", { ascending: false })
    .limit(1000);
  if (error) console.error(error);
  return { unlocked: true as const, rows: data ?? [] };
});

export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  const session = await wtSession<AdminSession>(adminSessionConfig());
  await session.clear();
  return { ok: true as const };
});

type ActivityAction = "portal_opened" | "data_bank_viewed" | "question_asked" | "document_downloaded";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function logActivity(db: any, accountId: string, action: ActivityAction, detail = "") {
  const { error } = await db.from("investor_activity").insert({ account_id: accountId, action, detail: detail.slice(0, 200) });
  if (error) console.error("log activity failed", error);
}

async function requireAdmin() {
  const session = await wtSession<AdminSession>(adminSessionConfig());
  if (!session.data.admin) throw new Error("Unauthorized");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

export const listInvestorAccounts = createServerFn({ method: "GET" }).handler(async () => {
  const session = await wtSession<AdminSession>(adminSessionConfig());
  if (!session.data.admin) return { unlocked: false as const, rows: [] };
  const db = await requireAdmin();
  const [{ data }, { data: acts }] = await Promise.all([
    db.from("investor_accounts").select("id, name, email, active, created_at, last_sign_in_at").order("created_at", { ascending: false }),
    db.from("investor_activity").select("account_id, action, created_at").order("created_at", { ascending: false }).limit(10000),
  ]);
  const stats = new Map<string, { portal: number; databank: number; questions: number; downloads: number; last: string | null }>();
  for (const a of acts ?? []) {
    const s = stats.get(a.account_id) ?? { portal: 0, databank: 0, questions: 0, downloads: 0, last: null };
    if (!s.last) s.last = a.created_at;
    if (a.action === "portal_opened") s.portal++;
    else if (a.action === "data_bank_viewed") s.databank++;
    else if (a.action === "question_asked") s.questions++;
    else if (a.action === "document_downloaded") s.downloads++;
    stats.set(a.account_id, s);
  }
  const rows = (data ?? []).map((r) => ({ ...r, activity: stats.get(r.id) ?? { portal: 0, databank: 0, questions: 0, downloads: 0, last: null } }));
  return { unlocked: true as const, rows };
});

export const createInvestorAccount = createServerFn({ method: "POST" })
  .inputValidator((d: { name: string; email: string; password: string }) => ({
    name: String(d.name ?? "").trim().slice(0, 100),
    email: String(d.email ?? "").trim().toLowerCase().slice(0, 200),
    password: String(d.password ?? ""),
  }))
  .handler(async ({ data }) => {
    const db = await requireAdmin();
    if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { ok: false as const, error: "Enter a name and valid email." };
    if (data.password.length < 8) return { ok: false as const, error: "Password must be at least 8 characters." };
    const { error } = await db.from("investor_accounts").insert({ name: data.name, email: data.email, password_hash: await hashPassword(data.password) });
    if (error) return { ok: false as const, error: error.code === "23505" ? "An account with this email already exists." : "Could not create account." };
    return { ok: true as const };
  });

export const setInvestorActive = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string; active: boolean }) => ({ id: String(d.id), active: Boolean(d.active) }))
  .handler(async ({ data }) => {
    const db = await requireAdmin();
    await db.from("investor_accounts").update({ active: data.active }).eq("id", data.id);
    return { ok: true as const };
  });

export const resetInvestorPassword = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string; password: string }) => ({ id: String(d.id), password: String(d.password ?? "") }))
  .handler(async ({ data }) => {
    const db = await requireAdmin();
    if (data.password.length < 8) return { ok: false as const, error: "Password must be at least 8 characters." };
    await db.from("investor_accounts").update({ password_hash: await hashPassword(data.password) }).eq("id", data.id);
    return { ok: true as const };
  });

async function requireInvestor() {
  const session = await wtSession<InvestorSession>(sessionConfig());
  if (!session.data.unlocked || !session.data.accountId) return null;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: acct } = await supabaseAdmin.from("investor_accounts").select("active").eq("id", session.data.accountId).maybeSingle();
  if (!acct?.active) return null;
  return { db: supabaseAdmin, accountId: session.data.accountId };
}

export const listInvestorQuestions = createServerFn({ method: "GET" }).handler(async () => {
  const inv = await requireInvestor();
  if (!inv) return [];
  const { data } = await inv.db.from("investor_questions").select("id, question, answer, created_at")
    .eq("account_id", inv.accountId).order("created_at", { ascending: true }).limit(200);
  return data ?? [];
});

export const askDataBank = createServerFn({ method: "POST" })
  .inputValidator((d: { question: string }) => ({ question: String(d.question ?? "").trim().slice(0, 1000) }))
  .handler(async ({ data }) => {
    const inv = await requireInvestor();
    if (!inv) return { ok: false as const, error: "Please sign in again." };
    if (!data.question) return { ok: false as const, error: "Please type a question." };
    const { generateResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    const raw = (await import("../server/databank.md?raw")).default;
    const { data: past } = await inv.db.from("investor_questions").select("question, answer")
      .eq("account_id", inv.accountId).order("created_at", { ascending: false }).limit(6);
    const history = (past ?? []).reverse().flatMap((p) => [
      { role: "user" as const, content: p.question },
      { role: "assistant" as const, content: p.answer },
    ]);
    try {
      const res = await generateResponse({
        model: "openai/gpt-6.1-terra",
        instructions:
          "You answer investor questions about Wellness Tech Holdings using ONLY the Investment Data Bank below. " +
          "Quote figures exactly. If the answer is not in the Data Bank, say so and suggest contacting Wellness Tech. " +
          "Do not give personal financial advice. Be concise and use markdown.\n\n=== INVESTMENT DATA BANK ===\n" + raw,
        input: [...history, { role: "user" as const, content: data.question }],
      });
      let answer = "";
      for (const item of res.output ?? []) {
        if (item.type === "message") for (const c of item.content) if (c.type === "output_text") answer += c.text;
      }
      answer = answer.trim() || "Sorry, I couldn't produce an answer. Please try rephrasing.";
      const { data: row, error } = await inv.db.from("investor_questions")
        .insert({ account_id: inv.accountId, question: data.question, answer })
        .select("id, question, answer, created_at").single();
      if (error) console.error("save question failed", error);
      await logActivity(inv.db, inv.accountId, "question_asked");
      return { ok: true as const, row: row ?? { id: crypto.randomUUID(), question: data.question, answer, created_at: new Date().toISOString() } };
    } catch (e) {
      console.error("askDataBank failed", e);
      const msg = e instanceof GatewayError && e.code === "payment_required" ? "The assistant is temporarily unavailable." : "Something went wrong answering that. Please try again.";
      return { ok: false as const, error: msg };
    }
  });

// ---- Portal extras: documents, funding progress, contact messages ----

export const getPortalExtras = createServerFn({ method: "GET" }).handler(async () => {
  const inv = await requireInvestor();
  if (!inv) return { ok: false as const };
  const [{ data: docs }, { data: funding }] = await Promise.all([
    inv.db.from("investor_documents").select("id, title, description, file_name, size_bytes, created_at").order("created_at", { ascending: false }),
    inv.db.from("investor_funding").select("goal, raised, investor_count, updated_at").eq("id", 1).maybeSingle(),
    logActivity(inv.db, inv.accountId, "portal_opened"),
  ]);
  return { ok: true as const, docs: docs ?? [], funding: funding ?? { goal: 3000000, raised: 0, investor_count: 0, updated_at: new Date().toISOString() } };
});

export const getDocumentLink = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string }) => ({ id: String(d.id) }))
  .handler(async ({ data }) => {
    const inv = await requireInvestor();
    if (!inv) return { ok: false as const, error: "Please sign in again." };
    const { data: doc } = await inv.db.from("investor_documents").select("path, file_name").eq("id", data.id).maybeSingle();
    if (!doc) return { ok: false as const, error: "Document not found." };
    const { data: signed, error } = await inv.db.storage.from("investor-docs").createSignedUrl(doc.path, 60, { download: doc.file_name });
    if (error || !signed) return { ok: false as const, error: "Could not prepare the download." };
    await logActivity(inv.db, inv.accountId, "document_downloaded", doc.file_name);
    return { ok: true as const, url: signed.signedUrl };
  });

export const sendInvestorMessage = createServerFn({ method: "POST" })
  .inputValidator((d: { subject: string; message: string }) => ({
    subject: String(d.subject ?? "").trim().slice(0, 150),
    message: String(d.message ?? "").trim().slice(0, 3000),
  }))
  .handler(async ({ data }) => {
    const inv = await requireInvestor();
    if (!inv) return { ok: false as const, error: "Please sign in again." };
    if (!data.subject || !data.message) return { ok: false as const, error: "Please add a subject and message." };
    const { data: acct } = await inv.db.from("investor_accounts").select("name, email").eq("id", inv.accountId).maybeSingle();
    const { error } = await inv.db.from("investor_messages").insert({ account_id: inv.accountId, name: acct?.name ?? "", email: acct?.email ?? "", subject: data.subject, message: data.message });
    if (error) { console.error(error); return { ok: false as const, error: "Could not send your message. Please try again." }; }
    return { ok: true as const };
  });

export const getAdminExtras = createServerFn({ method: "GET" }).handler(async () => {
  const session = await wtSession<AdminSession>(adminSessionConfig());
  if (!session.data.admin) return { unlocked: false as const };
  const db = await requireAdmin();
  const [{ data: docs }, { data: funding }, { data: messages }] = await Promise.all([
    db.from("investor_documents").select("id, title, description, file_name, size_bytes, created_at").order("created_at", { ascending: false }),
    db.from("investor_funding").select("goal, raised, investor_count").eq("id", 1).maybeSingle(),
    db.from("investor_messages").select("id, name, email, subject, message, created_at").eq("direction", "to_admin").order("created_at", { ascending: false }).limit(500),
  ]);
  return { unlocked: true as const, docs: docs ?? [], funding: funding ?? { goal: 3000000, raised: 0, investor_count: 0 }, messages: messages ?? [] };
});

export const updateFunding = createServerFn({ method: "POST" })
  .inputValidator((d: { goal: number; raised: number; investor_count: number }) => ({
    goal: Math.max(0, Number(d.goal) || 0), raised: Math.max(0, Number(d.raised) || 0), investor_count: Math.max(0, Math.floor(Number(d.investor_count) || 0)),
  }))
  .handler(async ({ data }) => {
    const db = await requireAdmin();
    if (!data.goal) return { ok: false as const, error: "Enter a funding goal." };
    await db.from("investor_funding").upsert({ id: 1, ...data, updated_at: new Date().toISOString() });
    return { ok: true as const };
  });

export const uploadInvestorDocument = createServerFn({ method: "POST" })
  .inputValidator((d: { title: string; description: string; fileName: string; contentType: string; base64: string }) => ({
    title: String(d.title ?? "").trim().slice(0, 150),
    description: String(d.description ?? "").trim().slice(0, 500),
    fileName: String(d.fileName ?? "file").replace(/[^\w.\- ]/g, "_").slice(0, 120),
    contentType: String(d.contentType || "application/octet-stream").slice(0, 100),
    base64: String(d.base64 ?? ""),
  }))
  .handler(async ({ data }) => {
    const db = await requireAdmin();
    if (!data.title || !data.base64) return { ok: false as const, error: "Add a title and choose a file." };
    const bytes = Uint8Array.from(atob(data.base64), (c) => c.charCodeAt(0));
    if (bytes.length > 15 * 1024 * 1024) return { ok: false as const, error: "File must be 15 MB or smaller." };
    const path = `${crypto.randomUUID()}/${data.fileName}`;
    const { error } = await db.storage.from("investor-docs").upload(path, bytes, { contentType: data.contentType });
    if (error) { console.error(error); return { ok: false as const, error: "Upload failed." }; }
    await db.from("investor_documents").insert({ title: data.title, description: data.description, path, file_name: data.fileName, size_bytes: bytes.length });
    return { ok: true as const };
  });

export const deleteInvestorDocument = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string }) => ({ id: String(d.id) }))
  .handler(async ({ data }) => {
    const db = await requireAdmin();
    const { data: doc } = await db.from("investor_documents").select("path").eq("id", data.id).maybeSingle();
    if (doc) await db.storage.from("investor-docs").remove([doc.path]);
    await db.from("investor_documents").delete().eq("id", data.id);
    return { ok: true as const };
  });

export const getSiteVisitorLog = createServerFn({ method: "GET" }).handler(async () => {
  const session = await wtSession<AdminSession>(adminSessionConfig());
  if (!session.data.admin) return { unlocked: false as const, rows: [] };
  const db = await requireAdmin();
  const { data } = await db.from("site_visitor_log").select("id, visitor_id, event, path, device, created_at").order("created_at", { ascending: false }).limit(1000);
  return { unlocked: true as const, rows: data ?? [] };
});

// ---- Investor dashboard: profile, uploads, inbox, meetings ----

const MEETING_FORMATS = ["video", "phone", "in_person"] as const;
const MEETING_STATUSES = ["pending", "confirmed", "declined", "cancelled"] as const;

export const getInvestorDashboard = createServerFn({ method: "GET" }).handler(async () => {
  const inv = await requireInvestor();
  if (!inv) return { ok: false as const };
  const [{ data: profile }, { data: uploads }, { data: inbox }, { data: meetings }] = await Promise.all([
    inv.db.from("investor_accounts").select("name, email, company, phone, job_title, investor_type, preferred_contact").eq("id", inv.accountId).maybeSingle(),
    inv.db.from("investor_uploads").select("id, title, note, file_name, size_bytes, created_at").eq("account_id", inv.accountId).order("created_at", { ascending: false }),
    inv.db.from("investor_messages").select("id, subject, message, direction, read_at, created_at").eq("account_id", inv.accountId).order("created_at", { ascending: false }).limit(200),
    inv.db.from("investor_meetings").select("id, preferred_at, alternate_at, format, topic, status, admin_note, created_at").eq("account_id", inv.accountId).order("preferred_at", { ascending: false }),
  ]);
  return { ok: true as const, profile: profile!, uploads: uploads ?? [], inbox: inbox ?? [], meetings: meetings ?? [] };
});

export const updateInvestorProfile = createServerFn({ method: "POST" })
  .inputValidator((d: { name: string; company: string; phone: string; job_title: string; investor_type: string; preferred_contact: string }) => ({
    name: String(d.name ?? "").trim().slice(0, 120),
    company: String(d.company ?? "").trim().slice(0, 150),
    phone: String(d.phone ?? "").trim().slice(0, 40),
    job_title: String(d.job_title ?? "").trim().slice(0, 120),
    investor_type: String(d.investor_type ?? "").trim().slice(0, 60),
    preferred_contact: d.preferred_contact === "phone" ? "phone" : "email",
  }))
  .handler(async ({ data }) => {
    const inv = await requireInvestor();
    if (!inv) return { ok: false as const, error: "Please sign in again." };
    if (!data.name) return { ok: false as const, error: "Name is required." };
    const { error } = await inv.db.from("investor_accounts").update(data).eq("id", inv.accountId);
    if (error) { console.error(error); return { ok: false as const, error: "Could not save your profile." }; }
    const session = await wtSession<InvestorSession>(sessionConfig());
    await session.update({ ...session.data, name: data.name });
    return { ok: true as const };
  });

export const uploadMyDocument = createServerFn({ method: "POST" })
  .inputValidator((d: { title: string; note: string; fileName: string; contentType: string; base64: string }) => ({
    title: String(d.title ?? "").trim().slice(0, 150),
    note: String(d.note ?? "").trim().slice(0, 500),
    fileName: String(d.fileName ?? "file").replace(/[^\w.\- ]/g, "_").slice(0, 120),
    contentType: String(d.contentType || "application/octet-stream").slice(0, 100),
    base64: String(d.base64 ?? ""),
  }))
  .handler(async ({ data }) => {
    const inv = await requireInvestor();
    if (!inv) return { ok: false as const, error: "Please sign in again." };
    if (!data.title || !data.base64) return { ok: false as const, error: "Add a title and choose a file." };
    const bytes = Uint8Array.from(atob(data.base64), (c) => c.charCodeAt(0));
    if (bytes.length > 15 * 1024 * 1024) return { ok: false as const, error: "File must be 15 MB or smaller." };
    const path = `uploads/${inv.accountId}/${crypto.randomUUID()}/${data.fileName}`;
    const { error } = await inv.db.storage.from("investor-docs").upload(path, bytes, { contentType: data.contentType });
    if (error) { console.error(error); return { ok: false as const, error: "Upload failed." }; }
    await inv.db.from("investor_uploads").insert({ account_id: inv.accountId, title: data.title, note: data.note, path, file_name: data.fileName, size_bytes: bytes.length });
    return { ok: true as const };
  });

export const getMyUploadLink = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string }) => ({ id: String(d.id) }))
  .handler(async ({ data }) => {
    const inv = await requireInvestor();
    if (!inv) return { ok: false as const, error: "Please sign in again." };
    const { data: up } = await inv.db.from("investor_uploads").select("path, file_name").eq("id", data.id).eq("account_id", inv.accountId).maybeSingle();
    if (!up) return { ok: false as const, error: "File not found." };
    const { data: signed } = await inv.db.storage.from("investor-docs").createSignedUrl(up.path, 60, { download: up.file_name });
    return signed ? { ok: true as const, url: signed.signedUrl } : { ok: false as const, error: "Could not prepare the download." };
  });

export const deleteMyUpload = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string }) => ({ id: String(d.id) }))
  .handler(async ({ data }) => {
    const inv = await requireInvestor();
    if (!inv) return { ok: false as const };
    const { data: up } = await inv.db.from("investor_uploads").select("path").eq("id", data.id).eq("account_id", inv.accountId).maybeSingle();
    if (!up) return { ok: false as const };
    await inv.db.storage.from("investor-docs").remove([up.path]);
    await inv.db.from("investor_uploads").delete().eq("id", data.id).eq("account_id", inv.accountId);
    return { ok: true as const };
  });

export const markInboxRead = createServerFn({ method: "POST" }).handler(async () => {
  const inv = await requireInvestor();
  if (!inv) return { ok: false as const };
  await inv.db.from("investor_messages").update({ read_at: new Date().toISOString() }).eq("account_id", inv.accountId).eq("direction", "to_investor").is("read_at", null);
  return { ok: true as const };
});

export const requestMeeting = createServerFn({ method: "POST" })
  .inputValidator((d: { preferred_at: string; alternate_at: string; format: string; topic: string }) => ({
    preferred_at: String(d.preferred_at ?? ""),
    alternate_at: String(d.alternate_at ?? ""),
    format: (MEETING_FORMATS as readonly string[]).includes(d.format) ? d.format : "video",
    topic: String(d.topic ?? "").trim().slice(0, 1000),
  }))
  .handler(async ({ data }) => {
    const inv = await requireInvestor();
    if (!inv) return { ok: false as const, error: "Please sign in again." };
    const pref = new Date(data.preferred_at);
    if (isNaN(pref.getTime()) || pref.getTime() < Date.now()) return { ok: false as const, error: "Choose a preferred time in the future." };
    if (!data.topic) return { ok: false as const, error: "Tell us what you'd like to discuss." };
    const alt = data.alternate_at ? new Date(data.alternate_at) : null;
    const { error } = await inv.db.from("investor_meetings").insert({ account_id: inv.accountId, preferred_at: pref.toISOString(), alternate_at: alt && !isNaN(alt.getTime()) ? alt.toISOString() : null, format: data.format, topic: data.topic });
    if (error) { console.error(error); return { ok: false as const, error: "Could not send your request." }; }
    return { ok: true as const };
  });

export const cancelMeeting = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string }) => ({ id: String(d.id) }))
  .handler(async ({ data }) => {
    const inv = await requireInvestor();
    if (!inv) return { ok: false as const };
    await inv.db.from("investor_meetings").update({ status: "cancelled" }).eq("id", data.id).eq("account_id", inv.accountId).in("status", ["pending", "confirmed"]);
    return { ok: true as const };
  });

// Admin side
export const getAdminDashboard = createServerFn({ method: "GET" }).handler(async () => {
  const session = await wtSession<AdminSession>(adminSessionConfig());
  if (!session.data.admin) return { unlocked: false as const };
  const db = await requireAdmin();
  const [{ data: uploads }, { data: meetings }, { data: accounts }] = await Promise.all([
    db.from("investor_uploads").select("id, account_id, title, note, file_name, size_bytes, created_at").order("created_at", { ascending: false }).limit(500),
    db.from("investor_meetings").select("id, account_id, preferred_at, alternate_at, format, topic, status, admin_note, created_at").order("created_at", { ascending: false }).limit(500),
    db.from("investor_accounts").select("id, name, email, company, phone, job_title, investor_type, preferred_contact").order("name"),
  ]);
  return { unlocked: true as const, uploads: uploads ?? [], meetings: meetings ?? [], accounts: accounts ?? [] };
});

export const getInvestorUploadLink = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string }) => ({ id: String(d.id) }))
  .handler(async ({ data }) => {
    const db = await requireAdmin();
    const { data: up } = await db.from("investor_uploads").select("path, file_name").eq("id", data.id).maybeSingle();
    if (!up) return { ok: false as const, error: "File not found." };
    const { data: signed } = await db.storage.from("investor-docs").createSignedUrl(up.path, 60, { download: up.file_name });
    return signed ? { ok: true as const, url: signed.signedUrl } : { ok: false as const, error: "Could not prepare the download." };
  });

export const sendMessageToInvestor = createServerFn({ method: "POST" })
  .inputValidator((d: { accountId: string; subject: string; message: string }) => ({
    accountId: String(d.accountId),
    subject: String(d.subject ?? "").trim().slice(0, 150),
    message: String(d.message ?? "").trim().slice(0, 3000),
  }))
  .handler(async ({ data }) => {
    const db = await requireAdmin();
    if (!data.subject || !data.message) return { ok: false as const, error: "Add a subject and message." };
    const { data: acct } = await db.from("investor_accounts").select("name, email").eq("id", data.accountId).maybeSingle();
    if (!acct) return { ok: false as const, error: "Investor not found." };
    await db.from("investor_messages").insert({ account_id: data.accountId, name: acct.name, email: acct.email, subject: data.subject, message: data.message, direction: "to_investor" });
    return { ok: true as const };
  });

export const updateMeetingStatus = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string; status: string; admin_note: string }) => ({
    id: String(d.id),
    status: (MEETING_STATUSES as readonly string[]).includes(d.status) ? d.status : "pending",
    admin_note: String(d.admin_note ?? "").trim().slice(0, 1000),
  }))
  .handler(async ({ data }) => {
    const db = await requireAdmin();
    await db.from("investor_meetings").update({ status: data.status, admin_note: data.admin_note }).eq("id", data.id);
    return { ok: true as const };
  });
