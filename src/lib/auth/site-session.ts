import { getInvestorSession, getSiteSession } from "@/lib/auth/session";

/** Site-gate guest label for facility chrome. */
export async function getSiteGuestName() {
  const session = await getSiteSession();
  if (!session.unlocked) return null;
  return session.name?.trim() || "Guest";
}

/** Investor Data Room session name (second gate). */
export async function getInvestorDisplayName() {
  const session = await getInvestorSession();
  if (!session.unlocked) return null;
  return session.name?.trim() || "Investor";
}

/** @deprecated use getSiteGuestName */
export async function getSiteInvestorName() {
  return getSiteGuestName();
}
