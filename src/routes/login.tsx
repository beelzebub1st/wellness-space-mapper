import { createFileRoute, redirect } from "@tanstack/react-router";

// The site-wide sign-in was removed; keep old /login links working.
export const Route = createFileRoute("/login")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true });
  },
});
