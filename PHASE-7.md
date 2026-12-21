# akshayaa.exe — Phase 7: My Life scrapbook

Extract the archive contents into the existing Phase 6 project root. Merge src/public and replace Life.tsx. No new dependencies, no other routes or pages are changed.

Run:
    npm.cmd run build
    npm.cmd run dev

Open /life or My Life on the desktop.

## What's inside
- Ten clickable album chapters.
- Responsive two-page journal, with Polaroids, paper tape, torn-paper notes, postage and pressed-flower-inspired CSS decoration.
- Previous/Next navigates spreads and chapters. Each spread displays up to three photos.
- Clicking a photo opens a modal viewer with Previous/Next photo, keyboard arrows, Escape and close.
- Deep links such as /life?album=year-2 or /life?album=year-2&spread=2.
- Placeholder photo slots until you supply your own approved photos.

## Add your real photos
Put photos in public/images/life and update src/data/life.ts. Replace a slot with a photo entry, for example:
    {
      id: 'group',
      src: '/images/life/dancesport-group.webp',
      alt: 'Descriptive alt text for this photograph',
      caption: 'Your real caption',
      date: 'Optional actual date',
      note: 'Optional true reflection',
    }

Add or remove albums and photos in the same data file; keep album IDs unique and photo IDs unique within each album. Add reflection to any album. Spreads grow automatically as photos are added. Chapter wording is draft; replace it with your own memories. Ensure you have permission to publish identifiable people and remove private details from images before committing.

## Test
- 10 chapter buttons work on desktop and mobile.
- Previous/Next changes chapters.
- Click a placeholder to see the photo viewer; use arrow keys and Escape.
- Add a fourth photo slot to any album to test extra spreads.
- No photos or unsupported facts are fabricated.
- Return to Desktop works and all previous pages are unaffected.
- Build succeeds.

## Backup
    git add .
    git commit -m "Phase 7: Build interactive life scrapbook"
    git push
