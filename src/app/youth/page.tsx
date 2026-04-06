import { PageBanner } from "@/components/layout/PageBanner";
import { Users, BookOpen, Gamepad2, Heart } from "lucide-react";

export const metadata = { title: "Youth | Islamic Center of Quad Cities" };

const programs = [
  {
    title: "Youth Halaqa",
    description:
      "Weekly gatherings for youth to learn about Islam, discuss current topics, and build lasting connections. Led by knowledgeable community members who address relevant issues facing Muslim youth today.",
    icon: BookOpen,
    color: "bg-emerald-50 text-emerald-600",
    schedule: "After Isha prayer on Saturdays",
  },
  {
    title: "Sports & Recreation",
    description:
      "Regular sports activities including basketball, soccer, and volleyball to promote physical fitness and team building among youth.",
    icon: Gamepad2,
    color: "bg-sky-50 text-sky-600",
    schedule: "Weekends — check announcements",
  },
  {
    title: "Community Service",
    description:
      "Youth-led volunteer initiatives including food drives, masjid cleanup, and neighborhood outreach programs.",
    icon: Heart,
    color: "bg-rose-50 text-rose-600",
    schedule: "Monthly events",
  },
  {
    title: "Youth Mentorship",
    description:
      "Pairing young community members with experienced mentors for guidance on education, career, and personal development.",
    icon: Users,
    color: "bg-amber-50 text-amber-600",
    schedule: "Ongoing enrollment",
  },
];

export default function YouthPage() {
  return (
    <>
      <PageBanner
        title="Youth"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Youth", href: "/youth" },
        ]}
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-5 sm:py-14">
        <div className="mb-10 text-center">
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-600">
            The ICQC Youth Program aims to engage, educate, and empower the next generation
            of Muslim leaders. Our programs are designed to build strong Islamic identity,
            foster community connections, and develop valuable life skills.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <div
                key={program.title}
                className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
              >
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${program.color}`}>
                      <Icon size={20} />
                    </div>
                    <h3 className="text-base font-bold text-[var(--foreground)]">{program.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-gray-500">{program.description}</p>
                  <div className="mt-4 rounded-lg bg-gray-50 px-3 py-2">
                    <p className="text-xs font-semibold text-gray-400">SCHEDULE</p>
                    <p className="text-sm text-gray-600">{program.schedule}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-dark)] p-8 text-center">
          <h2 className="text-2xl font-bold text-white">Get Involved!</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/70">
            Interested in joining our youth programs? Reach out to us and become
            part of the ICQC Youth community.
          </p>
          <a
            href="mailto:it@icqcmasjid.org"
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-bold text-[var(--brand)] transition-colors hover:bg-gray-50"
          >
            Contact Us
          </a>
        </div>
      </main>
    </>
  );
}
