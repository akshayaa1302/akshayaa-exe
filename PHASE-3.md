# akshayaa.exe — Phase 3: Retro desktop

## Install
This is an overlay for the existing Phase 2 project. Stop Vite, copy the archive contents into the root (where package.json is), merge src and replace Desktop.tsx. Keep .git, package.json, package-lock.json and the Phase 2 pages.

In PowerShell:
    npm.cmd run build
    npm.cmd run dev

No new dependencies are necessary if Phase 1 included react-rnd, react-router-dom and lucide-react.

## What changed
- src/pages/Desktop.tsx — desktop composition and mobile launcher.
- src/hooks/useDesktopWindows.ts — window state, focus/order, geometry, minimise, maximise, restore and close.
- src/types/desktop.ts — window interfaces.
- src/components/desktop/RetroWindow.tsx — controlled react-rnd v.s. the window title bar/content.
- src/components/desktop/PixelIcon.tsx — original pixel icons.
- src/components/desktop/WindowContent.tsx — welcome window and preview content; reuses Phase 2 navigation data.
- src/components/desktop/Taskbar.tsx — Start menu, open-window buttons and browser local time.
- src/styles/desktop.css — wallpaper, paper note and responsive retro styles.

## Try these tests
1. The welcome window appears with portrait placeholder.
2. Drag the title bar; resize using any edge or corner.
3. Open Projects, About, or any other shortcut. Click windows to bring them forward.
4. Minimise, restore from taskbar, maximise, restore normal size, then close.
5. Click Start, open a window, and dismiss the menu using Escape or an outside click.
6. Open full pages, and return to desktop.
7. Resize browser or use mobile device emulation: mobile launcher appears under 900 px wide or 580 px high. Its links go directly to full pages.
8. Keyboard: Tab to a window title, arrows move it; Shift+arrows resize it. Tab to the window controls and activate with Enter.
9. Clock updates based on local system time.

Phase 8 will implement editable persistent notes, wallpaper selection, pixel cat and optional permitted music. Phase 3 uses a static decorative paper note and portrait placeholder, not personal photos.

## Save the milestone
    git add .
    git commit -m "Phase 3: Build interactive retro desktop"
    git push
