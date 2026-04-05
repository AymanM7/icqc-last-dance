"use client";

import { Calendar, Clock, Star } from "lucide-react";
import type { EventItem } from "@/types";

interface EventsProps {
  events: EventItem[];
  onMoreInfo: (event: EventItem) => void;
}

export function Events({ events, onMoreInfo }: EventsProps) {
  return (
    <section id="events" className="mb-10">
      <h2 className="mb-5 text-xl font-bold text-[var(--foreground)]">Upcoming Events</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {events.map((e) => (
          <div
            key={e.title}
            className="group overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
          >
            <div className="h-1.5 bg-[var(--brand)]" />
            <div className="p-5">
              <h3 className="text-base font-bold text-[var(--foreground)]">{e.title}</h3>
              {e.description && (
                <p className="mt-1 text-sm text-gray-500">{e.description}</p>
              )}
              <div className="mt-3 space-y-1 text-sm text-gray-400">
                <p className="flex items-center gap-2">
                  <Calendar size={13} /> {e.date}
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={13} /> {e.time}
                </p>
                {e.day && (
                  <p className="flex items-center gap-2">
                    <Star size={13} /> Days: {e.day}
                  </p>
                )}
              </div>
              <button
                onClick={() => onMoreInfo(e)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
              >
                More Info
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
