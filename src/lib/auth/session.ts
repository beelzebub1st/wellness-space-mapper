import { cookies } from "next/headers";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export type InvestorSession = {
  unlocked?: boolean;
  accountId?: string;
  name?: string;
  email?: string;
};

/** First gate — browse Flagship / JOA / KIAN (not the Data Room). */
export type SiteSession = {
  unlocked?: boolean;
  name?: string;
  email?: string;
};

export type AdminSession = { admin?: boolean };

function secret() {
  return process.env.INVESTOR_SESSION_SECRET ?? "";
}

function cookieSecure() {
  // Prefer explicit flag; otherwise secure cookies on HTTPS production.
  if (process.env.COOKIE_SECURE === "false" || process.env.COOKIE_SECURE === "0") return false;
  if (process.env.COOKIE_SECURE === "true" || process.env.COOKIE_SECURE === "1") return true;
  return process.env.NODE_ENV === "production";
}

export function signToken(data: object, name: string, maxAgeSec: number) {
  const body = Buffer.from(JSON.stringify({ d: data, exp: Date.now() + maxAgeSec * 1000 })).toString("base64url");
  const sig = createHmac("sha256", secret() + "|" + name).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function readToken<T>(token: string | undefined, name: string): T | null {
  if (!token || !secret()) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = createHmac("sha256", secret() + "|" + name).update(body).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as { d: T; exp: number };
    return p.exp > Date.now() ? p.d : null;
  } catch {
    return null;
  }
}

async function setCookie(name: string, value: string, maxAge: number) {
  const jar = await cookies();
  jar.set(name, value, {
    httpOnly: true,
    secure: cookieSecure(),
    // First-party app cookies must be Lax — SameSite=None broke session restore after login.
    sameSite: "lax",
    path: "/",
    maxAge,
  });
}

async function clearCookie(name: string) {
  const jar = await cookies();
  jar.delete(name);
}

export async function getSiteSession(): Promise<SiteSession> {
  const jar = await cookies();
  return readToken<SiteSession>(jar.get("wt-site")?.value, "wt-site") ?? {};
}

export async function setSiteSession(data: SiteSession) {
  await setCookie("wt-site", signToken(data, "wt-site", 60 * 60 * 24 * 7), 60 * 60 * 24 * 7);
}

export async function clearSiteSession() {
  await clearCookie("wt-site");
}

export async function getInvestorSession(): Promise<InvestorSession> {
  const jar = await cookies();
  return readToken<InvestorSession>(jar.get("wt-investor")?.value, "wt-investor") ?? {};
}

export async function setInvestorSession(data: InvestorSession) {
  await setCookie("wt-investor", signToken(data, "wt-investor", 60 * 60 * 8), 60 * 60 * 8);
}

export async function clearInvestorSession() {
  await clearCookie("wt-investor");
}

export async function getAdminSession(): Promise<AdminSession> {
  const jar = await cookies();
  return readToken<AdminSession>(jar.get("wt-investor-admin")?.value, "wt-investor-admin") ?? {};
}

export async function setAdminSession(data: AdminSession) {
  await setCookie("wt-investor-admin", signToken(data, "wt-investor-admin", 60 * 60 * 8), 60 * 60 * 8);
}

export async function clearAdminSession() {
  await clearCookie("wt-investor-admin");
}

export function matches(input: string, expected: string) {
  const a = createHash("sha256").update(input, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}

export async function hashPassword(password: string, saltHex?: string) {
  const salt = saltHex
    ? Uint8Array.from(saltHex.match(/../g)!.map((h) => parseInt(h, 16)))
    : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, key, 256);
  const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${hex(salt)}:${hex(new Uint8Array(bits))}`;
}

export async function verifyPassword(password: string, stored: string) {
  const [salt] = stored.split(":");
  if (!salt) return false;
  return matches(await hashPassword(password, salt), stored);
}
