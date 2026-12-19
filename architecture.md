# Architecture and Design — The Practicum Log

## Product architecture

- **Format:** One-page, responsive static website served from `public/` with plain HTML, CSS, and JavaScript; no framework, backend, database, account, or external runtime dependencies.
- **Runtime:** Python's built-in HTTP server on port 3000 for Preview. The same `public/` folder is the static publishing output.
- **Routes:** `/` is the only page; `public/manus-routes.json` is the canonical route manifest.
- **Photo editing:** Native file inputs allow the owner to replace the cover and profile portrait and add/edit personal snapshots. Images are resized and compressed in the browser and stored in this browser's `localStorage`; no files are uploaded to a server. Provide reset controls and clear copy explaining the device/browser-local persistence limitation.
- **Content integrity:** Use only résumé facts and practicum details Jefferson supplied. Keep the placement organization/role as unconfirmed. Distinguish the expected January 4, 2027 start from completed events. Avoid public phone, personal email, birth date, civil status, and character references unless later requested.

## Design direction

- **Design movement:** Contemporary editorial field journal, taking cues from well-composed independent print magazines and tactile notebook ephemera.
- **Core principles:** (1) Reflective rather than corporate; (2) generous whitespace with a clear reading path; (3) small, useful interactions; (4) honest, dated storytelling.
- **Color philosophy:** Warm paper and ink create the feeling of an open journal; deep forest green signals readiness and calm; one citrus-chartreuse accent makes dates and next steps memorable without making the page loud.
- **Palette:** Paper `#F5F3EA`, ink `#1E2924`, forest `#25473B`, citrus `#D8EE72`, soft clay `#D7C2A8`, pale sage `#E4EAE0`.
- **Layout paradigm:** An asymmetric, magazine-like landing page: narrow utility rail, oversized left-aligned cover story, offset photography on the right; subsequent sections alternate between wide timeline entries and compact profile/project details rather than a repeated centered card grid.
- **Signature elements:** A hand-drawn-style route/arrow motif linking timeline dates; numbered journal entries; small citrus marker dots and an expressive running date/status label.
- **Interaction philosophy:** Calm, purposeful actions: anchor navigation, a visible placement-status badge, and per-slot photo upload/reset controls. Uploaded imagery stays in local browser storage; edits never imply public upload.
- **Animation:** Only subtle entry fade/slide on first view and gentle hover/focus transitions; honor `prefers-reduced-motion`; no scroll hijacking or looping motion.
- **Typography system:** Use resilient system sans (`Arial`/system UI) for utility and body copy, with Georgia as the editorial serif for the oversized journal headline and reflective quotations. Use tight tracking sparingly for uppercase labels; large type remains responsive with `clamp()`.
- **Brand essence:** A real-time field journal following one IT student's path from OJT enrollment to placement; **grounded, curious, intentional**.
- **Brand voice:** First-person, thoughtful, direct, and specific. Headlines/microcopy examples: “The next chapter starts with a checklist.” “Placement details will go here when the office confirms them.”
- **Wordmark & logo:** Custom “JL / field notes” lockup; monogram JL inside a tilted, fine-line journal-tab square, with a small citrus dot marking the page.
- **Signature brand color:** Citrus `#D8EE72` as a small, recognizable route-marker highlight.

## Responsive and accessibility rules

- Stack the hero and all editorial columns on narrow screens; retain clear hierarchy and comfortable touch targets.
- Use semantic landmarks, one `h1`, ordered heading levels, alt text for default images, and visible keyboard focus.
- Photo file controls must be keyboard reachable, labeled, and support JPG, PNG, and WebP. Localized validation/error messages must be perceivable.
- Ensure text contrast and reduced-motion support; never rely on color alone for status.
