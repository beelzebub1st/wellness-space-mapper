/**
 * In-memory demo store for Vercel preview without Neon/Supabase.
 * Enable with DEMO_MODE=true (default when SUPABASE_URL is unset).
 */

export type DemoAccount = {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  active: boolean;
  company: string;
  phone: string;
  job_title: string;
  investor_type: string;
  preferred_contact: string;
  last_sign_in_at: string | null;
  created_at: string;
};

export type DemoQuestion = {
  id: string;
  account_id: string;
  question: string;
  answer: string | null;
  status: "pending" | "answered";
  created_at: string;
  answered_at: string | null;
};

export type DemoActivity = {
  id: string;
  account_id: string;
  action: string;
  detail: string;
  created_at: string;
};

export type DemoMessage = {
  id: string;
  account_id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  direction: string;
  read_at: string | null;
  created_at: string;
};

export type DemoMeeting = {
  id: string;
  account_id: string;
  preferred_at: string;
  alternate_at: string | null;
  format: string;
  topic: string;
  status: string;
  admin_note: string;
  created_at: string;
};

export type DemoUpload = {
  id: string;
  account_id: string;
  title: string;
  note: string;
  file_name: string;
  size_bytes: number;
  created_at: string;
};

export type DemoDocument = {
  id: string;
  title: string;
  description: string;
  file_name: string;
  size_bytes: number;
  created_at: string;
};

type DemoState = {
  accounts: DemoAccount[];
  questions: DemoQuestion[];
  activity: DemoActivity[];
  messages: DemoMessage[];
  meetings: DemoMeeting[];
  uploads: DemoUpload[];
  documents: DemoDocument[];
  accessLog: { id: string; name: string; email: string; signed_in_at: string }[];
  visitors: { id: string; visitor_id: string; event: string; path: string; device: string; created_at: string }[];
  funding: { goal: number; raised: number; investor_count: number; updated_at: string };
};

const DEMO_ACCOUNT_ID = "demo-investor-001";
/** Password: InvestorLocal1! (same PBKDF2 hash as local seed) */
const DEMO_PASSWORD_HASH =
  "a6eda9e7145728703959295a2cbeba31:8b80a986f23fbad16a48f54ff1f0f0024045105968d7ade327733f76ffcce208";

function now() {
  return new Date().toISOString();
}

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

function createInitial(): DemoState {
  const created = now();
  return {
    accounts: [
      {
        id: DEMO_ACCOUNT_ID,
        name: "Demo Investor",
        email: "investor@local.test",
        password_hash: DEMO_PASSWORD_HASH,
        active: true,
        company: "Demo Capital",
        phone: "",
        job_title: "Partner",
        investor_type: "Family Office",
        preferred_contact: "email",
        last_sign_in_at: null,
        created_at: created,
      },
    ],
    questions: [],
    activity: [],
    messages: [],
    meetings: [],
    uploads: [],
    documents: [
      {
        id: "demo-doc-databank",
        title: "Investment Data Bank",
        description: "Complete confidential brief (PDF download in portal)",
        file_name: "Wellness-Tech-Investment-Data-Bank.pdf",
        size_bytes: 0,
        created_at: created,
      },
    ],
    accessLog: [],
    visitors: [],
    funding: {
      goal: 3_000_000,
      raised: 1_250_000,
      investor_count: 8,
      updated_at: created,
    },
  };
}

declare global {
  // eslint-disable-next-line no-var
  var __wtDemoStore: DemoState | undefined;
}

function store(): DemoState {
  if (!globalThis.__wtDemoStore) {
    globalThis.__wtDemoStore = createInitial();
  }
  return globalThis.__wtDemoStore;
}

export function isDemoMode() {
  const flag = String(process.env.DEMO_MODE ?? "")
    .trim()
    .toLowerCase();
  if (flag === "true" || flag === "1" || flag === "yes") return true;
  if (flag === "false" || flag === "0" || flag === "no") return false;
  // No DB credentials → always demo (safe for Vercel preview).
  const url = String(process.env.SUPABASE_URL ?? "").trim();
  const key = String(process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim();
  return !url || !key;
}

export const demo = {
  getAccountByEmail(email: string) {
    return store().accounts.find((a) => a.email === email.toLowerCase()) ?? null;
  },
  getAccount(id: string) {
    return store().accounts.find((a) => a.id === id) ?? null;
  },
  listAccounts() {
    return [...store().accounts].sort((a, b) => b.created_at.localeCompare(a.created_at));
  },
  createAccount(input: { name: string; email: string; password_hash: string }) {
    const row: DemoAccount = {
      id: uid("acct"),
      name: input.name,
      email: input.email.toLowerCase(),
      password_hash: input.password_hash,
      active: true,
      company: "",
      phone: "",
      job_title: "",
      investor_type: "",
      preferred_contact: "email",
      last_sign_in_at: null,
      created_at: now(),
    };
    if (store().accounts.some((a) => a.email === row.email)) {
      return { ok: false as const, error: "duplicate" };
    }
    store().accounts.unshift(row);
    return { ok: true as const, row };
  },
  setActive(id: string, active: boolean) {
    const a = this.getAccount(id);
    if (a) a.active = active;
  },
  touchSignIn(id: string) {
    const a = this.getAccount(id);
    if (!a) return;
    a.last_sign_in_at = now();
    store().accessLog.unshift({
      id: uid("log"),
      name: a.name,
      email: a.email,
      signed_in_at: a.last_sign_in_at,
    });
  },
  updateProfile(
    id: string,
    data: Partial<Pick<DemoAccount, "name" | "company" | "phone" | "job_title" | "investor_type" | "preferred_contact">>,
  ) {
    const a = this.getAccount(id);
    if (!a) return false;
    Object.assign(a, data);
    return true;
  },
  addActivity(account_id: string, action: string, detail = "") {
    store().activity.unshift({
      id: uid("act"),
      account_id,
      action,
      detail,
      created_at: now(),
    });
  },
  listActivity(limit = 10000) {
    return store().activity.slice(0, limit);
  },
  askQuestion(account_id: string, question: string) {
    const row: DemoQuestion = {
      id: uid("q"),
      account_id,
      question,
      answer: "",
      status: "pending",
      created_at: now(),
      answered_at: null,
    };
    store().questions.push(row);
    this.addActivity(account_id, "question_asked", question.slice(0, 200));
    return row;
  },
  listQuestionsFor(account_id: string) {
    return store().questions.filter((q) => q.account_id === account_id).sort((a, b) => a.created_at.localeCompare(b.created_at));
  },
  listAllQuestions() {
    return [...store().questions].sort((a, b) => b.created_at.localeCompare(a.created_at));
  },
  answerQuestion(id: string, answer: string) {
    const q = store().questions.find((x) => x.id === id);
    if (!q) return null;
    q.answer = answer;
    q.status = "answered";
    q.answered_at = now();
    this.addActivity(q.account_id, "question_answered", `Admin answered question ${id.slice(0, 8)}`);
    return q;
  },
  getFunding() {
    return { ...store().funding };
  },
  setFunding(goal: number, raised: number, investor_count: number) {
    store().funding = { goal, raised, investor_count, updated_at: now() };
  },
  listDocs() {
    return [...store().documents];
  },
  sendMessage(row: Omit<DemoMessage, "id" | "created_at" | "read_at">) {
    store().messages.unshift({
      ...row,
      id: uid("msg"),
      read_at: null,
      created_at: now(),
    });
  },
  listMessagesFor(account_id: string) {
    return store().messages.filter((m) => m.account_id === account_id);
  },
  listAllMessages() {
    return [...store().messages];
  },
  addMeeting(row: Omit<DemoMeeting, "id" | "created_at" | "status" | "admin_note">) {
    store().meetings.unshift({
      ...row,
      id: uid("mtg"),
      status: "pending",
      admin_note: "",
      created_at: now(),
    });
  },
  listMeetingsFor(account_id: string) {
    return store().meetings.filter((m) => m.account_id === account_id);
  },
  listAllMeetings() {
    return [...store().meetings];
  },
  updateMeeting(id: string, status: string, admin_note: string) {
    const m = store().meetings.find((x) => x.id === id);
    if (!m) return;
    m.status = status;
    m.admin_note = admin_note;
  },
  listUploadsFor(account_id: string) {
    return store().uploads.filter((u) => u.account_id === account_id);
  },
  listAllUploads() {
    return [...store().uploads];
  },
  listAccessLog() {
    return [...store().accessLog];
  },
  addVisitor(path: string) {
    store().visitors.unshift({
      id: uid("vis"),
      visitor_id: "V-DEMO",
      event: "page_view",
      path: path.slice(0, 200),
      device: "Computer · Demo",
      created_at: now(),
    });
  },
  listVisitors() {
    return [...store().visitors];
  },
};
