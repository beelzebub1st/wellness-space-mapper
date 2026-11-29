"use server";

import { revalidatePath } from "next/cache";
import {
  clearSiteSession,
  getSiteSession,
  matches,
  setSiteSession,
} from "@/lib/auth/session";
import { isDemoMode } from "@/lib/demo/store";

function siteCredentials() {
  const email = String(process.env.SITE_GATE_EMAIL ?? "guest@wellnesstech.local")
    .trim()
    .replace(/\r/g, "")
    .toLowerCase();
  const password = String(
    process.env.SITE_GATE_PASSWORD ?? (isDemoMode() ? "SiteAccess1!" : ""),
  )
    .trim()
    .replace(/\r/g, "");
  return { email, password };
}

export async function siteLogin(formData: FormData) {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase()
    .slice(0, 200);
  const password = String(formData.get("password") ?? "");
  if (!email || !password) {
    return { ok: false as const, error: "Please enter your email and password." };
  }

  const expected = siteCredentials();
  if (!expected.password) {
    return { ok: false as const, error: "Site access has not been configured yet." };
  }
  if (email !== expected.email || !matches(password, expected.password)) {
    return { ok: false as const, error: "Incorrect email or password." };
  }

  await setSiteSession({
    unlocked: true,
    email: expected.email,
    name: "Guest",
  });
  revalidatePath("/");
  revalidatePath("/joa");
  revalidatePath("/kian");
  revalidatePath("/investors");
  revalidatePath("/login");
  return { ok: true as const };
}

export async function siteLogout() {
  await clearSiteSession();
  revalidatePath("/");
  revalidatePath("/joa");
  revalidatePath("/kian");
  revalidatePath("/investors");
  revalidatePath("/login");
  return { ok: true as const };
}

export async function getSiteGateState() {
  const session = await getSiteSession();
  if (!session.unlocked) return { unlocked: false as const };
  return {
    unlocked: true as const,
    name: session.name?.trim() || "Guest",
    email: session.email ?? "",
  };
}
