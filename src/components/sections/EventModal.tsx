"use client";

import { X } from "lucide-react";
import type { EventItem } from "@/types";

export function EventModal({ event, onClose }: { event: EventItem; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
        >
          <X size={18} />
        </button>
        <h3 className="pr-8 text-lg font-bold text-[var(--foreground)]">{event.title}</h3>
        <div className="mt-3 space-y-1.5 text-sm text-gray-500">
          <p>
            Date: <span className="font-semibold text-[var(--foreground)]">{event.date}</span>
          </p>
          <p>
            Time: <span className="font-semibold text-[var(--foreground)]">{event.time}</span>
          </p>
        </div>
        {event.description && (
          <p className="mt-3 text-sm text-gray-500">{event.description}</p>
        )}
        {event.registerUrl && (
          <a
            href={event.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
          >
            Register Here!
          </a>
        )}
      </div>
    </div>
  );
}
