# 👋 Hi, I'm CyberSG

**Freelance Web Developer & Visual Designer** based in Barcelona, Spain. I build digital experiences that blend clean code, performance and thoughtful visual design.

[![Astro](https://img.shields.io/badge/-Astro-%23BC52EE?style=flat&logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/-TypeScript-%23007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vercel](https://img.shields.io/badge/-Vercel-%23000000?style=flat&logo=vercel&logoColor=white)](https://vercel.com)
[![i18n](https://img.shields.io/badge/-i18n-EN%20%7C%20ES%20%7C%20CA-%23F63562?style=flat)](#-internationalization)

[Live site](https://cybersg.dev) · [Work](https://cybersg.dev/work) · [Contact](https://cybersg.dev/contact)

---

## 🧑‍💻 About Me

Visual Designer trained at **LABASAD Barcelona** and **Elisava Barcelona**, specializing in:

- 🎨 **Web Development** – Fast, accessible websites built with Astro
- 🎯 **UX/UI Design** – User-centered interfaces and clear flows
- 🖌️ **Visual Design** – Brand identity, illustration and aesthetic direction

My philosophy: *"Always looking for the best solution for my client."*

---

## ✨ What's in this repository

This is the source code of my personal portfolio at **[cybersg.dev](https://cybersg.dev)** — part portfolio, part playground for interaction and animation. Recent updates include:

- 🌍 **Trilingual site** — English (root), Spanish (`/es`) and Catalan (`/ca`) with automatic language detection
- 🎞️ **8 project case studies** with dedicated project layouts and media
- ✉️ **Secure contact form** powered by Astro Actions and Zod
- 🔍 **Full SEO setup** — canonical URLs, `hreflang`, Open Graph, JSON-LD and localized sitemap
- ⚖️ **Legal pages** — privacy policy and terms & conditions in all three languages
- 🚫 **Custom 404** page and localized thank-you pages
- ♿ **Accessibility touches** — skip link, focus management and ARIA-aware form errors
- 🎨 **Custom interactions** — view transitions, custom cursor, infinite slider, animated counters and pixel canvas effects

---

## 🌍 Internationalization

The default locale is **English** and lives at the root. Spanish and Catalan are prefixed:

| Language | Locale | Home | Work | Contact |
|----------|--------|------|------|---------|
| English | `en` | `/` | `/work` | `/contact` |
| Español | `es` | `/es` | `/es/work` | `/es/contact` |
| Català | `ca` | `/ca` | `/ca/work` | `/ca/contact` |

Content is managed through:

- `src/i18n/ui.ts` — shared UI dictionary (header, footer, accessibility)
- `src/i18n/legal.ts` — legal copy for privacy and terms
- `src/i18n/utils.ts` — locale detection, path localization and helpers

The language switcher stores the user's preference in `localStorage`, and first-time visitors are redirected to their browser language when it matches Spanish or Catalan.

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| Framework | Astro 5, TypeScript |
| Adapter / Hosting | `@astrojs/vercel` on Vercel |
| Styling | Modern CSS (custom properties, animations, view transitions) |
| Forms & Validation | Astro Actions, Zod schemas |
| SEO | `@astrojs/sitemap`, canonical URLs, `hreflang`, Open Graph, JSON-LD |
| Analytics | Microsoft Clarity |
| Automation | Make.com webhook |
| Design Tools | Figma, Photoshop, AI tools |

---

## 📊 Projects & Clients

- **16+** completed projects
- **12+** clients served

### Featured case studies

| Project | Live case study |
|---------|-----------------|
| Rectangle | [cybersg.dev/work/Rectangle](https://cybersg.dev/work/Rectangle) |
| e-Qapla | [cybersg.dev/work/e-Qapla](https://cybersg.dev/work/e-Qapla) |
| Inmape | [cybersg.dev/work/Inmape](https://cybersg.dev/work/Inmape) |
| ArquiTechPro | [cybersg.dev/work/ArquiTechPro](https://cybersg.dev/work/ArquiTechPro) |
| Intrépido Cacao | [cybersg.dev/work/Intrepido_Cacao](https://cybersg.dev/work/Intrepido_Cacao) |
| AniList | [cybersg.dev/work/Anilist](https://cybersg.dev/work/Anilist) |
| Dr. Caramelo | [cybersg.dev/work/Dr-Caramelo](https://cybersg.dev/work/Dr-Caramelo) |
| No UserName | [cybersg.dev/work/No-UserName](https://cybersg.dev/work/No-UserName) |

Case studies are registered in `src/data/projects.ts` and rendered from `src/sections/projects/`.

---

## 🚀 Quick Start

### Requirements

- **Node.js** 20.3+ (recommended: 22 LTS)
- **pnpm** 11+ (this repo pins `pnpm@11.5.3`)

```bash
# Clone the repository
git clone https://github.com/CyberSG-Zero/astro-portfolio.git
cd astro-portfolio

# Install dependencies
pnpm install

# Start the development server
pnpm dev

# Build for production
pnpm build

# Preview the production build
pnpm preview
```

Open [http://localhost:4321](http://localhost:4321) to view the site.

### Available scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start the Astro dev server with HMR |
| `pnpm build` | Build the production site |
| `pnpm preview` | Preview the production build locally |
| `pnpm astro` | Run the Astro CLI directly |

---

## 🔐 Environment Variables

Copy `.env.example` to `.env` and fill in the values. These are **server-only** secrets and must never use the `PUBLIC_` prefix.

| Variable | Required | Description |
|----------|----------|-------------|
| `MAKE_WEBHOOK_URL` | Yes (for the contact form) | Make.com webhook that receives contact submissions |
| `MAKE_API_KEY` | Recommended | Sent as the `x-api-key` header to authenticate webhook calls |

The contact form is protected by:

- **Zod schema validation** shared between client and server (`src/lib/contact-schema.ts`)
- A **honeypot field** (`website_url`) that silently discards bot submissions
- **Server-side validation and length limits** on every field
- Localized, accessible inline error messages

---

## 📁 Project Structure

```text
/
├── public/
│   ├── images/              # Project imagery and portraits (AVIF/WebP)
│   ├── videos/              # Case study videos (MP4/WebM)
│   ├── js/                  # Small vanilla JS enhancements
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── actions/             # Astro Actions (contact form handler)
│   ├── components/          # Header, footer, language switcher, legal layout
│   ├── data/                # Project registry
│   ├── i18n/                # UI dictionary, legal copy and locale utils
│   ├── icons/               # Inline SVG icon components
│   ├── layouts/             # BaseLayout with SEO, hreflang and JSON-LD
│   ├── lib/                 # Shared Zod schemas
│   ├── pages/
│   │   ├── index.astro      # English home
│   │   ├── work/            # English case studies
│   │   ├── es/              # Spanish routes
│   │   ├── ca/              # Catalan routes
│   │   ├── contact.astro
│   │   ├── privacy.astro
│   │   ├── terms.astro
│   │   ├── thank-you-page.astro
│   │   └── 404.astro
│   ├── scripts/             # Contact form client logic
│   ├── sections/            # Page sections and project case studies
│   └── styles/              # Global styles, slider and counter styles
├── astro.config.mjs         # i18n, sitemap, redirects and Vercel adapter
├── package.json
└── tsconfig.json
```

---

## 🔍 SEO & Content

- **Canonical URLs** and `hreflang` alternates (`en`, `es-ES`, `ca-ES`, `x-default`) on every page
- **Localized sitemap** generated by `@astrojs/sitemap`, with thank-you and 404 pages excluded
- **Open Graph metadata** (title, description, image and alternate locales) driven by `BaseLayout`
- **JSON-LD structured data** for `Person`, `Organization` and `WebSite`
- **`robots.txt`** pointing to the sitemap index

---

## ▲ Deployment

The site is deployed on **Vercel** through the official Astro adapter. Any push to the production branch triggers a new build using:

```bash
pnpm build
```

Remember to add `MAKE_WEBHOOK_URL` and `MAKE_API_KEY` to the Vercel project environment variables.

---

## 📫 Contact

<div align="left">

[![Instagram](https://img.shields.io/badge/-CyberSG-%23E4405F?style=flat&logo=instagram&logoColor=white)](https://www.instagram.com/cybersg_zero/)
[![LinkedIn](https://img.shields.io/badge/-CyberSG-%230A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/cybersg/)
[![GitHub](https://img.shields.io/badge/-CyberSG-%23181717?style=flat&logo=github&logoColor=white)](https://github.com/CyberSG-Zero)
[![Email](https://img.shields.io/badge/-luis.salas%40cybersg.dev-%23F63562?style=flat&logo=maildotru&logoColor=white)](mailto:luis.salas@cybersg.dev)

</div>

**Website**: [cybersg.dev](https://cybersg.dev)

---

*Built with Astro + TypeScript, designed and developed by CyberSG.*
