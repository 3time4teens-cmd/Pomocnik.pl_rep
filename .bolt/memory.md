# Project memory

## Product intent & audience

- **Pomocnik.pl** — Polish community task-matching web app connecting seniors (and their family caregivers) with verified young helpers (high school/university students) in their Warsaw neighborhood.
- Two-sided marketplace: "Senior / Opiekun rodzinny" posts tasks; "Młody Pomocnik" browses and offers help.
- Currently a front-end demo with in-memory state (resets on refresh); Supabase persistence suggested as possible next step.
- Entire UI, copy, and sample data must be in natural, warm, polite Polish — enforced as a critical rule.

## Brand personality & voice

- Warm, trustworthy, neighborly, respectful toward seniors.
- Polish copy uses polite forms ("Pani Krystyna", "Pan Marek"); heartwarming, human sample data.
- CTAs are friendly and action-oriented: "Dodaj ogłoszenie", "Chcę pomóc", "Akceptuj pomocnika".

## Visual design & UX direction

- Hero section at top features a warm photo of a happy senior couple, with welcome headline/description beneath; responsive sizing (larger on desktop, compact on mobile so CTAs stay reachable).
- OLX-inspired browse feed: search + filters bar (keyword, category, district, task type), scannable card grid with badges and status pills.
- Palette: soft cream/white background, deep navy/slate text, emerald green for "Wolontariat" badges, amber/orange for "Wynagrodzenie" badges.
- Senior-friendly accessibility: base font ≥16px (~17px+), large clear buttons, generous spacing, high contrast.
- Components: navbar with logo, role switcher, "Moje zadania" tab, prominent CTA; task detail modal/drawer; post-task modal with step-like large-field form; toast confirmations.
- Status flow: Otwarte → W trakcie (contact details revealed on accept) → Zakończone.
- Empty states with friendly Polish copy + reset filters button.
- Quick template chips for helper offer messages.

## Decisions, constraints & rationale

- Hybrid task model: "Wolontariat (Bezpłatnie)" vs "Drobne wynagrodzenie" with amount picker (20/30/50 zł), paid in person (cash/BLIK).
- Posting modes: "Dodaj jako Senior" or "Dodaj jako Rodzina".
- Privacy by design: address and phone shown only after poster accepts a helper; detail view shows privacy notice.
- Helper profiles include verification badges, school name, bio, completed-task count (static demo data).
- Demo role switcher in navbar instead of real auth.
- Tech: Vite + React + TS, Tailwind, lucide-react only; `@/` alias; in-memory sample dataset of 8 tasks across 6 Warsaw districts and 2–3 helper profiles.
- Categories: Wyprowadzanie psa, Zakupy, Sprawy urzędowe i paczki, Pomoc z telefonem/komputerem, Towarzystwo i spacer, Drobne prace domowe.

## Open questions & assumptions

- Persistence backend not yet integrated — data lost on refresh; awaiting user decision.
- No real verification system for helpers; badges are demo data.
- No real payment handling; reward amounts informational only.
- No review/rating system yet for completed tasks.
- Single city (Warsaw) assumed; expansion unresolved.
- Hero uses an external/stock photo of happy seniors — source/licensing and whether to use local imagery long-term unconfirmed.