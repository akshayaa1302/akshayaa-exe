# akshayaa.exe — Phase 2
This archive is an overlay, not a new standalone npm project. Extract its CONTENTS into the existing akshayaa-exe folder, at the same level as package.json, and allow replacement of matching files. Keep .git, package.json, package-lock.json, tsconfig files and node_modules. The old src/App.css can be left alone or removed; it is not imported.

## Verify (Windows PowerShell)
Stop the dev server first (Ctrl+C). In the project root:
    npm.cmd run build
    npm.cmd run dev

If dependencies are missing:
    npm.cmd install react-router-dom react-rnd motion lucide-react tailwindcss @tailwindcss/vite

Check the homepage, all seven links, return to desktop, mobile menu, and an unknown path. Fonts require access to Google Fonts; fallbacks are provided.

## Understand the code
- vite.config.ts connects Vite to React and Tailwind.
- src/index.css defines the six colours and four fonts as reusable design tokens.
- src/data/navigation.ts is the shared navigation array.
- src/App.tsx matches URLs to pages, and PageLayout renders shared navigation and footer around their content using Outlet.
- src/components/PagePlaceholder.tsx provides one reusable unfinished-page component.
- src/pages/Desktop.tsx is a temporary launcher. The retro window system comes in Phase 3.
- vercel.json prepares direct navigation and refreshes for the eventual deployment.

## Backup
    git status
    git add .
    git commit -m "Phase 2: Establish design system and page routing"
    git push

The final portfolio content, personal photos and project details are not included yet.
