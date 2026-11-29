import { getInvestorSession } from "@/lib/auth/session";

/** Name for header chrome when the site gate is unlocked. */
export async function getSiteInvestorName() {
  const session = await getInvestorSession();
  if (!session.unlocked) return null;
  return session.name?.trim() || "Investor";
}
