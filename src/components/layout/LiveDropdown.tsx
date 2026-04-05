"use client";

import { useState } from "react";
import { ChevronDown, Radio, Youtube, Facebook } from "lucide-react";

export function LiveDropdown() {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-1.5 rounded bg-[#e74c3c] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#c0392b]">
        <Radio size={12} />
        LIVE
        <ChevronDown size={10} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 min-w-[200px] rounded-md border border-gray-100 bg-white py-1 shadow-lg">
          <a
            href="https://icqcmasjid.org/live/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 hover:text-[#e74c3c]"
          >
            <Radio size={13} className="text-[#e74c3c]" />
            LIVE Now At Masjid
          </a>
          <a
            href="https://www.youtube.com/@icqcmasjid"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 hover:text-[#e74c3c]"
          >
            <Youtube size={13} className="text-[#e74c3c]" />
            Youtube Channel
          </a>
          <a
            href="https://www.facebook.com/icqcmasjid"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 hover:text-[#e74c3c]"
          >
            <Facebook size={13} className="text-[#e74c3c]" />
            Facebook Profile
          </a>
        </div>
      )}
    </div>
  );
}
