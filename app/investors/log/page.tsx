import { BrandLogo } from "@/components/brand/BrandLogo";
import { SiteChrome } from "@/components/site/SiteChrome";
import { AdminDashboard, AdminLoginForm } from "@/components/investors/AdminPortal";
import { getAdminBundle } from "@/lib/actions/investor";

export const metadata = {
  title: "Admin · Investor Log",
  robots: { index: false, follow: false },
};

export default async function AdminLogPage() {
  const data = await getAdminBundle();

  return (
    <SiteChrome active="/investors">
      <section className="border-b border-[color:var(--brass)]/20">
        <div className="chord-wash relative mx-auto max-w-[90rem] px-4 py-14 sm:px-8">
          <BrandLogo variant="full" className="mb-5 h-11" />
          <h1 className="font-display text-4xl text-[color:var(--stone)]">
            Investor accounts & sign-in log
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[color:var(--mist)]">
            Answer Data Room questions, manage accounts, funding, meetings, messages, downloads, and full activity.
          </p>
        </div>
      </section>
      <main className="mx-auto max-w-[90rem] px-4 py-12 sm:px-8">
        {data.unlocked ? <AdminDashboard data={data} /> : <AdminLoginForm />}
      </main>
    </SiteChrome>
  );
}
