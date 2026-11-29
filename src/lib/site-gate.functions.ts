import { createServerFn } from "@tanstack/react-start";
import { useSession, getRequestHeader } from "@tanstack/react-start/server";
import { sessionCookieOptions } from "@/lib/session-cookie";

type SiteSession = { unlocked?: boolean; visitorId?: string };

function device() {
  const ua = getRequestHeader("user-agent") ?? "";
  const kind = /iPad|Tablet/i.test(ua) ? "Tablet" : /Mobi|iPhone|Android/i.test(ua) ? "Phone" : "Computer";
  const br = /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "Other";
  return `${kind} · ${br}`;
}

async function log(visitorId: string, event: "page_view", path = "") {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("site_visitor_log").insert({ visitor_id: visitorId, event, path: path.slice(0, 200), device: device() });
  if (error) console.error("visitor log failed", error);
}

function cfg() {
  return {
    password: process.env["INVESTOR_SESSION_SECRET"] ?? "",
    name: "wt-site",
    maxAge: 60 * 60 * 24 * 7,
    cookie: sessionCookieOptions(),
  };
}

export const logSitePage = createServerFn({ method: "POST" })
  .inputValidator((d: { path: string }) => ({ path: String(d.path ?? "").split("?")[0] ?? "" }))
  .handler(async ({ data }) => {
    const s = await useSession<SiteSession>(cfg());
    let id = s.data.visitorId;
    if (!id) { id = "V-" + Array.from(crypto.getRandomValues(new Uint8Array(3)), (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase(); await s.update({ ...s.data, visitorId: id }); }
    await log(id, "page_view", data.path);
    return { ok: true as const };
  });
