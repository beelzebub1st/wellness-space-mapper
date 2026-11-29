import { SiteChrome } from "@/components/site/SiteChrome";
import {
  AskPanel,
  DocumentsPanel,
  FundingCard,
  InvestorShell,
} from "@/components/investors/InvestorPortal";
import { InvestorLoginGate } from "@/components/investors/InvestorLoginGate";
import { DataBankReader } from "@/components/investors/DataBankReader";
import {
  getDataBankState,
  getInvestorDashboard,
  getPortalExtras,
  listInvestorQuestions,
} from "@/lib/actions/investor";
import { getSiteGuestName } from "@/lib/auth/site-session";

export const metadata = {
  title: "Investor Data Room",
  robots: { index: false, follow: false },
};

export default async function InvestorsPage() {
  const [bank, siteName] = await Promise.all([getDataBankState(), getSiteGuestName()]);

  return (
    <SiteChrome
      active="/investors"
      siteName={siteName}
      investorName={bank.unlocked ? bank.name : null}
    >
      {!bank.unlocked ? (
        <InvestorLoginGate />
      ) : (
        <>
          <section className="border-b border-[color:var(--brass)]/20 bg-[color:var(--ocean)]">
            <div className="mx-auto max-w-[90rem] px-4 py-10 sm:px-8 sm:py-12">
              <h1 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] font-medium tracking-tight text-[color:var(--stone)]">
                Investor Data Room
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[color:var(--mist)]">
                Diligence workspace — Data Room, funding, Q&A, inbox, and meetings.
              </p>
            </div>
          </section>
          <main className="mx-auto max-w-[90rem] px-4 py-8 sm:px-8 sm:py-10">
            <Unlocked name={bank.name} html={bank.html} toc={bank.toc ?? []} />
          </main>
        </>
      )}
    </SiteChrome>
  );
}

async function Unlocked({
  name,
  html,
  toc,
}: {
  name: string;
  html: string;
  toc: { id: string; label: string; level: 1 | 2 }[];
}) {
  const [extras, dash, questions] = await Promise.all([
    getPortalExtras(),
    getInvestorDashboard(),
    listInvestorQuestions(),
  ]);
  const funding =
    extras.ok && extras.funding
      ? extras.funding
      : { goal: 3000000, raised: 1250000, investor_count: 8 };
  const profile =
    dash.ok && dash.profile
      ? dash.profile
      : {
          name,
          email: "",
          company: "",
          phone: "",
          job_title: "",
          investor_type: "",
          preferred_contact: "email",
        };

  return (
    <InvestorShell
      name={name}
      profile={profile}
      inbox={dash.ok ? dash.inbox : []}
      meetings={dash.ok ? dash.meetings : []}
      overview={
        <div className="space-y-6">
          <FundingCard funding={funding} />
          <DocumentsPanel docs={extras.ok ? extras.docs : []} />
          <AskPanel questions={questions} />
          <section id="investment-data-bank" className="scroll-mt-28">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <h2 className="portal-heading">Investment Data Room</h2>
              <a
                href="/investors/databank.pdf"
                className="text-[0.65rem] font-semibold tracking-[0.14em] text-[color:var(--brass)] uppercase underline-offset-4 hover:underline"
              >
                Download PDF
              </a>
            </div>
            <DataBankReader html={html} toc={toc} />
          </section>
        </div>
      }
    />
  );
}
