"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Clock,
  Calendar,
  Heart,
  MapPin,
  BookOpen,
  Video,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  CloudSun,
  Star,
  Menu,
  X,
  Download,
  Smartphone,
  FileText,
  Handshake,
  Play,
  Youtube,
  Facebook,
  Mail,
  Radio,
  Camera,
  MessageCircle,
  Info,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  TYPES                                                              */
/* ------------------------------------------------------------------ */

interface PrayerTime {
  name: string;
  adhan: string;
  iqamah?: string;
}

interface EventItem {
  title: string;
  description?: string;
  date: string;
  time: string;
  day?: string;
  registerUrl?: string;
}

interface Announcement {
  title: string;
  date?: string;
  body: string;
}

interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  active?: boolean;
  children?: NavItem[];
}

interface IqamahEntry {
  name: string;
  time: string;
  target: Date;
}

export interface ICQCLandingProps {
  prayerTimes?: PrayerTime[];
  events?: EventItem[];
  announcements?: Announcement[];
}

/* ------------------------------------------------------------------ */
/*  NAV — exact match to icqcmasjid.org                                */
/* ------------------------------------------------------------------ */

const siteNav: NavItem[] = [
  { label: "Home", href: "#", active: true },
  {
    label: "About Us",
    href: "#",
    children: [
      { label: "About ICQC", href: "https://icqcmasjid.org/about-icqc/", external: true },
      { label: "Constitution", href: "https://icqcmasjid.org/constitution/", external: true },
      { label: "Our Imam", href: "https://icqcmasjid.org/our-imam/", external: true },
      { label: "Current Board", href: "https://icqcmasjid.org/current-board/", external: true },
    ],
  },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "https://icqcmasjid.org/gallery/", external: true },
  {
    label: "Forms",
    href: "#",
    children: [
      { label: "Membership", href: "https://icqcmasjid.org/forms/membership/", external: true },
      { label: "School Excuse Form", href: "https://icqcmasjid.org/forms/", external: true },
    ],
  },
  {
    label: "Education",
    href: "#",
    children: [
      { label: "Nazirah Program", href: "https://icqcmasjid.org/education/nazirah-program/", external: true },
      { label: "Sunday School", href: "https://icqcmasjid.org/education/sunday-school-registration/", external: true },
    ],
  },
  {
    label: "Services",
    href: "#",
    children: [
      { label: "Community Assistance", href: "https://icqcmasjid.org/services/community-assistance/", external: true },
    ],
  },
  { label: "Youth", href: "https://icqcmasjid.org/youth/", external: true },
  {
    label: "Duas",
    href: "#",
    children: [
      { label: "40 Durood", href: "https://icqcmasjid.org/duas/40-durood/", external: true },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const defaultPrayers: PrayerTime[] = [
  { name: "Fajr", adhan: "06:22", iqamah: "06:45" },
  { name: "Sunrise", adhan: "07:30" },
  { name: "Ẓuhr", adhan: "01:35", iqamah: "01:50" },
  { name: "ʿAṣr", adhan: "05:02", iqamah: "06:00" },
  { name: "Maghrib", adhan: "07:41", iqamah: "07:46" },
  { name: "ʿIshāʾ", adhan: "09:02", iqamah: "09:15" },
];

const defaultEvents: EventItem[] = [
  {
    title: "Sunday School for Boys & Girls",
    description: "Classes",
    date: "11 Jan 2026 To 17 May 2026",
    time: "10:00 AM To 02:00 PM",
    day: "Saturday",
    registerUrl: "https://icqcmasjid.org/education/sunday-school-registration/",
  },
];

const defaultAnnouncements: Announcement[] = [
  {
    title: "Jumuʿah & ʿEīd",
    date: "20 Mar 2026",
    body: "A statement from Muftī Tawṣīf about the obligation of praying the Jumuʿah prayer when the day of Jumuʿah coincides with ʿEīd.",
  },
  {
    title: "Jumuʿah Parking",
    date: "20 Jan 2026",
    body: "1st Jumuʿah: 1:30 PM · 2nd Jumuʿah: 2:30 PM → Arrive after 2:15 PM. Park only in designated masjid areas. Enter via Lebanon Rd, exit via Bastsford Dr.",
  },
];

/* ------------------------------------------------------------------ */
/*  SUB COMPONENTS                                                     */
/* ------------------------------------------------------------------ */

function NavDropdown({ item }: { item: NavItem }) {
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

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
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
        <div className="mt-4 flex gap-3">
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
      </nav>
    </div>
  );
}

function PrayerIcon({ name }: { name: string }) {
  const size = 14;
  const map: Record<string, React.ReactNode> = {
    Fajr: <Moon size={size} />,
    Sunrise: <Sunrise size={size} />,
    "Ẓuhr": <Sun size={size} />,
    "ʿAṣr": <CloudSun size={size} />,
    Maghrib: <Sunset size={size} />,
    "ʿIshāʾ": <Star size={size} />,
  };
  return <>{map[name] || <Clock size={size} />}</>;
}

function buildLocalTimeTarget(time: string, addDays: number) {
  const [hoursRaw, minutesRaw] = time.split(":");
  const hours = Number(hoursRaw);
  const minutes = Number(minutesRaw);
  const target = new Date();
  target.setDate(target.getDate() + addDays);
  target.setHours(hours, minutes, 0, 0);
  return target;
}

function formatDuration(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;
}

/* ------------------------------------------------------------------ */
/*  MAIN COMPONENT                                                     */
/* ------------------------------------------------------------------ */

const ICQCLanding: React.FC<ICQCLandingProps> = ({
  prayerTimes = defaultPrayers,
  events = defaultEvents,
  announcements = defaultAnnouncements,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const nextIqamah = useMemo<IqamahEntry | null>(() => {
    const todayCandidates: IqamahEntry[] = prayerTimes
      .filter((p) => p.iqamah)
      .map((p) => ({ name: p.name, time: p.iqamah!, target: buildLocalTimeTarget(p.iqamah!, 0) }))
      .sort((a, b) => a.target.getTime() - b.target.getTime());

    const upcomingToday = todayCandidates.find((entry) => entry.target.getTime() > now.getTime());
    if (upcomingToday) return upcomingToday;

    if (!todayCandidates.length) return null;
    const firstTomorrow = todayCandidates[0];
    return {
      ...firstTomorrow,
      target: buildLocalTimeTarget(firstTomorrow.time, 1),
    };
  }, [prayerTimes, now]);

  const countdownText = nextIqamah
    ? formatDuration(nextIqamah.target.getTime() - now.getTime())
    : "No upcoming iqamah";

  useEffect(() => {
    const runId = `run-${Date.now()}`;
    const topbar = document.querySelector('[data-testid="topbar"]') as HTMLElement | null;
    const socials = document.querySelector(
      '[data-testid="topbar-socials"]'
    ) as HTMLElement | null;
    const actions = document.querySelector(
      '[data-testid="topbar-actions"]'
    ) as HTMLElement | null;
    const nav = document.querySelector('[data-testid="main-nav"]') as HTMLElement | null;
    const desktopLinks = document.querySelector(
      '[data-testid="desktop-nav-links"]'
    ) as HTMLElement | null;
    const liveButton = document.querySelector('[data-testid="live-button"]') as HTMLElement | null;
    const hero = document.querySelector('[data-testid="hero"]') as HTMLElement | null;

    const topbarRect = topbar?.getBoundingClientRect();
    const socialsRect = socials?.getBoundingClientRect();
    const actionsRect = actions?.getBoundingClientRect();
    const navRect = nav?.getBoundingClientRect();
    const heroRect = hero?.getBoundingClientRect();
    const firstDesktopLink = desktopLinks?.querySelector("a") as HTMLElement | null;

    // #region agent log
    fetch("http://127.0.0.1:7372/ingest/1f2ca95b-e080-4ff3-be4f-c54e982f58df", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "86979c",
      },
      body: JSON.stringify({
        sessionId: "86979c",
        runId,
        hypothesisId: "H1",
        location: "icqc-landing.tsx:layout-topbar",
        message: "Topbar alignment metrics",
        data: {
          viewportWidth: window.innerWidth,
          iconCount: socials?.querySelectorAll("a").length ?? 0,
          actionCount: actions?.querySelectorAll("a").length ?? 0,
          topbarCenterX: topbarRect ? Math.round(topbarRect.left + topbarRect.width / 2) : null,
          socialsCenterX: socialsRect ? Math.round(socialsRect.left + socialsRect.width / 2) : null,
          actionsLeftX: actionsRect ? Math.round(actionsRect.left) : null,
          actionsRightX: actionsRect ? Math.round(actionsRect.right) : null,
        },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion

    // #region agent log
    fetch("http://127.0.0.1:7372/ingest/1f2ca95b-e080-4ff3-be4f-c54e982f58df", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "86979c",
      },
      body: JSON.stringify({
        sessionId: "86979c",
        runId,
        hypothesisId: "H2",
        location: "icqc-landing.tsx:styles-nav",
        message: "Color and typography snapshot",
        data: {
          topbarBg: topbar ? getComputedStyle(topbar).backgroundColor : null,
          navBg: nav ? getComputedStyle(nav).backgroundColor : null,
          firstLinkColor: firstDesktopLink ? getComputedStyle(firstDesktopLink).color : null,
          firstLinkFontSize: firstDesktopLink ? getComputedStyle(firstDesktopLink).fontSize : null,
          firstLinkFontWeight: firstDesktopLink ? getComputedStyle(firstDesktopLink).fontWeight : null,
          liveBg: liveButton ? getComputedStyle(liveButton).backgroundColor : null,
        },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion

    // #region agent log
    fetch("http://127.0.0.1:7372/ingest/1f2ca95b-e080-4ff3-be4f-c54e982f58df", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "86979c",
      },
      body: JSON.stringify({
        sessionId: "86979c",
        runId,
        hypothesisId: "H3",
        location: "icqc-landing.tsx:hero-structure",
        message: "Hero sizing and spacing snapshot",
        data: {
          navHeight: navRect ? Math.round(navRect.height) : null,
          heroHeight: heroRect ? Math.round(heroRect.height) : null,
          heroTop: heroRect ? Math.round(heroRect.top) : null,
          heroText: hero?.textContent?.includes("Tarāwīḥ Today") ?? false,
        },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion

    // #region agent log
    fetch("http://127.0.0.1:7372/ingest/1f2ca95b-e080-4ff3-be4f-c54e982f58df", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "86979c",
      },
      body: JSON.stringify({
        sessionId: "86979c",
        runId,
        hypothesisId: "H4",
        location: "icqc-landing.tsx:breakpoint-visibility",
        message: "Desktop vs mobile nav visibility",
        data: {
          viewportWidth: window.innerWidth,
          desktopNavDisplay: desktopLinks ? getComputedStyle(desktopLinks).display : null,
          liveButtonDisplay: liveButton ? getComputedStyle(liveButton).display : null,
          mobileMenuOpen: mobileOpen,
        },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion
  }, [mobileOpen]);

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#333]">
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* ═══ GOLD TOP BAR — icons centered, Member/Donate right ═══ */}
      <div className="bg-[#c8923c]" data-testid="topbar">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-5 py-2.5">
          <div className="flex items-center gap-3" data-testid="topbar-socials">
            {[Camera, MessageCircle, Facebook, Youtube, Info].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
              >
                <Icon size={14} />
              </a>
            ))}

            <div className="ml-5 flex items-center gap-2.5" data-testid="topbar-actions">
              <a
                href="https://my.icqcmasjid.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-white px-4 py-1 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#c8923c]"
              >
                Member
              </a>
              <a
                href="https://services.madinaapps.com/donation/clients/ICQC"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-white px-4 py-1 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#c8923c]"
              >
                Donate
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ WHITE NAV — no logo, links left, LIVE button right ═══ */}
      <nav className="sticky top-0 z-40 border-b border-gray-200 bg-white" data-testid="main-nav">
        <div className="mx-auto flex max-w-7xl items-center px-5">
          {/* Desktop nav links */}
          <div className="hidden flex-1 items-center lg:flex" data-testid="desktop-nav-links">
            {siteNav.map((item) => (
              <NavDropdown key={item.label} item={item} />
            ))}
          </div>

          {/* LIVE button — far right */}
          <a
            href="https://icqcmasjid.org/live/"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="live-button"
            className="hidden items-center gap-1.5 rounded bg-[#e74c3c] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#c0392b] lg:flex"
          >
            <Radio size={12} />
            LIVE
          </a>

          {/* Mobile */}
          <div className="flex w-full items-center justify-between py-3 lg:hidden">
            <span className="text-base font-bold text-[#333]">ICQC Masjid</span>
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
                onClick={() => setMobileOpen(true)}
                className="p-1 text-gray-600 hover:text-gray-900"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ═══ HERO — Taraweeh banner with mosque background ═══ */}
      <section
        data-testid="hero"
        className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(30,30,40,0.65), rgba(30,30,40,0.80)), url('https://images.unsplash.com/photo-1564769625905-50e93615e769?w=1400&q=80')",
        }}
      >
        <div className="relative z-10 px-5 py-16 text-center">
          <h1 className="font-serif text-4xl font-bold italic text-white md:text-5xl">
            Tarāwīḥ Today
          </h1>
          <p className="mt-4 text-lg font-medium text-white/90">Check Schedule</p>
          <p className="text-2xl font-bold text-white">03/20/26</p>
          <p className="mt-2 text-sm text-white/70">Tarāwīḥ Starts Feb 18</p>
        </div>
      </section>

      {/* ═══ MAIN CONTENT ═══ */}
      <div className="mx-auto max-w-7xl px-5 py-10">

        {/* ── Prayer Timings Card ── */}
        <section id="prayer" className="mb-10">
          <div className="overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-[#333]">Prayer Timings</h2>
                <p className="mt-1 text-xs text-gray-500">
                  {nextIqamah
                    ? `Next Iqamah: ${nextIqamah.name} (${nextIqamah.time}) in ${countdownText}`
                    : "Next Iqamah: unavailable"}
                </p>
              </div>
              <div className="text-right">
                <span className="rounded-full bg-[#c8923c] px-3 py-1 text-xs font-semibold text-white">
                  20 Mar (30 Ramadan)
                </span>
                <p className="mt-1 text-xs font-semibold text-[#c8923c]">{countdownText}</p>
              </div>
            </div>

            <div className="divide-y divide-gray-50">
              {/* Header row */}
              <div className="grid grid-cols-3 px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                <span>Prayer</span>
                <span className="text-center">Adhan</span>
                <span className="text-right">Iqamah</span>
              </div>
              {prayerTimes.map((p) => (
                <div
                  key={p.name}
                  className="grid grid-cols-3 items-center px-6 py-3 transition-colors hover:bg-gray-50/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#c8923c]/10 text-[#c8923c]">
                      <PrayerIcon name={p.name} />
                    </div>
                    <span className="text-sm font-semibold text-[#333]">{p.name}</span>
                  </div>
                  <span className="text-center text-sm tabular-nums text-gray-500">{p.adhan}</span>
                  <span className="text-right text-sm font-semibold tabular-nums text-[#c8923c]">
                    {p.iqamah || "—"}
                  </span>
                </div>
              ))}
            </div>

            {/* Jumuah */}
            <div className="border-t border-gray-100 bg-[#fdf8f0] px-6 py-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#c8923c]">
                Jumuʿah
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-[#333]">Jumuʿah 1 — 01:45</p>
                  <p className="text-gray-500">Iqāmah @ 2:05 PM</p>
                </div>
                <div>
                  <p className="font-semibold text-[#333]">Jumuʿah 2 — 02:45</p>
                  <p className="text-gray-500">Iqāmah @ 3:05 PM</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 px-6 py-3">
              <a
                href="https://icqcmasjid.org/yearpt"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm font-medium text-[#c8923c] transition-colors hover:text-[#a07030]"
              >
                Full Year Prayer Times
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </section>

        {/* ── Upcoming Events ── */}
        <section id="events" className="mb-10">
          <h2 className="mb-5 text-xl font-bold text-[#333]">Upcoming Events</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <div
                key={e.title}
                className="group overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="h-1.5 bg-[#c8923c]" />
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#333]">{e.title}</h3>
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
                  {e.registerUrl && (
                    <a
                      href={e.registerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#c8923c] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#b07e30]"
                    >
                      Register Here
                      <ChevronRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Announcements ── */}
        <section className="mb-10">
          <h2 className="mb-5 text-xl font-bold text-[#333]">Announcements</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {announcements.map((a) => (
              <div
                key={a.title}
                className="rounded-xl bg-white p-5 shadow-sm"
              >
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#c8923c]">{a.title}</h3>
                  {a.date && (
                    <span className="text-xs text-gray-400">{a.date}</span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-gray-500">{a.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Donate ── */}
        <section className="mb-10">
          <div className="overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="bg-gradient-to-r from-[#c8923c] to-[#a07030] px-8 py-12 text-center">
              <Heart size={32} className="mx-auto mb-3 text-white/80" />
              <h2 className="text-3xl font-bold text-white">Donate to ICQC</h2>
              <p className="mx-auto mt-2 max-w-md text-white/70">
                Your generous contributions support community programs, education,
                and masjid services.
              </p>
              <a
                href="https://services.madinaapps.com/donation/clients/ICQC"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-bold text-[#c8923c] transition-colors hover:bg-gray-50"
              >
                Donate Now
                <Heart size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* ── Download App ── */}
        <section className="mb-10">
          <div className="grid items-center gap-6 rounded-xl bg-white p-8 shadow-sm lg:grid-cols-2">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Smartphone size={20} className="text-[#c8923c]" />
                <h2 className="text-xl font-bold text-[#333]">Download Our App</h2>
              </div>
              <p className="text-sm leading-relaxed text-gray-500">
                View prayer timings, stay updated on current ICQC events &amp; programs,
                view live and recorded events, see the latest announcements, and more.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="#"
                  className="flex items-center gap-2 rounded-md bg-[#333] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#222]"
                >
                  <Download size={14} /> App Store
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 rounded-md bg-[#333] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#222]"
                >
                  <Download size={14} /> Google Play
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="flex h-[220px] w-[160px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-[#fdf8f0] p-5 shadow-sm">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-[#c8923c] text-base font-bold text-white">
                  IC
                </div>
                <p className="text-xs font-bold text-[#333]">ICQC Masjid</p>
                <p className="text-[9px] text-gray-400">Prayer · Events · Live</p>
                <div className="mt-3 h-px w-full bg-gray-100" />
                <div className="mt-3 w-full space-y-1.5">
                  <div className="h-1.5 rounded bg-gray-100" />
                  <div className="h-1.5 w-3/4 rounded bg-gray-100" />
                  <div className="h-1.5 w-1/2 rounded bg-gray-100" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Quick Links Grid ── */}
        <section className="mb-10">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <BookOpen size={18} />, label: "Sunday School", desc: "Registration open", href: "https://icqcmasjid.org/education/sunday-school-registration/" },
              { icon: <Video size={18} />, label: "Live Stream", desc: "Watch now", href: "https://icqcmasjid.org/live/" },
              { icon: <Handshake size={18} />, label: "Community Aid", desc: "Assistance services", href: "https://icqcmasjid.org/services/community-assistance/" },
              { icon: <FileText size={18} />, label: "Forms", desc: "Membership & more", href: "https://icqcmasjid.org/forms/" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#c8923c]/10 text-[#c8923c]">
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#333] group-hover:text-[#c8923c]">
                    {item.label}
                  </p>
                  <p className="text-[11px] text-gray-400">{item.desc}</p>
                </div>
                <ChevronRight size={14} className="shrink-0 text-gray-300 group-hover:text-[#c8923c]" />
              </a>
            ))}
          </div>
        </section>
      </div>

      {/* ═══ FOOTER ═══ */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-4">
          <div>
            <p className="text-lg font-bold text-[#333]">ICQC Masjid</p>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              ICQC is a 501(c)(3) nonprofit organization serving the Frisco,
              Plano, Allen, and McKinney communities since 2018.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
              Information
            </p>
            <p className="flex items-start gap-2 text-sm text-gray-500">
              <MapPin size={14} className="mt-0.5 shrink-0 text-[#c8923c]" />
              14800 Lebanon Rd, Frisco TX 75035
            </p>
            <p className="mt-2 text-xs text-gray-400">Tax ID: 82-4636988</p>
          </div>

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
              Quick Links
            </p>
            <ul className="space-y-2">
              {[
                { label: "About ICQC", href: "https://icqcmasjid.org/about-icqc/" },
                { label: "Events", href: "https://icqcmasjid.org/events/" },
                { label: "Education", href: "https://icqcmasjid.org/education/" },
                { label: "Forms", href: "https://icqcmasjid.org/forms/" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 transition-colors hover:text-[#c8923c]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
              Connect
            </p>
            <ul className="space-y-2">
              {[
                { icon: <Youtube size={14} />, label: "YouTube", href: "https://www.youtube.com/@icqcmasjid" },
                { icon: <Facebook size={14} />, label: "Facebook", href: "https://www.facebook.com/icqcmasjid" },
                { icon: <Play size={14} />, label: "Live Stream", href: "https://icqcmasjid.org/live/" },
                { icon: <Mail size={14} />, label: "IT@icqcmasjid.org", href: "mailto:it@icqcmasjid.org" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-[#c8923c]"
                  >
                    <span className="text-[#c8923c]">{l.icon}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 px-5 py-4">
          <p className="text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Islamic Center of Quad Cities Inc.
            All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export { ICQCLanding };
