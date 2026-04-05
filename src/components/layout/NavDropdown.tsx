"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { NavItem } from "@/types";

export function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <a
        href={item.href}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noopener noreferrer" : undefined}
        className={`px-4 py-5 text-sm font-medium transition-colors ${
          item.active
            ? "text-[#c8923c]"
            : "text-[#333] hover:text-[#c8923c]"
        }`}
      >
        {item.label}
      </a>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="flex items-center gap-1 px-4 py-5 text-sm font-medium text-[#333] transition-colors hover:text-[#c8923c]"
      >
        {item.label}
        <ChevronDown size={12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 min-w-[220px] rounded-md border border-gray-100 bg-white py-1 shadow-lg">
          {item.children.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              className="block px-4 py-2.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 hover:text-[#c8923c]"
            >
              {c.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
