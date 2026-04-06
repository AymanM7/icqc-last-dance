import { PageBanner } from "@/components/layout/PageBanner";
import { Heart, Users, BookOpen, Scale } from "lucide-react";

export const metadata = { title: "About ICQC | Islamic Center of Quad Cities" };

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Us"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
        ]}
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-5 sm:py-14">
        <section id="about" className="mb-12">
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
                  <Heart size={20} />
                </div>
                <h2 className="text-xl font-bold text-[var(--foreground)]">About ICQC</h2>
              </div>
            </div>
            <div className="space-y-4 px-6 py-6 text-sm leading-relaxed text-gray-600 sm:px-8">
              <p>
                Islamic Center of Quad Cities is a masjid serving the Frisco, Plano, Allen,
                and McKinney Communities. Opened in 2018, ICQC now offers 5 daily salawat,
                Jumuah Prayer, Nazirah Program, Sunday School, and many other programs
                Alhamdulillah.
              </p>
              <p>
                Our mission is to serve the Muslim community in the Quad Cities area of
                North Texas by providing a welcoming environment for worship, education,
                and community engagement. We strive to foster unity and understanding
                through our diverse programs and services.
              </p>
              <p>
                ICQC is a 501(c)(3) nonprofit organization. Your generous donations
                support our ongoing programs, facility maintenance, and community services.
              </p>
            </div>
          </div>
        </section>

        <section id="imam" className="mb-12">
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <BookOpen size={20} />
                </div>
                <h2 className="text-xl font-bold text-[var(--foreground)]">Our Imam</h2>
              </div>
            </div>
            <div className="space-y-4 px-6 py-6 text-sm leading-relaxed text-gray-600 sm:px-8">
              <p>
                Muftī Tawṣīf serves as the Imam of ICQC, leading daily prayers, Jumuah
                khutbahs, and providing religious guidance to the community. He is deeply
                committed to serving the spiritual and educational needs of the Quad Cities
                Muslim community.
              </p>
              <p>
                For religious questions and guidance, the community is encouraged to reach
                out through the masjid&apos;s official channels.
              </p>
            </div>
          </div>
        </section>

        <section id="board" className="mb-12">
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <Users size={20} />
                </div>
                <h2 className="text-xl font-bold text-[var(--foreground)]">Current Board</h2>
              </div>
            </div>
            <div className="space-y-4 px-6 py-6 text-sm leading-relaxed text-gray-600 sm:px-8">
              <p>
                The ICQC Board is elected by the membership to oversee the masjid&apos;s
                operations, programs, and strategic direction. Board elections are held
                annually in December.
              </p>
              <p>
                Members who wish to participate in board elections must have their
                membership application submitted before May 31st of the election year.
              </p>
              <p className="text-xs text-gray-400">
                For current board member details, please contact the masjid administration.
              </p>
            </div>
          </div>
        </section>

        <section id="constitution" className="mb-12">
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Scale size={20} />
                </div>
                <h2 className="text-xl font-bold text-[var(--foreground)]">Constitution</h2>
              </div>
            </div>
            <div className="space-y-4 px-6 py-6 text-sm leading-relaxed text-gray-600 sm:px-8">
              <p>
                The ICQC Constitution outlines the beliefs, purpose, objectives, and
                governance structure of the Islamic Center of Quad Cities. It defines
                membership criteria, board responsibilities, and organizational procedures.
              </p>
              <a
                href="https://icqcmasjid.org/wp-content/uploads/2022/02/CONSTITUTION-OF-ICQC.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
              >
                View Constitution (PDF)
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
