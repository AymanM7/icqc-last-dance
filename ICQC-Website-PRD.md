# ICQC Website Product Requirements Document (PRD)

## Project
- **Organization:** ICQC Masjid
- **Current Website:** [https://icqcmasjid.org/](https://icqcmasjid.org/)
- **Document Purpose:** Capture current-state findings, proposed direction, open questions, and a draft architecture baseline for the new website build.

## Current Website: Key Observations
- Original implementation appears to be JavaScript, HTML, CSS, with additional unknown tooling.
- Existing database is present, but schema, platform, and access details are unknown.
- Medina App plugin supports prayer timing, donations, members, and event registration operations.
- Site includes a 3-part header, 9 main tabs (some with subtabs), and a single footer.
- UI issues observed:
  - Side overflow caused by components
  - Component overlap that may hide buttons/actions
  - Mixed themes and inconsistent fonts
  - Overall cluttered presentation

## Product Goals for New Website
- Rebuild website with modern stack (Next.js/React/Tailwind CSS).
- Improve visual consistency (theme, typography, spacing, responsive behavior).
- Preserve existing content and core feature set.
- Improve usability and maintainability while reducing UI clutter.
- Support future integrations (database/API) and feature expansion.

## Proposed Direction (Consultant Draft)
- **Frontend:** Next.js + React + TypeScript + Tailwind CSS
- **Deployment:** Vercel preferred; evaluate AWS/other cloud if needed
- **Design System:**
  - Consistent palette (2-3 primary colors)
  - Consistent typography (1-2 fonts)
  - Optional subtle gradients/semi-transparent sections (used sparingly)
- **Layout Standards:**
  - Single unified header component
  - Single unified footer component
  - No component overlap/hidden actions
  - Fully responsive for desktop, tablet, and mobile web
- **Feature Approach:**
  - Keep existing pages/features
  - Add tabling schedule/reservation system
  - Add database/API connections as required
  - Reuse selected 21st.dev components, customized to ICQC branding

## Functional Scope (Initial)
- Navigation and information architecture refresh
- Home and content pages migration
- Prayer timing experience (direct or integrated with Medina Apps)
- Donations and member/event workflows (integrated or linked)
- Calendar/Gallery pages (pending requirements)
- New tabling scheduling system (pending business rules)

## Known Risks and Unknowns
- Legacy stack and backend architecture are not fully known.
- Database type/ownership/access are not confirmed.
- Integration boundaries with Medina Apps are not yet defined.
- Hosting ownership and current deployment process are not known.
- Branding package (logos/graphics) availability not confirmed.

## Discovery Questions (Client/Stakeholder)
1. What specific changes are required across pages/features?
2. What should the new navbar and footer contain?
3. How should the calendar feature be used (display-only vs interactive)?
4. For tabling scheduling, what slots, durations, capacities, and constraints apply?
5. Is gallery page integration required in this phase?
6. What database(s) are currently used, and can we access them?
7. For Medina Apps, which capabilities should be embedded vs hyperlinked externally?
8. Are there any additional APIs currently in use?
9. Can we receive official logos, brand assets, and graphics package?
10. What are the exact design specs (colors, fonts, text sizing, tone)?
11. How is the current website hosted and deployed?
12. Are there additional features expected beyond the current scope?

## Client Communication Note
- If client stakeholders are non-technical, request access to their technical lead when possible.
- If no technical lead is available, continue iterative requirement gathering and frequent feedback checkpoints with stakeholders.

## Reference Inspirations / Inputs
- ICF Website
- IACC Website
- IIANT Website Skeleton
- Plano Masjid calendar patterns
- Untitled Diagram (draw.io)
- Lucidchart diagrams

## Draft Architecture Outline
### Frontend (UI)
- Next.js App Router
- Reusable layout primitives and branded component library
- Responsive design system with accessibility checks

### API / DB Integration
- Integration adapter layer for Medina Apps and internal APIs
- Data access layer for schedule/calendar/events content
- Authentication/authorization requirements to be defined

## Out of Scope (For Now)
- Native mobile app development (mobile web support is in scope)
- Any feature without confirmed requirements or approved acceptance criteria

## Next Step
- Conduct structured discovery session to answer open questions, then convert this PRD into:
  - Finalized requirements
  - Prioritized roadmap (MVP vs Phase 2)
  - Technical implementation plan with milestones
