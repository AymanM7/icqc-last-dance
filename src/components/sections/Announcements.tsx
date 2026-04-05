import type { Announcement } from "@/types";

export function Announcements({ announcements }: { announcements: Announcement[] }) {
  return (
    <section className="mb-10">
      <h2 className="mb-5 text-xl font-bold text-[var(--foreground)]">Announcements</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {announcements.map((a) => (
          <div
            key={a.title}
            className="rounded-2xl bg-[var(--surface)] p-5 shadow-sm ring-1 ring-black/5"
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-base font-bold text-[var(--brand)]">{a.title}</h3>
              {a.date && (
                <span className="text-xs text-gray-400">{a.date}</span>
              )}
            </div>
            <p className="text-sm leading-relaxed text-gray-500">{a.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
