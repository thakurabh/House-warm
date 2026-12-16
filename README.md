# Christmas on Topiary Lane

React 19, Vite 7 and JavaScript. This package includes the editable source and a production build.

## Local setup

Install Node.js 22.12+ or Node.js 24 LTS. Extract the whole archive and open the folder containing package.json in VS Code. In the terminal run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use the server for preview because ES modules need HTTP. To rebuild and check the production version run

```sh
npm run build
npm run preview
```

Vite copies public files into dist. The included dist folder is ready for static hosting. Use a private host with HTTPS if you want guests to have restricted access. The ZIP contains photos, an address and music. Check usage rights before public distribution.

## Editing

- src/main.jsx sets section order. Hero.jsx and Snow.jsx handle the opening scene and the animated envelope.
- src/event.js is the single source of truth for date, time, address and description. Hero, Invitation and Location read from it, and the build generates party.ics, the page title and the share/meta tags from it. Edit only that file.
- Add to calendar opens a prefilled Google Calendar event on Android; Apple devices receive the .ics file to add to Apple Calendar. Confirm Save in the calendar app.
- Memories.jsx holds all five photos, their captions, line breaks and particle coordinates.
- Music.jsx manages the loop, playback controls and browser-local saved position. Playback uses public/holiday.mp3. Browsers may require one click or tap before audio starts. Resume is per browser and origin.
- Wishes.jsx and Location.jsx handle ornaments, directions, address copying and tree lights. effects.js and sleigh.js provide shared effects.
- src/styles contains the stylesheets (imported in order from main.jsx, so Vite minifies and hashes them). public contains fonts, license, images, MP3 and the share image og-image.jpg. Invitation-Card.jpg is a shareable copy of the card; the original PNG is kept in source-assets (not deployed).
- For link previews, set `SITE_URL` to the deployed site origin before building so `og:image` is absolute. In PowerShell, run `$env:SITE_URL="https://your-site.vercel.app"; npm run build` (or add `SITE_URL` as a Vercel environment variable). The page is marked noindex. Run `npm run lint` to check the code. Edit the source and rebuild. Direct edits to dist are overwritten.

## Assumptions

- The supplied invitation image is the approved visual reference and is used for the portrait social preview.
- The supplied event date and `-05:00` time-zone offset are authoritative.
- The existing photo and music assets are intentional; confirm distribution rights before publishing them.
