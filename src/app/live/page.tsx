import { PageBanner } from "@/components/layout/PageBanner";
import { Radio, Youtube, Facebook } from "lucide-react";

export const metadata = { title: "Live | Islamic Center of Quad Cities" };

export default function LivePage() {
  return (
    <>
      <PageBanner
        title="Live"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Live", href: "/live" },
        ]}
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-5 sm:py-14">
        <section className="mb-10">
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="aspect-video w-full bg-gray-900">
              <iframe
                src="https://www.youtube.com/embed/live_stream?channel=UCxxxxxxxxxxx"
                title="ICQC Live Stream"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
            <div className="px-6 py-5">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 rounded-full bg-[#e74c3c] px-3 py-1 text-xs font-bold text-white">
                  <Radio size={10} className="animate-pulse" />
                  LIVE
                </span>
                <h2 className="text-lg font-bold text-[var(--foreground)]">ICQC Masjid Live Stream</h2>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Watch live prayers, Jumuah khutbahs, lectures, and special events from
                the Islamic Center of Quad Cities.
              </p>
            </div>
          </div>
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href="https://www.youtube.com/@icqcmasjid"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl bg-[var(--surface)] p-5 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Youtube size={24} />
            </div>
            <div>
              <h3 className="text-base font-bold text-[var(--foreground)]">YouTube Channel</h3>
              <p className="text-sm text-gray-500">Watch recordings and subscribe</p>
            </div>
          </a>

          <a
            href="https://www.facebook.com/icqcmasjid"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl bg-[var(--surface)] p-5 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Facebook size={24} />
            </div>
            <div>
              <h3 className="text-base font-bold text-[var(--foreground)]">Facebook Page</h3>
              <p className="text-sm text-gray-500">Follow for updates and live events</p>
            </div>
          </a>
        </div>

        <div className="mt-10 rounded-2xl bg-gray-50 p-6 text-center">
          <p className="text-sm text-gray-500">
            Live streams are typically available during daily prayers, Jumuah,
            Tarawih, and special events. If the stream is not currently live,
            please check back during prayer times.
          </p>
        </div>
      </main>
    </>
  );
}
