"use client";

import { useState } from "react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Calendar, Clock, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { EventModal } from "@/components/sections/EventModal";
import type { EventItem } from "@/types";

const allEvents: EventItem[] = [
  {
    title: "Sunday School for Boys & Girls",
    description: "Classes for children covering Islamic studies, Quran recitation, and Arabic language.",
    date: "11 Jan 2026 To 17 May 2026",
    time: "10:00 AM To 02:00 PM",
    day: "Saturday",
    registerUrl: "https://icqcmasjid.org/education/sunday-school-registration/",
  },
  {
    title: "Jumuah Prayer - Session 1",
    description: "First Jumuah congregational prayer. Please arrive on time and follow parking guidelines.",
    date: "Every Friday",
    time: "1:45 PM - Iqamah @ 2:05 PM",
    day: "Friday",
  },
  {
    title: "Jumuah Prayer - Session 2",
    description: "Second Jumuah congregational prayer. Please arrive after 2:15 PM.",
    date: "Every Friday",
    time: "2:45 PM - Iqamah @ 3:05 PM",
    day: "Friday",
  },
  {
    title: "Nazirah Program",
    description: "Quran recitation program for students of all ages. Learn to read the Quran with proper tajweed.",
    date: "Ongoing",
    time: "Contact for schedule",
  },
  {
    title: "Community Iftar",
    description: "Join us for community iftar during Ramadan. All are welcome.",
    date: "During Ramadan",
    time: "At Maghrib time",
  },
  {
    title: "Youth Halaqa",
    description: "Weekly gathering for youth to learn about Islam, discuss current topics, and build community.",
    date: "Weekly",
    time: "After Isha prayer",
    day: "Saturday",
  },
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function EventsPage() {
  const [view, setView] = useState<"monthly" | "weekly">("monthly");
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const today = new Date();
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [calYear, setCalYear] = useState(today.getFullYear());

  const daysInMonth = getDaysInMonth(calYear, calMonth);
  const firstDay = getFirstDayOfMonth(calYear, calMonth);

  const prevMonth = () => {
    if (calMonth === 0) { setCalMonth(11); setCalYear(calYear - 1); }
    else setCalMonth(calMonth - 1);
  };
  const nextMonth = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear(calYear + 1); }
    else setCalMonth(calMonth + 1);
  };

  return (
    <>
      {selectedEvent && <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />}

      <PageBanner
        title="Events"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Events", href: "/events" },
        ]}
      />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-5 sm:py-14">
        <div className="mb-8 flex items-center justify-center gap-2">
          <button
            onClick={() => setView("monthly")}
            className={`rounded-l-lg px-5 py-2 text-sm font-semibold transition-colors ${
              view === "monthly"
                ? "bg-[var(--brand)] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setView("weekly")}
            className={`rounded-r-lg px-5 py-2 text-sm font-semibold transition-colors ${
              view === "weekly"
                ? "bg-[var(--brand)] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Weekly
          </button>
        </div>

        {view === "monthly" && (
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <button onClick={prevMonth} className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100">
                <ChevronLeft size={18} />
              </button>
              <h2 className="text-lg font-bold text-[var(--foreground)]">
                {MONTHS[calMonth]} {calYear}
              </h2>
              <button onClick={nextMonth} className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100">
                <ChevronRight size={18} />
              </button>
            </div>
            <div className="grid grid-cols-7">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div key={d} className="border-b border-gray-100 px-2 py-3 text-center text-xs font-semibold text-gray-400">
                  {d}
                </div>
              ))}
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`e-${i}`} className="border-b border-r border-gray-50 p-3" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const isToday = day === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();
                const isFriday = new Date(calYear, calMonth, day).getDay() === 5;
                return (
                  <div
                    key={day}
                    className={`min-h-[72px] border-b border-r border-gray-50 p-2 ${
                      isToday ? "bg-amber-50/50" : ""
                    }`}
                  >
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                        isToday
                          ? "bg-[var(--brand)] text-white"
                          : "text-gray-600"
                      }`}
                    >
                      {day}
                    </span>
                    {isFriday && (
                      <div className="mt-1 rounded bg-emerald-50 px-1 py-0.5 text-[9px] font-semibold text-emerald-700">
                        Jumuah
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {view === "weekly" && (
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] p-6 shadow-sm ring-1 ring-black/5">
            <p className="mb-4 text-sm text-gray-500">Showing recurring weekly events</p>
            <div className="space-y-3">
              {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((dayName) => {
                const dayEvents = allEvents.filter((e) => e.day === dayName || (dayName === "Friday" && e.title.includes("Jumuah")));
                return (
                  <div key={dayName} className="rounded-xl border border-gray-100 p-4">
                    <h3 className="mb-2 text-sm font-bold text-[var(--foreground)]">{dayName}</h3>
                    {dayEvents.length > 0 ? (
                      <div className="space-y-2">
                        {dayEvents.map((e) => (
                          <div key={e.title} className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
                            <span className="text-sm text-gray-600">{e.title}</span>
                            <span className="text-xs text-gray-400">{e.time}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-400">No scheduled events</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <h2 className="mb-5 mt-12 text-xl font-bold text-[var(--foreground)]">Upcoming Events</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {allEvents.map((e) => (
            <div
              key={e.title}
              className="group overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
            >
              <div className="h-1.5 bg-[var(--brand)]" />
              <div className="p-5">
                <h3 className="text-base font-bold text-[var(--foreground)]">{e.title}</h3>
                {e.description && <p className="mt-1 text-sm text-gray-500">{e.description}</p>}
                <div className="mt-3 space-y-1 text-sm text-gray-400">
                  <p className="flex items-center gap-2"><Calendar size={13} /> {e.date}</p>
                  <p className="flex items-center gap-2"><Clock size={13} /> {e.time}</p>
                  {e.day && <p className="flex items-center gap-2"><Star size={13} /> Days: {e.day}</p>}
                </div>
                <button
                  onClick={() => setSelectedEvent(e)}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
                >
                  More Info
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
