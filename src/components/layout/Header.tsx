"use client";

import Image from "next/image";
import { Menu, Radio } from "lucide-react";
import { siteNav } from "@/data/navigation";
import { NavDropdown } from "./NavDropdown";
import { LiveDropdown } from "./LiveDropdown";

export function Header({ onMobileOpen }: { onMobileOpen: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-5">
        <a href="https://icqcmasjid.org/" className="shrink-0 py-2.5" aria-label="ICQC Home">
          <Image
            src="https://icqcmasjid.org/wp-content/uploads/2022/02/LogoAnimatedICQC.gif"
            alt="ICQC Logo"
            width={859}
            height={422}
            className="h-12 w-auto sm:h-14"
          />
        </a>

        <div className="hidden min-w-0 flex-1 items-center overflow-x-auto lg:flex" data-testid="desktop-nav-links">
          {siteNav.map((item) => (
            <NavDropdown key={item.label} item={item} />
          ))}
        </div>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <a
            href="https://my.icqcmasjid.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-[var(--brand)] px-3 py-1.5 text-xs font-semibold text-[var(--brand)] transition-colors hover:bg-[var(--brand)] hover:text-white"
          >
            Member
          </a>
          <a
            href="https://services.madinaapps.com/donation/clients/ICQC"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded bg-[var(--brand)] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
          >
            Donate
          </a>
          <LiveDropdown />
        </div>

        <div className="flex w-full items-center justify-between py-3 lg:hidden">
          <span className="text-sm font-medium text-gray-500">ICQC Navigation</span>
          <div className="flex items-center gap-3">
            <a
              href="https://icqcmasjid.org/live/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 rounded bg-[#e74c3c] px-3 py-1.5 text-[11px] font-bold text-white"
            >
              <Radio size={10} />
              LIVE
            </a>
            <button
              onClick={onMobileOpen}
              className="p-1 text-gray-600 hover:text-gray-900"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
