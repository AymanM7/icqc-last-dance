import type { NavItem } from "@/types";

export const siteNav: NavItem[] = [
  { label: "Home", href: "/", active: true },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About ICQC", href: "/about" },
      { label: "Constitution", href: "/about#constitution" },
      { label: "Our Imam", href: "/about#imam" },
      { label: "Current Board", href: "/about#board" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  {
    label: "Forms",
    href: "/forms",
    children: [
      { label: "Membership", href: "/forms/membership" },
      { label: "School Excuse Form", href: "/forms#excuse" },
    ],
  },
  {
    label: "Education",
    href: "/education",
    children: [
      { label: "Nazirah Program", href: "/education#nazirah" },
      { label: "Sunday School", href: "/education#sunday-school" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Community Assistance", href: "/services#assistance" },
    ],
  },
  { label: "Youth", href: "/youth" },
  {
    label: "Duas",
    href: "/duas",
    children: [
      { label: "40 Durood", href: "/duas#40-durood" },
    ],
  },
];

export const heroSlides = [
  "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=1600&q=80",
  "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1600&q=80",
  "https://images.unsplash.com/photo-1545167496-5a44c1d4083a?w=1600&q=80",
];

export const appScreenshots = [
  { label: "Prayer Times", color: "from-amber-100 to-amber-50" },
  { label: "Events", color: "from-emerald-100 to-emerald-50" },
  { label: "Live Stream", color: "from-sky-100 to-sky-50" },
];
