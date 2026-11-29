import { SiteLoginGate } from "@/components/site/SiteLoginGate";

export const metadata = {
  title: "Secure access",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const next = params.next && params.next.startsWith("/") ? params.next : "/";

  return <SiteLoginGate nextPath={next} />;
}
