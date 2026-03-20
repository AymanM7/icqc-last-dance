# ICQC Last Dance (Website Redesign Prototype)

Modern Next.js redesign prototype of the ICQC website with a cleaner layout, improved spacing, and an interface modeled after the current ICQC visual style.

## Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS v4
- `lucide-react` icons
- `three` (installed for animated/background experiments)

## What This Project Currently Includes

- Two-tier header/navigation inspired by the live ICQC website
  - Gold utility strip (social/action links)
  - White primary navigation row with dropdown support
- Hero area styled like the current Tarawih section
- Prayer timings card with Adhan/Iqamah rows and Jumu'ah block
- Events section
- Announcements section
- Donation CTA block
- App download section
- Footer with organization/contact links

Main implementation files:

- `app/page.tsx`
- `components/ui/icqc-landing.tsx`
- `app/globals.css`

## Getting Started

From `icqc-web`:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` - start local dev server
- `npm run lint` - run ESLint
- `npm run build` - production build
- `npm run start` - run built app

## Notes

- The repo is connected to GitHub at:
  - [https://github.com/AymanM7/icqc-last-dance](https://github.com/AymanM7/icqc-last-dance)
- Design is still being tuned to match the ICQC screenshot more closely (especially exact spacing/positioning fidelity in the top header/nav).
