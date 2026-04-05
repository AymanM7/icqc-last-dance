"use client";

import { useState } from "react";
import { ChevronDown, X, Radio } from "lucide-react";
import { siteNav } from "@/data/navigation";

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white lg:hidden">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <span className="text-lg font-bold text-[#333]">ICQC Masjid</span>
        <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-800">
          <X size={24} />
        </button>
      </div>
      <nav className="max-h-[calc(100vh-64px)] overflow-y-auto px-5 py-2">
        {siteNav.map((item) => (
          <div key={item.label} className="border-b border-gray-50">
            {item.children ? (
              <>
                <button
                  onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                  className="flex w-full items-center justify-between py-3 text-[15px] font-medium text-gray-700"
                >
                  {item.label}
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform ${expanded === item.label ? "rotate-180" : ""}`}
                  />
                </button>
                {expanded === item.label && (
                  <div className="mb-2 ml-4 space-y-1">
                    {item.children.map((c) => (
                      <a
                        key={c.label}
                        href={c.href}
                        target={c.external ? "_blank" : undefined}
                        rel={c.external ? "noopener noreferrer" : undefined}
                        onClick={onClose}
                        className="block py-2 text-sm text-gray-500 hover:text-[#c8923c]"
                      >
                        {c.label}
                      </a>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <a
                href={item.href}
                onClick={onClose}
                className={`block py-3 text-[15px] font-medium ${
                  item.active ? "text-[#c8923c]" : "text-gray-700"
                }`}
              >
                {item.label}
              </a>
            )}
          </div>
        ))}
        <div className="mt-4 space-y-2">
          <a
            href="https://icqcmasjid.org/live/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#e74c3c] py-2.5 text-sm font-bold text-white"
          >
            <Radio size={14} /> LIVE
          </a>
          <div className="flex gap-3">
            <a
              href="https://my.icqcmasjid.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-md border border-[#c8923c] py-2.5 text-center text-sm font-semibold text-[#c8923c]"
            >
              Member
            </a>
            <a
              href="https://services.madinaapps.com/donation/clients/ICQC"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-md bg-[#c8923c] py-2.5 text-center text-sm font-semibold text-white"
            >
              Donate
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}
