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

- OLX-inspired browse feed: search + filters bar (keyword, category, district, task type), scannable card grid with badges and status pills.
- Palette: soft cream/white background, deep navy/slate text, emerald green for "Wolontariat" badges, amber/orange for "Wynagrodzenie" badges.
- Senior-friendly accessibility: base font ≥16px (implemented ~17px+), large clear buttons, generous spacing, high contrast.
- Components: top navbar with logo, role switcher, "Moje zadania" tab, prominent CTA; task detail modal/drawer; post-task modal with step-like large-field form; toast confirmations after actions.
- Status flow: Otwarte → W trakcie (after accepting helper, contact details revealed) → Zakończone.
- Empty states with friendly Polish copy ("Brak ogłoszeń spełniających kryteria") + reset filters button.
- Quick template chips for helper offer messages (e.g., "Mieszkam w okolicy i chętnie pomogę!").

## Decisions, constraints & rationale

- Hybrid task model: "Wolontariat (Bezpłatnie)" vs "Drobne wynagrodzenie" with amount picker (20/30/50 zł), paid in person after completion (cash/BLIK).
- Posting modes: "Dodaj jako Senior" or "Dodaj jako Rodzina" (posting on behalf of a parent/grandparent).
- Privacy by design: exact address and phone shown only after the poster accepts a helper; detail view shows a privacy notice.
- Helper profiles include verification badges ("Zweryfikowana legitymacja studencka", "Zweryfikowany telefon"), school name, bio, completed-task count.
- Demo role switcher in navbar instead of real auth, for easy perspective testing.
- Tech: Vite + React + TS, Tailwind, lucide-react only; `@/` path alias; in-memory sample dataset of 8 tasks across 6 Warsaw districts (Mokotów, Ursynów, Śródmieście, Wola, Żoliborz, Praga-Południe) and 2–3 helper profiles.
- Categories: Wyprowadzanie psa, Zakupy, Sprawy urzędowe i paczki, Pomoc z telefonem/komputerem, Towarzystwo i spacer, Drobne prace domowe.

## Open questions & assumptions

- Persistence: Supabase (or another backend) not yet integrated — data is lost on refresh; awaiting user decision.
- No real verification system for helpers — badges are static demo data.
- No real payment handling; reward amounts are informational only.
- Accepting a helper marks the task "W trakcie" and reveals contact info; completion flow ("Zakończone") exists but no review/rating system yet.
- Single city (Warsaw) assumed; expansion to other cities unresolved.