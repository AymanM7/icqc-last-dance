"use client";

import { useEffect, useMemo, useState } from "react";
import type { EventItem, IqamahEntry } from "@/types";
import { defaultPrayers } from "@/data/prayers";
import { defaultEvents } from "@/data/events";
import { defaultAnnouncements } from "@/data/announcements";
import { heroSlides } from "@/data/navigation";
import { buildLocalTimeTarget, formatDuration } from "@/lib/prayer-utils";

import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { Footer } from "@/components/layout/Footer";

import { HeroCarousel } from "./HeroCarousel";
import { PrayerTimes } from "./PrayerTimes";
import { Events } from "./Events";
import { EventModal } from "./EventModal";
import { Announcements } from "./Announcements";
import { Donate } from "./Donate";
import { DownloadApp } from "./DownloadApp";
import { QuranicVerse } from "./QuranicVerse";

export function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [eventModal, setEventModal] = useState<EventItem | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const prayerTimes = defaultPrayers;
  const events = defaultEvents;
  const announcements = defaultAnnouncements;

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

      <TopBar />
      <Header onMobileOpen={() => setMobileOpen(true)} />
      <HeroCarousel slides={heroSlides} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-5 sm:py-10 lg:py-12">
        <PrayerTimes
          prayerTimes={prayerTimes}
          countdownText={countdownText}
          todayFormatted={todayFormatted}
        />
        <Events events={events} onMoreInfo={setEventModal} />
        <Announcements announcements={announcements} />
        <Donate />
        <DownloadApp />
        <QuranicVerse />
      </main>

      <Footer />
    </div>
  );
}
