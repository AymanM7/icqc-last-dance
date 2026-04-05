"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Clock,
  Calendar,
  Heart,
  MapPin,
  ExternalLink,
  ChevronDown,
  ChevronLeft,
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
  Play,
  Youtube,
  Facebook,
  Mail,
  Radio,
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

const heroSlides = [
  "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=1600&q=80",
  "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1600&q=80",
  "https://images.unsplash.com/photo-1545167496-5a44c1d4083a?w=1600&q=80",
];

const appScreenshots = [
  { label: "Prayer Times", color: "from-amber-100 to-amber-50" },
  { label: "Events", color: "from-emerald-100 to-emerald-50" },
  { label: "Live Stream", color: "from-sky-100 to-sky-50" },
];

const defaultPrayers: PrayerTime[] = [
  { name: "Fajr", adhan: "06:00", iqamah: "06:30" },
  { name: "Sunrise", adhan: "07:09" },
  { name: "Ẓuhr", adhan: "01:30", iqamah: "01:50" },
  { name: "ʿAṣr", adhan: "05:05", iqamah: "06:15" },
  { name: "Maghrib", adhan: "07:53", iqamah: "07:58" },
  { name: "ʿIshāʾ", adhan: "09:16", iqamah: "09:20" },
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

function LiveDropdown() {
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

function EventModal({ event, onClose }: { event: EventItem; onClose: () => void }) {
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

function HeroCarousel({ slides }: { slides: string[] }) {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section data-testid="hero" className="relative h-[320px] overflow-hidden md:h-[420px] lg:h-[480px]">
      {slides.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <Image
            src={src}
            alt={`ICQC Masjid slide ${i + 1}`}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="100vw"
          />
        </div>
      ))}

      <button
        onClick={prev}
        className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white transition-colors hover:bg-black/50"
        aria-label="Previous slide"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white transition-colors hover:bg-black/50"
        aria-label="Next slide"
      >
        <ChevronRight size={22} />
      </button>

      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              i === current ? "bg-white" : "bg-white/40"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

function AppScreenshotCarousel() {
  const [current, setCurrent] = useState(0);
  const total = appScreenshots.length;

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="relative flex items-center justify-center">
      <button
        onClick={prev}
        className="absolute left-0 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gray-200/80 text-gray-600 transition-colors hover:bg-gray-300"
        aria-label="Previous screenshot"
      >
        <ChevronLeft size={16} />
      </button>

      <div className="mx-10 flex h-[280px] w-[160px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-b shadow-sm">
        {appScreenshots.map((screen, i) => (
          <div
            key={screen.label}
            className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-b ${screen.color} p-5 transition-opacity duration-500 ${
              i === current ? "block" : "hidden"
            }`}
          >
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--brand)] text-lg font-bold text-white shadow">
              IC
            </div>
            <p className="text-sm font-bold text-[var(--foreground)]">ICQC Masjid</p>
            <p className="mt-1 text-[10px] text-gray-400">Prayer · Events · Live</p>
            <div className="mt-4 h-px w-full bg-gray-200/60" />
            <p className="mt-4 text-xs font-semibold text-[var(--brand)]">{screen.label}</p>
            <div className="mt-3 w-full space-y-2">
              <div className="h-2 rounded bg-gray-200/80" />
              <div className="h-2 w-3/4 rounded bg-gray-200/80" />
              <div className="h-2 w-1/2 rounded bg-gray-200/80" />
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={next}
        className="absolute right-0 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gray-200/80 text-gray-600 transition-colors hover:bg-gray-300"
        aria-label="Next screenshot"
      >
        <ChevronRight size={16} />
      </button>

      <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 gap-1.5">
        {appScreenshots.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 w-2 rounded-full transition-colors ${
              i === current ? "bg-[var(--brand)]" : "bg-gray-300"
            }`}
            aria-label={`Screenshot ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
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
  const [eventModal, setEventModal] = useState<EventItem | null>(null);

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

  const todayFormatted = now.toLocaleDateString("en-US", { day: "2-digit", month: "short" });

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
      {eventModal && <EventModal event={eventModal} onClose={() => setEventModal(null)} />}

      {/* ═══ TOP UTILITY BAR ═══ */}
      <div className="border-b border-black/10 bg-[var(--brand)]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs text-white sm:px-5">
          <div className="hidden items-center gap-3 sm:flex">
            <a href="https://www.youtube.com/@icqcmasjid" target="_blank" rel="noopener noreferrer" className="hover:text-white/80">
              <Youtube size={14} />
            </a>
            <a href="https://www.facebook.com/icqcmasjid" target="_blank" rel="noopener noreferrer" className="hover:text-white/80">
              <Facebook size={14} />
            </a>
            <a href="mailto:it@icqcmasjid.org" className="hover:text-white/80">
              <Mail size={14} />
            </a>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <a
              href="https://my.icqcmasjid.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-white/70 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white hover:text-[var(--brand)]"
            >
              Member
            </a>
            <a
              href="https://services.madinaapps.com/donation/clients/ICQC"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-white px-2.5 py-1 text-[11px] font-semibold text-[var(--brand)] transition-colors hover:bg-white/90"
            >
              Donate
            </a>
          </div>
        </div>
      </div>

      {/* ═══ HEADER ═══ */}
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

          {/* Mobile header */}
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
                onClick={() => setMobileOpen(true)}
                className="p-1 text-gray-600 hover:text-gray-900"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ═══ HERO IMAGE CAROUSEL ═══ */}
      <HeroCarousel slides={heroSlides} />

      {/* ═══ MAIN CONTENT ═══ */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-5 sm:py-10 lg:py-12">

        {/* ── Prayer Timings Card ── */}
        <section id="prayer" className="mb-10">
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-[var(--foreground)]">Prayer Timings</h2>
                <p className="mt-1 text-xs text-gray-500" suppressHydrationWarning>
                  {todayFormatted} (17 Shawwal)
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-gray-500">Next Iqamah In</p>
                <p className="mt-0.5 text-lg font-bold tabular-nums text-[var(--brand)]" suppressHydrationWarning>
                  {countdownText}
                </p>
              </div>
            </div>

            <div className="border-b border-gray-100 px-6 py-2">
              <p className="text-center text-xs text-gray-400" suppressHydrationWarning>
                {todayFormatted} (17 Shawwal) &middot; 17 Shawwal 1447
              </p>
            </div>

            <div className="divide-y divide-gray-50">
              {prayerTimes.map((p) => (
                <div
                  key={p.name}
                  className="flex items-center justify-between px-6 py-3 transition-colors hover:bg-gray-50/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[color:var(--brand)]/10 text-[var(--brand)]">
                      <PrayerIcon name={p.name} />
                    </div>
                    <span className="text-sm font-semibold text-[var(--foreground)]">{p.name}</span>
                  </div>
                  <span className="text-sm tabular-nums text-gray-600">
                    {p.adhan}
                    {p.iqamah && (
                      <>
                        <span className="mx-1.5 text-gray-300">|</span>
                        <span className="font-semibold text-[var(--brand)]">{p.iqamah}</span>
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>

            {/* Jumuah */}
            <div className="border-t border-gray-100 bg-amber-50/70 px-6 py-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                Jumuʿah
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-[var(--foreground)]">Jumuʿah 1 - 01:45</p>
                  <p className="text-gray-500">Iqāmah @ 2:05 PM</p>
                </div>
                <div>
                  <p className="font-semibold text-[var(--foreground)]">Jumuʿah 2 - 02:45</p>
                  <p className="text-gray-500">Iqāmah @ 3:05 PM</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 px-6 py-3">
              <a
                href="https://icqcmasjid.org/yearpt"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm font-medium text-[var(--brand)] transition-colors hover:text-[var(--brand-dark)]"
              >
                Full Year Prayer Times
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </section>

        {/* ── Upcoming Events ── */}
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
                    onClick={() => setEventModal(e)}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
                  >
                    More Info
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Announcements ── */}
        <section className="mb-10">
          <h2 className="mb-5 text-xl font-bold text-[var(--foreground)]">Announcements</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {announcements.map((a) => (
              <div
                key={a.title}
                className="rounded-2xl bg-[var(--surface)] p-5 shadow-sm ring-1 ring-black/5"
              >
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-base font-bold text-[var(--brand)]">{a.title}</h3>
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
          <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
            <div className="bg-gradient-to-r from-[var(--brand)] to-[var(--brand-dark)] px-8 py-12 text-center">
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
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-bold text-[var(--brand)] transition-colors hover:bg-gray-50"
              >
                Donate Now
                <Heart size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* ── Download App ── */}
        <section className="mb-10">
          <div className="grid items-center gap-6 rounded-2xl bg-[var(--surface)] p-6 shadow-sm ring-1 ring-black/5 sm:p-8 lg:grid-cols-2">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Smartphone size={20} className="text-[var(--brand)]" />
                <h2 className="text-xl font-bold text-[var(--foreground)]">Download Our App</h2>
              </div>
              <p className="text-sm leading-relaxed text-gray-500">
                View prayer timings, stay updated on current ICQC events &amp; programs,
                view live and recorded events, see the latest announcements, and more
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
            <div className="flex justify-center pb-6">
              <AppScreenshotCarousel />
            </div>
          </div>
        </section>

        {/* ── Quranic Verse ── */}
        <section className="mb-10">
          <div className="rounded-2xl bg-[var(--surface)] px-6 py-10 text-center shadow-sm ring-1 ring-black/5 sm:px-10 sm:py-14">
            <h2 className="mb-6 text-xl font-bold text-[var(--foreground)]">Quranic Verse</h2>
            <blockquote className="mx-auto max-w-2xl">
              <p className="font-serif text-2xl leading-relaxed text-[var(--brand)] md:text-3xl" dir="rtl" lang="ar">
                إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا
              </p>
              <p className="mt-4 text-sm italic text-gray-500">
                &ldquo;Indeed, Allah and His angels send blessings upon the Prophet. O you who believe, ask Allah to bless him and grant him peace.&rdquo;
              </p>
              <p className="mt-2 text-xs font-semibold text-gray-400">
                — Surah Al-Ahzab (33:56)
              </p>
            </blockquote>
          </div>
        </section>
      </div>

      {/* ═══ FOOTER ═══ */}
      <footer className="border-t border-gray-200 bg-[#1f2937] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-3">
          <div>
            <a href="https://icqcmasjid.org/" target="_blank" rel="noopener noreferrer">
              <Image
                src="https://icqcmasjid.org/wp-content/uploads/2021/11/ICQC_Logo_White.png"
                alt="ICQC White Logo"
                width={320}
                height={120}
                className="h-14 w-auto"
              />
            </a>
            <p className="mt-3 text-sm leading-relaxed text-gray-300">
              ICQC is a 501(c)(3) nonprofit organization which has been serving the Frisco,
              Plano, Allen, and McKinney Communities since 2018.
            </p>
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
                    className="text-sm text-gray-300 transition-colors hover:text-amber-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                Subscribe
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full rounded-md border border-gray-600 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-amber-400 focus:outline-none"
                />
                <button className="shrink-0 rounded-md bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]">
                  Go
                </button>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
              Information
            </p>
            <p className="flex items-start gap-2 text-sm text-gray-300">
              <MapPin size={14} className="mt-0.5 shrink-0 text-amber-300" />
              14800 Lebanon Rd<br />Frisco TX 75035
            </p>
            <p className="mt-3 text-xs text-gray-400">TAX ID: 82-4636988</p>
            <div className="mt-5 flex gap-3">
              <a href="https://www.youtube.com/@icqcmasjid" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition-colors hover:text-amber-300">
                <Youtube size={18} />
              </a>
              <a href="https://www.facebook.com/icqcmasjid" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition-colors hover:text-amber-300">
                <Facebook size={18} />
              </a>
              <a href="https://icqcmasjid.org/live/" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition-colors hover:text-amber-300">
                <Play size={18} />
              </a>
              <a href="mailto:it@icqcmasjid.org" className="text-gray-400 transition-colors hover:text-amber-300">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-5 py-4">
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
