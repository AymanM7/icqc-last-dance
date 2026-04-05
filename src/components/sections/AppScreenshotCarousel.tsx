"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { appScreenshots } from "@/data/navigation";

export function AppScreenshotCarousel() {
  const [current, setCurrent] = useState(0);
  const total = appScreenshots.length;

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="relative flex items-center justify-center">
      <button
        onClick={prev}
        className="absolute left-0 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gray-200/80 text-gray-600 transition-colors hover:bg-gray-300"
        aria-label="Previous screenshot"
      >
        <ChevronLeft size={16} />
      </button>

      <div className="mx-10 flex h-[280px] w-[160px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-b shadow-sm">
        {appScreenshots.map((screen, i) => (
          <div
            key={screen.label}
            className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-b ${screen.color} p-5 transition-opacity duration-500 ${
              i === current ? "block" : "hidden"
            }`}
          >
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--brand)] text-lg font-bold text-white shadow">
              IC
            </div>
            <p className="text-sm font-bold text-[var(--foreground)]">ICQC Masjid</p>
            <p className="mt-1 text-[10px] text-gray-400">Prayer · Events · Live</p>
            <div className="mt-4 h-px w-full bg-gray-200/60" />
            <p className="mt-4 text-xs font-semibold text-[var(--brand)]">{screen.label}</p>
            <div className="mt-3 w-full space-y-2">
              <div className="h-2 rounded bg-gray-200/80" />
              <div className="h-2 w-3/4 rounded bg-gray-200/80" />
              <div className="h-2 w-1/2 rounded bg-gray-200/80" />
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={next}
        className="absolute right-0 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gray-200/80 text-gray-600 transition-colors hover:bg-gray-300"
        aria-label="Next screenshot"
      >
        <ChevronRight size={16} />
      </button>

      <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 gap-1.5">
        {appScreenshots.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 w-2 rounded-full transition-colors ${
              i === current ? "bg-[var(--brand)]" : "bg-gray-300"
            }`}
            aria-label={`Screenshot ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
