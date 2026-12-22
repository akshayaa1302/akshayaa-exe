# Phase 8 — desktop extras

Extract the archive into the existing Phase 7 project root. Merge src/public and replace matching files. No new npm packages. This updates the desktop, window IDs, icons, taskbar, and window manager; the editorial pages and project routes remain unchanged.

## Run
    npm.cmd run build
    npm.cmd run dev

## Test
- Pet the original pixel cat: the heart and purr appear. Tail/blink idle animations respect reduced motion.
- Open Sticky Notes, add a note, type, change colour, delete a note, and refresh. Notes (up to 12) are browser-local, not uploaded, and appear again after refresh if local storage is available.
- Open Wallpaper from Start or the taskbar. Pick one of five presets; refresh to check persistence.
- Open Music Player, click Play (no autoplay), pause, adjust volume, scrub, and toggle loop. Music continues while the player window is minimized/closed, and stops when leaving the desktop. Reopen player to control it. Volume persists locally.
- Resize to phone viewport: direct links still work, and Notes, Wallpaper and Music open inline. Pixel cat works.
- Existing window drag, resize, minimize, maximize and close still work.
- Verify build and console.

## How it works
- src/hooks/useStoredState.ts loads and saves validated browser-local data.
- src/data/desktopSettings.ts defines the preset wallpapers and note colours.
- src/hooks/useDesktopMusic.ts controls one HTML audio element, so playback stays alive while a window is minimized or closed.
- src/components/desktop/PixelCat.tsx is original animated pixel artwork.
- src/styles/desktop-extras.css contains wallpaper styles and the three extra apps.
- The bundled original instrumental, Little paper moons, was synthesized for this project. No copyrighted recording or external sample is included. The optional Python source is in tools/generate-ambient.py, and the MP3 is in public/audio. You can substitute other audio you own or have permission to publish and update the file path/title accordingly.
- Notes and wallpapers are local browser preferences; they are not cloud-synced or stored in the repository.

## Git
    git add .
    git commit -m "Phase 8: Add desktop companion and personalisation"
    git push
