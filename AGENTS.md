# Donkers Advies — website

Static marketing and knowledge-base site for **Donkers Advies**, a Dutch spatial-planning
consultancy (ruimtelijke ordening / Omgevingswet). Built with **Astro 7**, no UI framework,
no Tailwind — plain `.astro` components and hand-written CSS. Deployed as a fully static site
on Vercel. The design is based on the free "Inertia" template by 8B (MIT, see `CREDITS.md`).

All visitor-facing copy is **Dutch** and addresses the reader with the formal *u*-vorm.
Donkers Advies is a one-person business, so the site speaks as "ik" (or names "Donkers Advies" as the subject); never "wij/ons/onze" for the business, "we" only for client and adviser together. House style everywhere: no em-dashes, no invented facts, and legal article
numbers only when they have been verified.
Code identifiers are English; inline comments are a mix of Dutch and English (match the file
you are editing).

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies (Node >= 22.12.0) |
| `npm run dev` | Dev server on `localhost:4321` |
| `npm run build` | Static build to `./dist/` (currently 41 pages), then the SEO length check |
| `npm run preview` | Preview the production build |
| `npm run check:content` | Content integrity checks the build does not perform (see below) |

When starting the dev server as an agent, use background mode:

```
npx astro dev --background
```

Manage it with `npx astro dev stop`, `npx astro dev status`, and `npx astro dev logs`.

`npm run build` is the real check for this repo — it type-checks `.astro` frontmatter, validates
every blog post against the content-collection schema, and fails on broken image imports or an
unknown blog slug in `RelatedPosts` / the blog "basics" list. After the Astro build it runs
`scripts/check-seo-lengths.mjs`, which fails when a page title is over 60 or a meta description
over 158 characters. Run it before committing.
(`astro check` is not wired up; `@astrojs/check` is not a dependency.)

`npm run check:content` (`scripts/check-content.mjs`) covers the relationships the Zod schema
cannot see, because they span files:

- every post's `category` has a matching chip in the `categories` array in `blog/index.astro`;
- `relatedSlugs` holds exactly 3 slugs, each pointing at a post that exists, never at itself;
- every `toc` anchor has a matching `<h2 id="…">` in that post's body;
- every literal internal link in `src/` ends in a slash and resolves to a route the site builds.

It is dependency-free and runs in well under a second. Both commands run on every pull request
via `.github/workflows/ci.yml`.

## Project structure

```
src/
├── pages/            # File-based routes (one .astro file per URL)
│   ├── index.astro                              # Homepage: hero, diensten, werkwijze, about, faq, contact
│   ├── over-ons.astro                           # About page
│   ├── principeverzoek.astro                    # Service page
│   ├── omgevingsplanactiviteit.astro            # Service page (OPA)
│   ├── buitenplanse-omgevingsplanactiviteit.astro  # Service page (BOPA)
│   ├── wijziging-omgevingsplan.astro            # Service page (omgevingsplan wijzigen)
│   ├── ruimtelijke-onderbouwing.astro           # Service page
│   ├── blog/index.astro                         # Blog overview: search, topic chips, pagination
│   ├── blog/[slug].astro                        # Blog detail, generated from the content collection
│   ├── privacy.astro, cookies.astro             # Legal pages
│   └── 404.astro, bedankt.astro                 # noindex status pages
├── layouts/SiteLayout.astro   # The only layout: meta, OG/Twitter, canonical, JSON-LD, nav, footer, consent
├── components/site/           # Site components (see catalogue below)
│   └── service/               # Building blocks of the service pages (+ RelatedPosts, also used by the blog)
├── content/blog/*.md          # Blog posts (content collection, one file per post)
├── content.config.ts          # Zod schema for the blog collection — the contract for every post
├── data/                      # Single sources of truth: business.ts, navigation.ts
├── lib/schema.ts              # JSON-LD (schema.org) builders
├── utils/                     # seo.ts (absoluteUrl, defaultOgImage), formatDate.ts (nl-NL)
├── scripts/                   # analytics.js (GA4 with consent), motion-kit.js (8B motion), inlined by SiteLayout
├── assets/images/             # Images processed by Astro (site/ for pages, blog/ for posts)
└── styles/                    # site.css (tokens, atoms, nav, contact, footer) + one file per page type
huisstijl/                     # Corporate identity (guide, logo files, Office/LinkedIn templates); not part of the site build
public/                        # Copied verbatim: favicons, brand_assets/, fonts/, robots.txt, og images
astro.config.mjs               # site URL, trailingSlash: 'always', sitemap integration
vercel.json                    # 301 redirects from the previous .html-based site
```

## Routing and URLs

- `trailingSlash: 'always'` — **every internal link must end in a slash**: `/principeverzoek/`,
  `/blog/wat-is-een-bopa/`. Anchors are the exception (`/#contact`, `/#diensten`).
- `site` is `https://www.donkersadvies.nl`; canonical, OG and JSON-LD URLs are derived from it.
- `@astrojs/sitemap` generates `sitemap-index.xml`; the filter in `astro.config.mjs` excludes
  `/bedankt/` (404 is excluded automatically). Any new noindex page must be added to that filter.
- `vercel.json` holds permanent redirects from the old `.html` URLs. Add a redirect there when a
  page or blog slug is renamed, so existing inbound links and rankings survive.

## Blog content collection

Posts live in `src/content/blog/<slug>.md`; the filename is the slug and the URL is
`/blog/<slug>/`. `src/content.config.ts` defines a strict Zod schema — a missing or misspelled
field fails the build. Required frontmatter:

| Field | Purpose |
| :--- | :--- |
| `metaTitle` | `<title>` tag — short, keyword first |
| `title` | Editorial title: h1, og:title, cards, JSON-LD headline |
| `description` | Meta description + OG + Twitter |
| `cardExcerpt` | Short line on the blog card |
| `lead` | Intro paragraph rendered at the top of the article text |
| `toc` | `[{ label, anchor }]` — each `anchor` must match an `<h2 id="…">` in the body |
| `category` / `categoryLabel` | Filter id (must exist in the `categories` array in `blog/index.astro`) and its visible label |
| `searchTags` | Extra keywords for the client-side search (which also searches title, description, lead and toc) |
| `image` / `imageAlt` | Relative path into `src/assets/images/` (validated by `image()`) + alt text; hero image and OG image |
| `publishedDate` / `updatedDate` | Dates; "Bijgewerkt" only shows when they differ |
| `readingTimeMinutes` / `wordCount` | Feed the meta row and the `BlogPosting` JSON-LD |
| `relatedSlugs` | Exactly the slugs of 3 related posts, in display order ("Verder lezen") |
| `faq` | `[{ question, answer }]` — rendered as `FAQPage` JSON-LD; mirror these as `### ` headings in the body |
| `breadcrumbLabel` | Label in the visible breadcrumb and in `BreadcrumbList` |
| `ctaTitle`, `ctaDescription`, `ctaButtonLabel`, `ctaButtonHref` | The CTA band below the article (`/#contact` is rewritten to `#contact`, the form on the same page) |
| `ctaExtra` | Optional HTML paragraph after the CTA button |

### Body conventions

The markdown body is rendered inside `.prose` (styles in `page.css` and `blog.css`) and follows a
fixed house style:

- Sections that appear in the `toc` use **raw HTML headings with ids**: `<h2 id="wanneer-nodig">…</h2>`.
  Sub-sections use ordinary markdown `### `.
- Tables are raw HTML wrapped in `<div class="table-wrap">` (horizontal scroll container on mobile).
- Every post ends with an `<h2 id="bronnen">Bronnen</h2>` list of sources, followed by
  `<p class="post-disclaimer">Wettelijke stand gecontroleerd op …</p>`.
- Internal links use absolute, trailing-slash paths (`/blog/opa-aanvragen/`, `/principeverzoek/`).
- House style: no em-dashes, no bold in running prose, formal *u*-vorm, legal references stated
  precisely (article + regulation), and a "Wettelijke stand" date near the top.

Adding a post: drop the image in `src/assets/images/blog/`, create the `.md` file with complete
frontmatter, make sure `category` exists in the `categories` array in `src/pages/blog/index.astro`,
add the slug to the `relatedSlugs` of related posts where it fits, and run `npm run build` and
`npm run check:content`.

The five pillar guides ("Begin bij de basis" on `/blog/`, also listed on `/bedankt/`) are hard-coded
slug lists in `blog/index.astro` and `bedankt.astro`.

## SEO layer

Every page renders through `SiteLayout` and passes its own metadata:

```astro
<SiteLayout
  title="…"                  // <title>
  description="…"
  path="/principeverzoek/"   // site-relative, used for canonical/OG/JSON-LD
  ogType="website"           // 'article' for blog posts (+ articlePublishedTime / articleModifiedTime)
  ogImage="/…"               // optional, falls back to /og-image.jpg (1200 × 630)
  ogImageAlt="…"
  jsonLd={[serviceSchema({ … })]}
  noindex                    // sets robots noindex,nofollow
  solidNav={false}           // transparent nav over a dark hero (homepage only)
  contactHref="#contact"     // on pages that include <ContactSection>; default '/#contact'
>
```

`jsonLd` is an array of plain objects built by the helpers in `src/lib/schema.ts`
(`organizationSchema`, `websiteSchema`, `breadcrumbSchema`, `faqSchema`, `serviceSchema`,
`blogSchema`, `blogPostingSchema`). `organizationSchema` covers both the `Organization` and
`ProfessionalService` aspects of the business as one node (`@type: ['ProfessionalService',
'Organization']`) under the stable id `ORGANIZATION_ID` exported from that module; `serviceSchema`,
`blogSchema` and `blogPostingSchema` reference that same id on their `provider`/`publisher`/`author`
field so every page describes the same organisation entity. SiteLayout serialises the array into a
single `<script type="application/ld+json">`, wrapped as `{ "@context": ..., "@graph": [...] }`
whenever a page passes more than one schema. Never hand-write JSON-LD in a page — add or extend
a builder so business details stay sourced from `data/business.ts`.

Some components emit their own JSON-LD from the props they receive: `PageHeader` and
`ServiceHero` render `BreadcrumbList`, `ServiceFaq` renders `FAQPage`. A page using those
components must **not** also pass `breadcrumbSchema(...)` or `faqSchema(...)` via `jsonLd` —
that would duplicate the markup. (`blog/[slug].astro` has no such component and passes both
itself.)

## Data layer

Edit these instead of hard-coding values in pages:

- **`src/data/business.ts`** — name, URL, email, phone (display/href/intl), KvK number, area served,
  Formspree endpoint. Used by the layout, footer, contact section and every JSON-LD builder.
- **`src/data/navigation.ts`** — `siteNav` (main menu; the "Diensten" item opens the dropdown),
  `siteServices` (the five service pages: dropdown, mobile menu, 404 page and the OfferCatalog in
  `organizationSchema`), `siteFooterNav` and `siteFooterMore` (the two footer columns).
  Adding a service means adding it to `siteServices` and creating its page in `src/pages/`.
- **`src/data/werkgebied.ts`** — provinces and municipalities with their blog pages and, per
  municipality, its neighbours (`buren`). Feeds the footer column Werkgebied, the province links in
  `ContactSection` and on Over ons, and the line "Gemeenten in de buurt" under each municipality
  post. A new municipality post goes here too, with its neighbours (and add it to theirs).

## Component catalogue

| Component | Use |
| :--- | :--- |
| `SiteNav` / `SiteFooter` / `ConsentBanner` | Site chrome, rendered by `SiteLayout` |
| `PageHeader` | Header for content pages: breadcrumbs, h1, lead, optional `meta` line and slot (+ BreadcrumbList) |
| `Prose` | Running text with a table of contents built at build time from the `<h2 id>` in its slot (privacy, cookies) |
| `ContactSection` | Photo + contact details + Formspree form (`id="contact"`); submits via fetch, shows the confirmation inline and fires `daTrack('generate_lead')` |
| `service/ServiceHero` | Service page header: breadcrumbs, kind, h1, intro + buttons, image, key-facts strip (+ BreadcrumbList) |
| `service/ServiceBlock`, `ServiceSteps`, `ServiceInsight`, `LegalBasis` | Content blocks on service pages |
| `service/RouteCompare` | OPA / BOPA / omgevingsplan wijzigen side by side; one source of this text, `current` marks the page's own route |
| `service/ServiceFaq` | FAQ as native `<details>` + `FAQPage` JSON-LD |
| `service/RelatedPosts` | "Verder lezen": text cards for the given blog slugs (service pages and blog posts) |

Components take typed props via an `interface Props`; rich text is passed as HTML strings and
rendered with `set:html` (authored content, trusted). Keep that pattern rather than introducing
markdown-in-props.

## Styling

- `src/styles/site.css` holds the design system and is imported by `SiteLayout`: `@font-face`,
  tokens, atoms, nav, contact section and footer. Each page type imports its own file:
  `home.css`, `over-ons.css`, `page.css` (page header, toc, `.prose`; imported by `PageHeader`
  and `Prose`), `service.css`, `blog.css`, `status.css` (404 and bedankt).
- Every file declares `@layer tokens, base, atoms, layout, sections, scenes;` and puts its rules
  in the right layer (page sections go in `sections`). No Tailwind, no scoped `<style>` blocks,
  no inline `style` attributes except CSS custom properties such as `--pos`.
- Tokens on `:root`: `--color-1` … `--color-9` (white, cream `#f5f1ea`, forest `#0a2418`, body
  text, sage `#457554`, …), `--font-1` (Geist) / `--font-2` (TikTok Sans), `--radius-1/2/3`
  (all 6px), `--space-1` (side padding) / `--space-2` (section spacing). Use tokens, never raw hex.
- Atoms: `.wrap`, `.m-text` … `.m-text-7` (type scale), `.m-btn` (solid, optionally with
  `.m-btn__arrow`), `.m-btn-2` (outline with `.m-btn-2__streak`), `.m-link`, `.m-field`,
  `.m-surface` / `-2` / `-3`, `.m-badge`, `.m-pill`, `.m-dot`.
- Design rules: 6px corners, no glows or shadows-as-decoration, forest / sage / cream palette.
- Watch specificity: a rule like `.bl-card p` beats `.bl-card__kind`; write `.bl-card .bl-card__kind`.
- Grid children that contain wide content (tables) need `min-width: 0` (already set on `.pg-grid > *`).
- Motion: `data-8b-motion="brake"` on a heading opts it into the motion kit's entrance; page-specific
  scroll scenes go in `<Fragment slot="scripts">` so they run after the motion kit. Motion respects
  `prefers-reduced-motion`.
- Fonts: Geist and TikTok Sans, self-hosted in `public/fonts/` (no Google Fonts requests).

## Images

- Content images go in `src/assets/images/` and are **imported**, so Astro optimises and hashes
  them (`<Image>` from `astro:assets` with an explicit `width` and `widths`/`sizes`, or
  `getImage()` when a URL string is needed for OG tags).
- Only truly static files (favicons, `brand_assets/`, `robots.txt`) live in `public/` and are referenced by
  absolute path. OG images (including the blog overview's) go through `src/assets/images/` and
  `getImage()` so they can be forced to the 1200×630 og:image size — see
  `src/pages/open-graph/[...route].ts` for the generated brand cards and `blog/index.astro` /
  `blog/[slug].astro` for the photo-based ones.

## Analytics and consent

`src/scripts/analytics.js` is inlined first in `<head>`: Google Analytics 4 in consent mode, loaded
only after the visitor accepts in `ConsentBanner`, and only on the live domain. It exposes
`window.daTrack(name, params)` for events. `@vercel/analytics` and `@vercel/speed-insights` are
injected by `SiteLayout`.

## Code style

- Tabs for indentation in `.astro` and `.ts`; two spaces in `.css`.
- TypeScript is `astro/tsconfigs/strict`. Type page/component props explicitly; use
  `CollectionEntry<'blog'>` for posts.
- Client-side JS is small, dependency-free `<script>` blocks at the bottom of the page or
  component that needs it (nav, ToC scroll-spy, blog filter, contact form).
- Dates are formatted through `formatDateNL` (`nl-NL`), never inline `toLocaleDateString`.
- Commit messages are written in Dutch, matching the existing history.

## Deployment

Static output deployed on Vercel. `vercel.json` only carries redirects — there is no adapter and
no SSR, so avoid server-only APIs and keep every route pre-renderable.

## Astro documentation

Full documentation: https://docs.astro.build

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Images and assets](https://docs.astro.build/en/guides/images/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)
