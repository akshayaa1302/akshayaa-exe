# Phase 6 — experience, leadership and recognition

Overlay this archive in the existing Phase 5 project. Merge src and replace Experience.tsx. No new packages, no routing changes, and no edits to other pages.

Run in PowerShell:
    npm.cmd run build
    npm.cmd run dev

Open /experience or the Experience shortcut.

## Edit your content
All content is in src/data/experience.ts (type definitions in src/types/experience.ts).
- Add actual dates to period, such as a reviewed month/year range.
- Add specific contributions and verified outcomes separately; do not publish internal company information or unsupported metrics.
- Set projectIds to IDs already in src/data/projects.ts; related links are generated automatically and skip any deleted project.
- Add verified awards and certificates to recognitions (unique id, title, optional issuer/date/description/public URL).
- Confirm the exact organisation name and wording before publishing. The internship employer and dates have deliberately been withheld while pending review.
- DanceSport President and Secretary are grouped together because term dates and order have not been provided.

Entries are grouped by professional experience, leadership and other involvement. Add dates and arrange in the intended chronological order after confirming them.

## Test
- Section navigation jumps to each heading.
- Internship project links open the three existing case studies.
- Resume and Life links work.
- Timeline is readable on phone and desktop.
- Build succeeds.

## Git
    git add .
    git commit -m "Phase 6: Build experience and leadership timeline"
    git push
