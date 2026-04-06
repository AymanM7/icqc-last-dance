import { PageBanner } from "@/components/layout/PageBanner";
import { CheckCircle, ExternalLink } from "lucide-react";

export const metadata = { title: "Membership | Islamic Center of Quad Cities" };

const requirements = [
  {
    title: "Belief and Purpose",
    description:
      "You affirm the beliefs and accept the purpose and objectives of ICQC as stated in Article 2 of the ICQC Constitution.",
  },
  {
    title: "Residency",
    description:
      "You reside within a 4-mile radius of either the current or any previous ICQC location. If any part of your residential development or apartment complex falls within this radius, the entire complex is considered within the eligible area.",
  },
  {
    title: "Age",
    description: "You are 18 years of age or older.",
  },
  {
    title: "Registration",
    description: "You have completed and submitted the membership form.",
  },
  {
    title: "Approval",
    description:
      "Your application is subject to review and must be accepted by ICQC.",
  },
];

export default function MembershipPage() {
  return (
    <>
      <PageBanner
        title="Membership"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Forms", href: "/forms" },
          { label: "Membership", href: "/forms/membership" },
        ]}
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-5 sm:py-14">
        <div className="mb-8 rounded-2xl border-l-4 border-[var(--brand)] bg-amber-50 p-5">
          <p className="text-sm font-semibold text-[var(--brand)]">
            MEMBERSHIP REGISTRATION DEADLINE: May 31st, 2025
          </p>
          <p className="mt-1 text-sm text-gray-600">
            In order to be eligible to vote in the upcoming elections of the Board in
            December, your application must be submitted before May 31, 2025.
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--surface)] p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <p className="mb-6 text-sm leading-relaxed text-gray-600">
            As-salāmu ʿalaykum wa-raḥmatu llāhi wa-barakātuhu dear ICQC Community,
            our membership drive is now in progress and we would like to invite all those
            who aren&apos;t yet ICQC members to apply for membership.
          </p>

          <h2 className="mb-4 text-lg font-bold text-[var(--foreground)]">
            Membership Requirements
          </h2>
          <p className="mb-4 text-sm text-gray-500">
            All ICQC members must meet the following criteria:
          </p>

          <div className="space-y-4">
            {requirements.map((req) => (
              <div key={req.title} className="flex gap-3">
                <CheckCircle size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                <div>
                  <h3 className="text-sm font-semibold text-[var(--foreground)]">{req.title}</h3>
                  <p className="mt-0.5 text-sm text-gray-500">{req.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-gray-50 p-5 text-center">
            <p className="mb-3 text-sm font-semibold text-[var(--foreground)]">
              Ready to apply?
            </p>
            <a
              href="https://members.madinaapps.com/clients/ICQC"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--brand)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
            >
              Open Membership Form
              <ExternalLink size={14} />
            </a>
            <p className="mt-2 text-xs text-gray-400">
              Note: Due to Google limitations, you may need to login to a Google account.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
