![D_logo](https://github.com/user-attachments/assets/9ffd05ba-0e3d-49b9-985d-d647f44897f7)

# Dilbeck & Sons Construction

A marketing website for Dilbeck & Sons Construction, a general contractor in Monterey, CA. Built with Next.js (static export), TypeScript, Tailwind CSS and PrimeReact.

![Home page](docs/screenshot-home.png)

## Status: prototype, not deployed

This is a prototype. It is not live anywhere:

- The metadata, sitemap and robots file name `https://dilbeck.netlify.app` as the site URL, but no site exists at that address (it returns Netlify's "Not Found"), and this repository is not connected to a Netlify site.
- Some content is placeholder: the street address and one phone number in `src/constants/companyInfo.ts`, the Google verification code and the Twitter handle in `src/app/layout.tsx`.
- There is no contact form and no backend. The contact page offers `tel:` and `mailto:` links only.

`netlify.toml` is ready for a Netlify deploy (build `npm run build`, publish `out/`, Node 26).

## Features

- Five static pages: Home, Gallery, Contact, Privacy Policy, Terms of Service, plus a real 404 page
- Mobile-first, responsive layout
- Crane-hook menu button (CSS keyframe animation) that opens a PrimeReact sidebar menu
- Animated construction-themed background (animejs)
- Gallery grouped by project type, with a details dialog per project
- SEO metadata per page, generated `sitemap.xml`, `robots.txt` and web app manifest

## Tech stack

| | |
|---|---|
| Framework | Next.js 16.5 (App Router, `output: 'export'`, `trailingSlash: true`) |
| UI | React 19.3, PrimeReact 10.9.9, PrimeIcons 7.0.0, PrimeFlex 3.3 |
| Styling | Tailwind CSS 4.3 (`src/styles/globals.css`) |
| Animation | animejs 5 |
| Language | TypeScript 6.0 |
| Tooling | ESLint 10 (flat config), GitHub Actions CI, Dependabot |
| Runtime | Node.js 26 (`.nvmrc`); `engines` allows 24 or newer |

PrimeReact and PrimeIcons are pinned to 10.9.9 and 7.0.0 on purpose: those are the last MIT-licensed releases.

Tailwind, PrimeReact's theme and PrimeFlex share many class names (`p-4`, `grid`, `text-xl`...) with different values. The comments at the top of `src/styles/globals.css` and in `src/styles/tailwind-v3-compat.css` explain how they are layered; read them before changing global styles.

## Getting started

Requires Node.js 26 (24 or newer works) and npm.

```bash
git clone https://github.com/XYIANSoftware/dilbeck-construction.git
cd dilbeck-construction
nvm use        # optional: picks up .nvmrc
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Static export into `out/` |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

There are no automated tests yet. CI runs lint, typecheck and build on every push and pull request.

## Building and hosting

```bash
npm run build
```

writes a fully static site to `out/`: one `index.html` per route (`/`, `/gallery/`, `/contact/`, `/privacy/`, `/terms/`) and `404.html`. Serve that folder with any static host. `npm start` (`next start`) does not apply to a static export.

To look at the production build locally:

```bash
npx serve out
```

On Netlify, unknown URLs get `404.html` with status 404; there is no catch-all redirect.

## Project structure

```
src/
├── app/                      # App Router: routes and metadata
│   ├── layout.tsx            # Root layout, global CSS imports, site metadata
│   ├── page.tsx              # Home
│   ├── gallery/page.tsx
│   ├── contact/page.tsx
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   ├── not-found.tsx         # 404 page
│   ├── manifest.ts, robots.ts, sitemap.ts
├── components/
│   ├── common/               # CraneHamburger, ConstructionBackground, PageTransition, ...
│   ├── contact/              # ContactInfo
│   ├── home/                 # Hero, AboutSection, ServicesSection, HomeContent
│   ├── layout/               # AppShell, Footer, Header
│   └── projectGallery/       # GalleryContent, GalleryProjectDisplay, ...
├── constants/                # companyInfo, galleryList, navigation, types
└── styles/                   # globals.css, tailwind-v3-compat.css
public/                       # Logo, photos, gallery images, icons
```

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Contributing

1. Create a feature branch
2. Make your changes
3. Run `npm run lint`, `npm run typecheck` and `npm run build`
4. Open a pull request

## License

The **source code** is licensed under the MIT License - see [LICENSE](LICENSE).

The MIT License does **not** cover the business content shipped with it: the Dilbeck & Sons name, the company logo, the photographs and images in `public/`, and the site copy (company, service and project descriptions, contact details, privacy policy and terms text). Those remain the property of their respective owners and may not be reused without permission. See [NOTICE](NOTICE).

---

Built with Next.js, TypeScript, Tailwind CSS and PrimeReact
