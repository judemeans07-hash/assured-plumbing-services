# Project memory

## Product intent & audience

- Single-page marketing site for an NYC plumbing service, built from exported React/TSX files; goal is a working Vite preview and compliant, non-exaggerated marketing copy.
- Audience: NYC homeowners needing fast plumbing help, primarily on mobile.

## Brand personality & voice

- Trustworthy, direct, locally focused; claims must stay verifiable and modest (no 24/7 promises, warranties, license numbers, or dollar guarantees).

## Visual design & UX direction

- React + TypeScript + Tailwind CSS via Vite; homepage lives in `src/home/page.tsx` with `src/home/components/` (files needed `.tsx` extensions to resolve).
- Hero with stats/trust metrics, top bar, "Our Commitment" section with cards; sticky left column in Commitment is desktop-only (removed on mobile to prevent heading overlap).
- Mobile-first responsive; pre-existing extra closing `</div>` in Hero was fixed.

## Decisions, constraints & rationale

- Stripped unverified claims: "24 Hours", "45 Mins", citywide/borough dispatch, service guarantee language — replaced with "Same-Day Service", "Fast Local Response", "Serving New York City & Surrounding Neighborhoods", "Quality Workmanship".
- Hero metrics: "5-Star Rated / Verified Google Reviews" (user to verify against actual Google listing).
- Contact CTAs: Call buttons → `tel:+19297174784`; "Email Dispatch" replaced by "Text (929) 717-4784" → `sms:+19297174784`. Number is a real business contact, kept in code.
- HTML `<title>`: "Fast, Reliable Plumbing | NYC Plumber Co".

## Open questions & assumptions

- Accuracy of "5-Star Rated / Verified Google Reviews" depends on the client's actual Google profile — needs confirmation.
- "Licensed & Insured" phrasing assumed acceptable; actual license details intentionally omitted from copy.