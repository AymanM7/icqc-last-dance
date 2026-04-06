import { PageBanner } from "@/components/layout/PageBanner";
import { HandHeart, Users, Heart } from "lucide-react";

export const metadata = { title: "Services | Islamic Center of Quad Cities" };

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Services"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-5 sm:py-14">
        <section id="assistance" className="mb-12">
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <HandHeart size={20} />
                </div>
                <h2 className="text-xl font-bold text-[var(--foreground)]">Community Assistance</h2>
              </div>
            </div>
            <div className="space-y-4 px-6 py-6 sm:px-8">
              <p className="text-sm leading-relaxed text-gray-600">
                ICQC is committed to supporting community members in need. Our community
                assistance program provides help to families facing financial hardship,
                emergencies, and other difficult situations.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-gray-50 p-4">
                  <h3 className="mb-2 text-sm font-semibold text-[var(--foreground)]">Financial Aid</h3>
                  <p className="text-sm text-gray-500">
                    Emergency financial assistance for qualifying community members.
                  </p>
                </div>
                <div className="rounded-xl bg-gray-50 p-4">
                  <h3 className="mb-2 text-sm font-semibold text-[var(--foreground)]">Food Pantry</h3>
                  <p className="text-sm text-gray-500">
                    Food distribution for families in need during special occasions.
                  </p>
                </div>
                <div className="rounded-xl bg-gray-50 p-4">
                  <h3 className="mb-2 text-sm font-semibold text-[var(--foreground)]">Counseling</h3>
                  <p className="text-sm text-gray-500">
                    Guidance and counseling services for community members.
                  </p>
                </div>
                <div className="rounded-xl bg-gray-50 p-4">
                  <h3 className="mb-2 text-sm font-semibold text-[var(--foreground)]">Zakat Distribution</h3>
                  <p className="text-sm text-gray-500">
                    Proper distribution of Zakat to eligible recipients.
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-500">
                For more information or to request assistance, please contact the masjid
                administration at{" "}
                <a href="mailto:it@icqcmasjid.org" className="text-[var(--brand)] hover:underline">
                  it@icqcmasjid.org
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <Users size={20} />
                </div>
                <h2 className="text-xl font-bold text-[var(--foreground)]">Funeral Services</h2>
              </div>
            </div>
            <div className="space-y-4 px-6 py-6 sm:px-8">
              <p className="text-sm leading-relaxed text-gray-600">
                ICQC assists the community with Islamic funeral arrangements including
                ghusl (ritual washing), janazah prayer, and burial coordination.
              </p>
              <p className="text-sm text-gray-500">
                In case of a death in the community, please contact the masjid immediately
                for assistance.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                  <Heart size={20} />
                </div>
                <h2 className="text-xl font-bold text-[var(--foreground)]">Nikah Services</h2>
              </div>
            </div>
            <div className="space-y-4 px-6 py-6 sm:px-8">
              <p className="text-sm leading-relaxed text-gray-600">
                ICQC provides Islamic marriage (Nikah) services. The Imam can officiate
                the Nikah ceremony at the masjid or other approved locations.
              </p>
              <p className="text-sm text-gray-500">
                Please contact the masjid administration to schedule a Nikah ceremony and
                discuss requirements.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
