import { createMiddleware } from "@tanstack/react-start";

export const INVESTOR_TOKEN = "wt-investor";
export const ADMIN_TOKEN = "wt-investor-admin";

export function saveToken(key: string, token: string | undefined) {
  try { if (token) localStorage.setItem(key, token); else localStorage.removeItem(key); } catch { /* storage blocked */ }
}

// Sends the saved investor/admin sign-in with every server call, so sign-in works even when cookies are blocked.
export const attachInvestorToken = createMiddleware({ type: "function" }).client(async ({ next }) => {
  const headers: Record<string, string> = {};
  try {
    for (const k of [INVESTOR_TOKEN, ADMIN_TOKEN]) {
      const v = localStorage.getItem(k);
      if (v) headers["x-" + k] = v;
    }
  } catch { /* storage blocked */ }
  return next({ headers });
});
