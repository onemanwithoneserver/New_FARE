# New FARE

A React and TypeScript starter using Vite, Tailwind CSS, Material UI (including
Material Icons), and Motion.

## Getting started

```sh
npm install
npm run dev
```

## Deploying

`npm run deploy` builds the site and pushes `dist` to the `gh-pages` branch,
served at https://onemanwithoneserver.github.io/New_FARE/.
GitHub Pages uses `public/404.html` to redirect direct visits and refreshes of
client-side routes back to the app. Keep its `/New_FARE/` base path in sync
with `vite.config.ts` if the deployment location changes.

## Home page

`src/home` holds the Home page, one folder per section (`01_header` to
`14_quiz_bar`). Each folder has `data.tsx` (text and links), `desktop.tsx`,
`tablet.tsx`, `mobile.tsx` and `index.tsx` (state and variant selection). The
variant follows the page container width: mobile up to 760px, tablet up to
1060px, desktop above that. The toolbar's Desktop, Tablet and Mobile buttons
preview each layout, scaling the frame down when the window is too narrow. Page styles are in `src/home/home.css`; Tailwind
utilities are reset inside the page.

## Tooling

`src/App.tsx` is the app shell. Tailwind is configured through the Vite
plugin and imported in `src/index.css`. Material UI components and icons can be
imported from `@mui/material` and `@mui/icons-material`; animation components
are available from `motion/react`.

Run `npm run build` for a type-checked production build and `npm run lint` to
check the source.
