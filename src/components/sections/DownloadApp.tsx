import { Download, Smartphone } from "lucide-react";
import { AppScreenshotCarousel } from "./AppScreenshotCarousel";

export function DownloadApp() {
  return (
    <section className="mb-10">
      <div className="grid items-center gap-6 rounded-2xl bg-[var(--surface)] p-6 shadow-sm ring-1 ring-black/5 sm:p-8 lg:grid-cols-2">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <Smartphone size={20} className="text-[var(--brand)]" />
            <h2 className="text-xl font-bold text-[var(--foreground)]">Download Our App</h2>
          </div>
          <p className="text-sm leading-relaxed text-gray-500">
            View prayer timings, stay updated on current ICQC events &amp; programs,
            view live and recorded events, see the latest announcements, and more
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="#"
              className="flex items-center gap-2 rounded-md bg-[#333] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#222]"
            >
              <Download size={14} /> App Store
            </a>
            <a
              href="#"
              className="flex items-center gap-2 rounded-md bg-[#333] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#222]"
            >
              <Download size={14} /> Google Play
            </a>
          </div>
        </div>
        <div className="flex justify-center pb-6">
          <AppScreenshotCarousel />
        </div>
      </div>
    </section>
  );
}
