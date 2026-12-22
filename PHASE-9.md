# Phase 9 — complete the profile pages and prepare for launch

Extract into your existing Phase 8 project root, merging src/public and replacing matching files. No new npm packages or routing changes. The three remaining placeholders (Skills, Résumé and Contact) become real pages. Welcome uses the same portrait as About Me.

## Build and run
    npm.cmd run build
    npm.cmd run dev

## Public content to fill in before deployment
- src/data/contact.ts: public professional email, LinkedIn and GitHub profile URLs. Leave fields blank if you do not want to publish them. Invalid/empty entries are not clickable.
- src/data/about.ts: intro, name, approved portrait, education, actual Year 1–3 memories, interests and current learning. Update the portrait once; About and desktop both use it.
- src/data/about.ts: set resumeFile to '/documents/akshayaa-resume.pdf' after adding a reviewed PDF to public/documents. A browser-based print/save-PDF version is available immediately from /resume and uses your existing education, experiences, project descriptions and skills.
- src/data/projects.ts: actual technologies, individual contributions, challenges, outcomes, screenshots and demo/repository links. Remove unavailable/irrelevant records if needed. Only add public-safe, verified details. The possible DanceSync project remains excluded until you decide.
- src/data/experience.ts: confirmed dates, leadership responsibilities, approved employer information, verified outcomes and certificates. Never disclose protected customer/company information.
- src/data/life.ts: approved photographs and real captions, dates and reflections; place media in public/images/life. Obtain permission before posting identifiable people.
- Review all draft wording and any references to unfinished pages. No invented experience or results.

## Privacy and content checklist
Do not commit secret keys, .env files, confidential internship source code, internal screenshots, data, customer information, private contact details, NRIC, home address, or other people's identifiable photographs without permission. Publicly hosted assets are accessible even if your GitHub repository is private. Use a reviewed résumé PDF specifically for public distribution. Strip private metadata from photos. If private information was previously committed, simply deleting it does not remove it from history.

## Functional test checklist
- Desktop: all shortcuts, drag, resize, minimize/maximize/close, Start, taskbar, clock, cat, notes, wallpapers, music.
- About: every link, mobile notebook and shared portrait.
- Projects: all filters, case study routes, Back, unknown ID, approved links.
- Experience: section links and related case studies.
- Life: all ten chapters, previous/next, viewer and Escape.
- Skills: related project links.
- Résumé: press print and inspect preview; test PDF download only after supplying reviewed PDF.
- Contact: configure and test intended public links. Email opens a mail client (no backend, no fake send form).
- Test 320px mobile, tablet, desktop, keyboard Tab navigation, visible focus, reduced-motion preferences and no console errors.
- Run npm.cmd run build and, if present in package.json, npm.cmd run lint. Run npm.cmd run preview to test the production build locally.
- Test /about and /projects/akshayaa-exe directly and refresh them.
- Verify all files you plan to publish, then commit.
- Phase 10 is deployment, not yet performed.

## Git
    git status
    git add .
    git commit -m "Phase 9: Finish profile pages and launch checklist"
    git push
