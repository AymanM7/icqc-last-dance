"use client";

import { useState } from "react";
import { TopBar } from "./TopBar";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";
import { Footer } from "./Footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <TopBar />
      <Header onMobileOpen={() => setMobileOpen(true)} />
      {children}
      <Footer />
    </div>
  );
}
