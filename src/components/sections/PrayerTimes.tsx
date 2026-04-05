"use client";

import { ExternalLink } from "lucide-react";
import type { PrayerTime } from "@/types";
import { PrayerIcon } from "@/lib/prayer-utils";

interface PrayerTimesProps {
  prayerTimes: PrayerTime[];
  countdownText: string;
  todayFormatted: string;
}

export function PrayerTimes({ prayerTimes, countdownText, todayFormatted }: PrayerTimesProps) {
  return (
    <section id="prayer" className="mb-10">
      <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-[var(--foreground)]">Prayer Timings</h2>
            <p className="mt-1 text-xs text-gray-500" suppressHydrationWarning>
              {todayFormatted} (17 Shawwal)
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium text-gray-500">Next Iqamah In</p>
            <p className="mt-0.5 text-lg font-bold tabular-nums text-[var(--brand)]" suppressHydrationWarning>
              {countdownText}
            </p>
          </div>
        </div>

        <div className="border-b border-gray-100 px-6 py-2">
          <p className="text-center text-xs text-gray-400" suppressHydrationWarning>
            {todayFormatted} (17 Shawwal) &middot; 17 Shawwal 1447
          </p>
        </div>

        <div className="divide-y divide-gray-50">
          {prayerTimes.map((p) => (
            <div
              key={p.name}
              className="flex items-center justify-between px-6 py-3 transition-colors hover:bg-gray-50/50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[color:var(--brand)]/10 text-[var(--brand)]">
                  <PrayerIcon name={p.name} />
                </div>
                <span className="text-sm font-semibold text-[var(--foreground)]">{p.name}</span>
              </div>
              <span className="text-sm tabular-nums text-gray-600">
                {p.adhan}
                {p.iqamah && (
                  <>
                    <span className="mx-1.5 text-gray-300">|</span>
                    <span className="font-semibold text-[var(--brand)]">{p.iqamah}</span>
                  </>
                )}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 bg-amber-50/70 px-6 py-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
            Jumuʿah
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-semibold text-[var(--foreground)]">Jumuʿah 1 - 01:45</p>
              <p className="text-gray-500">Iqāmah @ 2:05 PM</p>
            </div>
            <div>
              <p className="font-semibold text-[var(--foreground)]">Jumuʿah 2 - 02:45</p>
              <p className="text-gray-500">Iqāmah @ 3:05 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 px-6 py-3">
          <a
            href="https://icqcmasjid.org/yearpt"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-sm font-medium text-[var(--brand)] transition-colors hover:text-[var(--brand-dark)]"
          >
            Full Year Prayer Times
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </section>
  );
}
