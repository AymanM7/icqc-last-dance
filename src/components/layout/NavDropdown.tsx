"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import type { NavItem } from "@/types";

function NavLink({ item, className }: { item: NavItem; className: string }) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
        {item.label}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className}>
      {item.label}
    </Link>
  );
}

export function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = item.active || pathname === item.href ||
    (item.children?.some((c) => pathname === c.href || pathname.startsWith(c.href.split("#")[0])));

  if (!item.children) {
    return (
      <NavLink
        item={item}
        className={`px-4 py-5 text-sm font-medium transition-colors ${
          isActive ? "text-[#c8923c]" : "text-[#333] hover:text-[#c8923c]"
        }`}
      />
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className={`flex items-center gap-1 px-4 py-5 text-sm font-medium transition-colors ${
          isActive ? "text-[#c8923c]" : "text-[#333] hover:text-[#c8923c]"
        }`}
      >
        {item.label}
        <ChevronDown size={12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 min-w-[220px] rounded-md border border-gray-100 bg-white py-1 shadow-lg">
          {item.children.map((c) => (
            <NavLink
              key={c.label}
              item={c}
              className="block px-4 py-2.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 hover:text-[#c8923c]"
            />
          ))}
        </div>
      )}
    </div>
  );
}
