import Link from "next/link";
import { PageBanner } from "@/components/layout/PageBanner";
import { FileText, Users, GraduationCap, ExternalLink } from "lucide-react";

export const metadata = { title: "Forms | Islamic Center of Quad Cities" };

const forms = [
  {
    title: "Membership Application",
    description: "Apply for ICQC membership. Members can participate in board elections and community decisions.",
    href: "/forms/membership",
    icon: Users,
    color: "bg-[var(--brand)]/10 text-[var(--brand)]",
    internal: true,
  },
  {
    title: "Eid-ul-Fitr 2025 Excuse Form (All Institutions)",
    description: "School/work excuse form for Eid-ul-Fitr for all education institutions.",
    href: "https://my.icqcmasjid.org/excuseeid",
    icon: FileText,
    color: "bg-emerald-50 text-emerald-600",
    internal: false,
  },
  {
    title: "Eid-ul-Fitr 2025 Excuse Form (ISDs)",
    description: "School excuse form specifically for Independent School Districts.",
    href: "https://my.icqcmasjid.org/excuseeidISD",
    icon: GraduationCap,
    color: "bg-sky-50 text-sky-600",
    internal: false,
  },
];

export default function FormsPage() {
  return (
    <>
      <PageBanner
        title="All Forms"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Forms", href: "/forms" },
        ]}
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-5 sm:py-14">
        <p className="mb-2 text-sm text-gray-500">
          (If you&apos;re having trouble on Android try using the FireFox browser)
        </p>

        <h2 className="mb-6 text-lg font-bold text-[var(--foreground)]">Available Forms</h2>

        <div className="space-y-4">
          {forms.map((form) => {
            const Icon = form.icon;
            const content = (
              <div className="flex items-start gap-4 rounded-2xl bg-[var(--surface)] p-5 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md">
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${form.color}`}>
                  <Icon size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-[var(--foreground)]">{form.title}</h3>
                    {!form.internal && <ExternalLink size={12} className="text-gray-400" />}
                  </div>
                  <p className="mt-1 text-sm text-gray-500">{form.description}</p>
                </div>
              </div>
            );

            return form.internal ? (
              <Link key={form.title} href={form.href}>{content}</Link>
            ) : (
              <a key={form.title} href={form.href} target="_blank" rel="noopener noreferrer">{content}</a>
            );
          })}
        </div>

        <section id="excuse" className="mt-12">
          <div className="rounded-2xl bg-[var(--surface)] p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
            <h2 className="mb-4 text-lg font-bold text-[var(--foreground)]">
              Instructions to Fill PDF Digitally
            </h2>
            <div className="space-y-3 text-sm text-gray-600">
              <p>
                We recommend using a Mac, PC, or Linux computer to open/fill PDF forms.
                You may use a web browser such as Chrome or Firefox or a PDF application.
              </p>
              <div>
                <h3 className="mb-1 font-semibold text-[var(--foreground)]">Android Phone/Tablet:</h3>
                <ol className="list-inside list-decimal space-y-1 text-gray-500">
                  <li>Install Adobe Acrobat Reader from Play Store</li>
                  <li>Install FireFox from Play Store</li>
                  <li>Download the form using FireFox and open in Acrobat Reader</li>
                </ol>
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-[var(--foreground)]">iPhone/iPad:</h3>
                <ol className="list-inside list-decimal space-y-1 text-gray-500">
                  <li>Install Adobe Acrobat Reader from the App Store</li>
                  <li>Download the form and open in Acrobat Reader</li>
                </ol>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
