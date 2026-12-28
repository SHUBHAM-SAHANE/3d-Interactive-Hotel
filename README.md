# SHUBH Hotel · React

React 19 and Vite preview for SHUBH Hotel, a fictional boutique-hotel brand based in Nashik, Maharashtra. The architectural imagery is used as visual reference.

## Run locally

Use Node.js 22.12+ or 24 and run `npm ci` followed by `npm run dev`. Use `npm run build` to generate the seven static pages in `dist/` and `npm run preview` to serve that build. Serve from the domain root over HTTP or HTTPS so that workers, fonts and media resolve correctly.

## Project structure

- `src/pages/` contains JSX for Home, About, Hotels, Aruz palace and Contact. The browser loads only the current page module. React renders the two legal pages from `src/legal/` to HTML on the server.
- `src/components/` contains the shared entrance, header, menu and footer. Page titles, transition labels and paths live in `src/routes.js`.
- `vite.config.js` renders each route to HTML. `src/main.jsx` starts the animation modules after React hydration, or directly on the rendered HTML for legal pages and when a route chunk fails to load. Navigation uses document loads to preserve the theme's transitions and scroll lifecycle.
- `public/media/` contains local copies of the visual assets, fonts, CSS, bundled animation code and worker. The hero uses 287 WebP files in each of five sets under `video/hero/`. The relative file structure is required by the theme.

## Verification

Run `npm test` to build, check every frame and test the pages in headless Chrome. Tests sample canvas pixels at different scroll positions and verify that the homepage loads with unrelated page scripts blocked. On machines without Google Chrome at `/usr/bin/google-chrome`, install the Playwright browser first with `npx playwright install chromium`.

## Local preview behavior

Forms use the theme's preview mode (`action="#"`). Validation and confirmation states are interactive. No enquiries, registrations or subscriptions are delivered or stored. The original WordPress backend, third-party analytics and CRM scripts are excluded. The preview requests that search engines skip indexing. The email address uses a placeholder domain. The location link opens a map of Nashik.

The images, logos, text, fonts and theme code come from the reference site. Confirm permission from the respective rights holders before publishing or redistributing them.
