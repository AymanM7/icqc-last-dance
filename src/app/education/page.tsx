import { PageBanner } from "@/components/layout/PageBanner";
import { BookOpen, GraduationCap, ExternalLink, FileText } from "lucide-react";

export const metadata = { title: "Education | Islamic Center of Quad Cities" };

export default function EducationPage() {
  return (
    <>
      <PageBanner
        title="Education"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Education", href: "/education" },
        ]}
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-5 sm:py-14">
        <section id="sunday-school" className="mb-12">
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
                  <GraduationCap size={20} />
                </div>
                <h2 className="text-xl font-bold text-[var(--foreground)]">Sunday School</h2>
              </div>
            </div>
            <div className="space-y-4 px-6 py-6 sm:px-8">
              <p className="text-sm leading-relaxed text-gray-600">
                As-salāmu ʿalaykum wa-raḥmatu llāhi wa-barakātuhu,
              </p>
              <p className="text-sm leading-relaxed text-gray-600">
                Sunday School Registration is currently open. Classes cover Islamic studies,
                Quran recitation, and Arabic language for boys and girls.
              </p>

              <div className="rounded-xl bg-gray-50 p-4">
                <h3 className="mb-2 text-sm font-semibold text-[var(--foreground)]">Schedule</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>11 Jan 2026 to 17 May 2026</p>
                  <p>10:00 AM to 2:00 PM</p>
                  <p>Every Saturday</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://members.madinaapps.com/clients/ICQC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
                >
                  Register Here
                  <ExternalLink size={14} />
                </a>
                <a
                  href="https://icqcmasjid.org/ss-tc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"
                >
                  <FileText size={14} />
                  Terms &amp; Conditions
                </a>
                <a
                  href="http://icqcmasjid.org/sshandbook"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"
                >
                  <BookOpen size={14} />
                  Parents&apos; Handbook
                </a>
              </div>

              <p className="text-xs text-gray-400">
                Note: If your child was enrolled in ICQC Sunday School last year, please
                login with the same member email you used to register your child last year.
              </p>
            </div>
          </div>
        </section>

        <section id="nazirah" className="mb-12">
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <BookOpen size={20} />
                </div>
                <h2 className="text-xl font-bold text-[var(--foreground)]">Nazirah Program</h2>
              </div>
            </div>
            <div className="space-y-4 px-6 py-6 sm:px-8">
              <p className="text-sm leading-relaxed text-gray-600">
                The Nazirah Program at ICQC focuses on teaching students to recite the
                Quran with proper tajweed rules. The program is designed for students of all
                ages who want to improve their Quran reading skills.
              </p>
              <div className="rounded-xl bg-gray-50 p-4">
                <h3 className="mb-2 text-sm font-semibold text-[var(--foreground)]">Program Highlights</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                    Proper Quran recitation with tajweed
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                    Classes for all ages and levels
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                    Experienced and qualified teachers
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                    Regular progress assessments
                  </li>
                </ul>
              </div>
              <p className="text-sm text-gray-500">
                For enrollment details and schedule, please contact the masjid administration
                or visit during office hours.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
