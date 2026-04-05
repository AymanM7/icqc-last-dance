import type { NavItem } from "@/types";

export const siteNav: NavItem[] = [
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
