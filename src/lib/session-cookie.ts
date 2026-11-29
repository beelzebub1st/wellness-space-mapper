/** Cookie options that work on HTTPS (prod) and plain HTTP localhost (Docker/dev). */
export function sessionCookieOptions() {
  const secure =
    process.env["COOKIE_SECURE"] === "true" ||
    (process.env["COOKIE_SECURE"] !== "false" && process.env["NODE_ENV"] === "production");

  return {
    httpOnly: true,
    secure,
    sameSite: (secure ? "none" : "lax") as "none" | "lax",
    path: "/",
  };
}
