# AGENTS.md

## Local development

- Use Node.js 24.x. Install dependencies with `npm ci` and start the development server with `npm run dev`.
- The app needs no database or runtime environment variables. The build fetches fonts through `next/font/google`.

## Localized content and routing

- Update `messages/fr.json` and `messages/en.json` together when changing user-facing copy. Keep message keys and ICU placeholders identical across both files.
- Use the locale-aware navigation helpers from `src/i18n/routing.ts` for internal page links. When switching languages, preserve the current page, query parameters, and section anchor.
- Keep the `matcher` in `src/proxy.ts` as a string literal so Next.js can analyze it at build time. Keep `/fr`, `/en`, `/fr/contact`, and `/en/contact` statically prerendered.
- The homepage links to `/Paul_Nguyen_CV.pdf` in French and `/Paul_Nguyen_CV_EN.pdf` in English. Both PDFs are served directly from `public/` without a locale redirect. Keep their layouts aligned when updating the translated CV.

## README maintenance

- Before finishing a change, check whether it affects anything documented in `README.md` or introduces information readers need. Update the README as part of the same change whenever features, setup, commands, configuration, or deployment instructions need to be added or corrected.
- Keep the French and English sections in sync.

## Verification

- For code changes, run the CI checks in order: `npm run lint`, `npm run typecheck`, `npm test`, then `npm run build`.
- After building, run `npm run test:smoke` to check prerendering, `/contact` redirects, and both CV links.
- Install Chromium with `npx playwright install chromium --only-shell` and run `npm run test:browser` after building to check language switching on desktop and mobile. If Chromium is already installed, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable path.
- The smoke and browser suites start their own production servers. See `.github/workflows/ci.yml` for the full CI sequence.
