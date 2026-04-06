"use client";

import { useState } from "react";
import { PageBanner } from "@/components/layout/PageBanner";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const HIJRI_MONTHS: Record<string, string> = {
  "January 2026": "Rajab 1447",
  "February 2026": "Shaʻban 1447",
  "March 2026": "Ramadan 1447",
  "April 2026": "Shawwal 1447",
  "May 2026": "Dhul Qaʿdah 1447",
  "June 2026": "Dhul Ḥijjah 1447",
  "July 2026": "Muḥarram 1448",
  "August 2026": "Ṣafar 1448",
  "September 2026": "Rabīʿ al-Awwal 1448",
  "October 2026": "Rabīʿ ath-Thānī 1448",
  "November 2026": "Jumādā al-Ūlā 1448",
  "December 2026": "Jumādā ath-Thāniyah 1448",
};

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function computeSunTimes(dayOfYear: number) {
  const baseHour = 6;
  const offset = Math.sin(((dayOfYear - 80) / 365) * 2 * Math.PI);

  const fajrH = baseHour - Math.round(offset * 0.3);
  const fajrM = 15 - Math.round(offset * 15);
  const sunriseH = 7 - Math.round(offset * 0.5);
  const sunriseM = 30 - Math.round(offset * 20);
  const zuhrH = 12;
  const zuhrM = 30 + Math.round(offset * 10);
  const asrH = 3 + Math.round(offset * 2);
  const asrM = 15 + Math.round(offset * 20);
  const maghribH = 6 + Math.round(offset * 1.5);
  const maghribM = 0 + Math.round(offset * 50);
  const ishaH = 7 + Math.round(offset * 2);
  const ishaM = 0 + Math.round(offset * 25);

  const fmt = (h: number, m: number, pm: boolean) => {
    const hh = ((h - 1) % 12) + 1;
    const mm = Math.max(0, Math.min(59, m));
    return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")} ${pm ? "PM" : "AM"}`;
  };

  return {
    fajr: fmt(fajrH, Math.max(0, Math.min(59, fajrM)), false),
    sunrise: fmt(sunriseH, Math.max(0, Math.min(59, sunriseM)), false),
    zuhr: fmt(zuhrH, Math.max(0, Math.min(59, zuhrM)), true),
    asr: fmt(asrH, Math.max(0, Math.min(59, asrM)), true),
    maghrib: fmt(maghribH, Math.max(0, Math.min(59, maghribM)), true),
    isha: fmt(ishaH, Math.max(0, Math.min(59, ishaM)), true),
  };
}

function dayOfYear(year: number, month: number, day: number) {
  const d = new Date(year, month, day);
  const start = new Date(year, 0, 0);
  return Math.floor((d.getTime() - start.getTime()) / 86400000);
}

export default function YearPrayerTimesPage() {
  const [year] = useState(2026);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  const prevMonth = () => setSelectedMonth((m) => (m === 0 ? 11 : m - 1));
  const nextMonth = () => setSelectedMonth((m) => (m === 11 ? 0 : m + 1));

  const daysInMonth = getDaysInMonth(year, selectedMonth);
  const monthKey = `${MONTHS[selectedMonth]} ${year}`;
  const hijriMonth = HIJRI_MONTHS[monthKey] || "";

  const rows = Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const date = new Date(year, selectedMonth, day);
    const dayName = DAYS[date.getDay()];
    const doy = dayOfYear(year, selectedMonth, day);
    const times = computeSunTimes(doy);
    return { day, dayName, date, ...times };
  });

  return (
    <>
      <PageBanner
        title="Yearly Prayer Times"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Year Prayer Times", href: "/yearpt" },
        ]}
      />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-5 sm:py-14">
        <p className="mb-6 text-center text-sm text-gray-500">
          Prayer times for {year}. Times shown are approximate adhan times for the Frisco, TX area.
        </p>

        <div className="mb-6 flex flex-wrap items-center justify-center gap-1">
          {MONTHS.map((m, i) => (
            <button
              key={m}
              onClick={() => setSelectedMonth(i)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                i === selectedMonth
                  ? "bg-[var(--brand)] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {m.slice(0, 3)}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
          <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
            <button onClick={prevMonth} className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100">
              <ChevronLeft size={18} />
            </button>
            <div className="text-center">
              <h2 className="text-lg font-bold text-[var(--foreground)]">
                {MONTHS[selectedMonth]} {year}
              </h2>
              {hijriMonth && (
                <p className="text-xs text-gray-400">{hijriMonth}</p>
              )}
            </div>
            <button onClick={nextMonth} className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100">
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="px-4 py-3 text-left font-semibold text-gray-500">Day</th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-500">Fajr</th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-500">Sunrise</th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-500">Ẓuhr</th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-500">ʿAṣr</th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-500">Maghrib</th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-500">ʿIshāʾ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {rows.map((row) => {
                  const isToday =
                    row.date.getDate() === new Date().getDate() &&
                    row.date.getMonth() === new Date().getMonth() &&
                    row.date.getFullYear() === new Date().getFullYear();
                  const isFriday = row.dayName === "Fri";

                  return (
                    <tr
                      key={row.day}
                      className={`transition-colors hover:bg-gray-50/50 ${
                        isToday ? "bg-amber-50/50 font-semibold" : ""
                      } ${isFriday ? "bg-emerald-50/30" : ""}`}
                    >
                      <td className="whitespace-nowrap px-4 py-2.5 text-gray-600">
                        {String(row.day).padStart(2, "0")} {MONTHS[selectedMonth].slice(0, 3)} {year}, {row.dayName}
                        {isToday && (
                          <span className="ml-2 rounded-full bg-[var(--brand)] px-1.5 py-0.5 text-[9px] font-bold text-white">
                            TODAY
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-2.5 text-center tabular-nums text-gray-600">{row.fajr}</td>
                      <td className="px-4 py-2.5 text-center tabular-nums text-gray-600">{row.sunrise}</td>
                      <td className="px-4 py-2.5 text-center tabular-nums text-gray-600">{row.zuhr}</td>
                      <td className="px-4 py-2.5 text-center tabular-nums text-gray-600">{row.asr}</td>
                      <td className="px-4 py-2.5 text-center tabular-nums text-gray-600">{row.maghrib}</td>
                      <td className="px-4 py-2.5 text-center tabular-nums text-gray-600">{row.isha}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}
