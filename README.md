# 🚀 Portfolio de Paul Nguyen

[English version](#english-version)

Portfolio bilingue présentant mes projets, mon expérience et ma formation en génie logiciel à l’ÉTS. Il est développé avec [Next.js 16](https://nextjs.org/) (App Router), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/), [Motion](https://motion.dev/) et [next-intl](https://next-intl.dev/).

[Site en français](https://paulnguyen.vercel.app/fr) · [Site en anglais](https://paulnguyen.vercel.app/en) · [CV en français (PDF)](public/Paul_Nguyen_CV.pdf) · [CV en anglais (PDF)](public/Paul_Nguyen_CV_EN.pdf)

## Fonctionnalités

- **Navigation bilingue** — Le sélecteur de langue conserve la page, les paramètres de l’URL et l’ancre de section. Le bouton de téléchargement ouvre le CV dans la langue de la page d’accueil.
- **Rendu statique** — Les pages d’accueil et de contact sont prérendues en français et en anglais (`/fr`, `/en`, `/fr/contact`, `/en/contact`). Chaque page contient une URL canonique et des liens `hreflang`. Le sitemap inclut les variantes linguistiques.
- **Interface** — Thèmes clair et sombre, animations qui respectent la préférence de mouvement réduit et lien de contact par courriel.

## Installation locale

Node.js **24.x** et npm sont requis. Aucune variable d’environnement ni base de données n’est nécessaire.

```bash
git clone https://github.com/nqlp/cv-next.git
cd cv-next
npm ci
npm run dev
```

Ouvrir [la page d’accueil locale](http://localhost:3000/fr). La compilation utilise `next/font/google` et nécessite un accès à Google Fonts.

## Tests et vérifications

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:smoke
npx playwright install chromium --only-shell
npm run test:browser
```

- **Vitest** vérifie notamment la parité des traductions et les règles de redirection de langue.
- **Tests de production** — Vérifient les pages prérendues, les redirections de `/contact` et les liens vers les deux PDF.
- **Playwright** — Vérifie le changement de langue dans Chromium sur ordinateur et sur mobile.

Les deux suites de production démarrent leur propre serveur après la compilation. [GitHub Actions](.github/workflows/ci.yml) exécute ces vérifications sur les demandes de fusion vers `main` et les mises à jour de `main`.

## Structure du projet

| Dossier | Contenu |
| --- | --- |
| [`src/app/`](src/app/) | Pages et métadonnées Next.js |
| [`src/components/`](src/components/) | Sections du portfolio et composants d’interface |
| [`src/data/`](src/data/) | Données des projets et des compétences |
| [`src/i18n/`](src/i18n/) et [`messages/`](messages/) | Navigation bilingue et traductions |
| [`src/lib/site.ts`](src/lib/site.ts) | URL du site et coordonnées publiques |
| [`public/`](public/) | CV et ressources statiques |
| [`tests/`](tests/) | Tests unitaires, de production et de navigateur |

*Fait avec ❤️ par Paul Nguyen — Étudiant en génie logiciel à l’ÉTS.*

---

<a id="english-version"></a>

# 🚀 Paul Nguyen’s Portfolio

A bilingual portfolio showcasing my projects, experience, and software engineering studies at ÉTS. It’s built with [Next.js 16](https://nextjs.org/) (App Router), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/), [Motion](https://motion.dev/), and [next-intl](https://next-intl.dev/).

[English site](https://paulnguyen.vercel.app/en) · [French site](https://paulnguyen.vercel.app/fr) · [English CV (PDF)](public/Paul_Nguyen_CV_EN.pdf) · [French CV (PDF)](public/Paul_Nguyen_CV.pdf)

## Features

- **Bilingual navigation** — Switching languages keeps the current page, query parameters, and section anchor. The download button opens the CV in the homepage’s language.
- **Static rendering** — The French and English home and contact pages are prerendered (`/fr`, `/en`, `/fr/contact`, `/en/contact`). Each page has a canonical URL and `hreflang` links. The sitemap includes both language variants.
- **Interface** — Light and dark themes, animations that respect reduced motion preferences, and a direct email link.

## Local setup

Node.js **24.x** and npm are required. The project needs no environment variables or database.

```bash
git clone https://github.com/nqlp/cv-next.git
cd cv-next
npm ci
npm run dev
```

Open [the local homepage](http://localhost:3000/en). The build uses `next/font/google` and requires access to Google Fonts.

## Tests and checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:smoke
npx playwright install chromium --only-shell
npm run test:browser
```

- **Vitest** checks translation parity and locale routing rules, among other things.
- **Production smoke tests** check prerendered pages, `/contact` redirects, and links to both PDFs.
- **Playwright** checks language switching in Chromium on desktop and mobile.

Both suites that use the production build start their own server. [GitHub Actions](.github/workflows/ci.yml) runs these checks on pull requests to `main` and pushes to `main`.

## Project structure

| Location | Contents |
| --- | --- |
| [`src/app/`](src/app/) | Next.js pages and metadata |
| [`src/components/`](src/components/) | Portfolio sections and UI components |
| [`src/data/`](src/data/) | Project and skill data |
| [`src/i18n/`](src/i18n/) and [`messages/`](messages/) | Locale-aware navigation and translations |
| [`src/lib/site.ts`](src/lib/site.ts) | Site URL and public contact details |
| [`public/`](public/) | CVs and static assets |
| [`tests/`](tests/) | Unit, production smoke, and browser tests |

*Built with ❤️ by Paul Nguyen — Software engineering student at ÉTS.*
