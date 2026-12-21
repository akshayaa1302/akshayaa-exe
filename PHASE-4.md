# akshayaa.exe — Phase 4: Editorial scrapbook About Me

This overlay goes into the root of your existing akshayaa-exe project. Merge src/public and replace matching files. Keep the Phase 2/3 files, package.json, package-lock.json, and .git.

The page takes inspiration from physical notebooks, paper collages and oversized editorial typography without recreating either reference. Its two-page book is implemented in responsive CSS, not a screenshot. On phones the pages stack vertically. Photos remain clearly marked placeholders.

## Run
    npm.cmd run build
    npm.cmd run dev

Visit /about (or open the About Me shortcut and select Open full page).

## What to edit
- src/data/about.ts: all personal text, photos, skill notes and education. Review the suggested personal wording before publishing.
- src/components/about/ScrapPhoto.tsx: reusable taped/Polaroid photo frame.
- src/components/about/PaperBotanical.tsx: decorative CSS paper-cut leaves.
- src/styles/about.css: editorial, notebook and responsive styles.
- src/pages/About.tsx: page layout.

Put your own approved photos in public/images/about, then set the matching src in about.ts. Example: portrait: { src: '/images/about/portrait.webp', alt: 'Akshayaa', caption: 'a little piece of me' }. No identifiable third-party image should be published without permission.

The Year 1 and Year 2 descriptions are prompts, not claims. Replace them with actual memories. The skills list and aspirations should be reviewed before publication. The résumé link goes to the existing résumé page; the download button only shows once resumeFile is set to an actual reviewed public PDF.

## Test
- About page works from the desktop and navigation.
- Notebook displays as two pages on a wide screen and stacked on a phone.
- No clipped text or horizontal overflow.
- Links lead to Life, Experience, Projects, Resume, and Contact.
- Keyboard navigation and visible focus work.
- Build completes without errors.

## Backup
    git add .
    git commit -m "Phase 4: Build personal editorial scrapbook"
    git push
