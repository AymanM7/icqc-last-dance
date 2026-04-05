"use client";

import React from "react";
import {
  Clock,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  CloudSun,
  Star,
} from "lucide-react";

export function PrayerIcon({ name }: { name: string }) {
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

export function buildLocalTimeTarget(time: string, addDays: number) {
  const [hoursRaw, minutesRaw] = time.split(":");
  const hours = Number(hoursRaw);
  const minutes = Number(minutesRaw);
  const target = new Date();
  target.setDate(target.getDate() + addDays);
  target.setHours(hours, minutes, 0, 0);
  return target;
}

export function formatDuration(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;
}
