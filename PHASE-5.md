# Phase 5 — project archive & case studies

Extract this overlay into the existing akshayaa-exe root. Merge folders and replace matching files. App.tsx adds the new /projects/:projectId route; no other routes are removed. No extra dependencies, and no changes to the Phase 3 desktop or Phase 4 About page.

## Run
    npm.cmd run build
    npm.cmd run dev

Visit /projects.

## How to update
All 12 draft records live in src/data/projects.ts. Edit, remove, or append an object there. Use a unique lowercase hyphenated id. Available categories: Internship, Academic, Hackathons, Personal.

The gallery filters by category and remembers it in the URL. ProjectCard uses each ID to link to ProjectDetail. The case study looks up the same data record; if an ID is missing, it displays a helpful not-found page. Actual details appear when provided; missing sections are grouped into "Still to document".

Use src/types/project.ts to see supported properties. Example to add to a project after verifying permissions:

    technologies: ['React', 'TypeScript'],
    thumbnail: { src: '/images/projects/my-project.webp', alt: 'Description of the actual project' },
    screenshots: [{ src: '/images/projects/my-project-detail.webp', alt: 'Description', caption: 'Screen showing ...' }],
    links: [{ label: 'GitHub repository', url: 'https://github.com/your-name/your-reviewed-project' }],
    details: {
      overview: '...',
      problem: '...',
      solution: '...',
      contribution: '...',
      process: '...',
      challenges: '...',
      results: '...',
      lessons: '...',
    },

These are example properties only. Do not use fictional screenshots, placeholder URLs, unsupported technologies, results or achievements. Add approved public images in public/images/projects. In particular, no internship proprietary code, internal screenshots, internal URLs, real customer data or credentials should be added, even if the repo is private. If consent is not available, keep the generic description. Portfolio text is draft. The possible DanceSync idea and potential additional internship project are not included as completed projects.

## Test
- All 12 records display; filters show Internship 3, Academic 6, Hackathons 2, Personal 1.
- Every card opens its own page. Back returns to the selected category.
- Direct /projects/akshayaa-exe navigation works, unknown IDs show project not found.
- Responsive layout: 3 columns desktop, 2 tablet, 1 mobile.
- The existing pages and retro desktop remain available.
- Build succeeds.

## Back up
    git add .
    git commit -m "Phase 5: Build project archive and case studies"
    git push
