# DealerOps website

Marketing website for DealerOps — the connected DMS, bespoke dealer website and integrations platform for
independent UK car dealers.

Built with Vite + React + TypeScript and plain CSS. No UI framework and no router dependency.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, client build, SSR build, then prerender every route into dist/
npm run preview  # serve dist/ (note: vite preview falls back to index.html for unknown paths)
npm run lint
```

### How the build works

`npm run build` runs `vite build`, then `vite build --ssr src/entry-server.tsx`, then `scripts/prerender.mjs`.
The prerender step renders every route in `src/routes.tsx` to `dist/<route>/index.html` with its own
`<title>`, meta description, canonical URL, Open Graph tags and JSON-LD. It also writes `dist/404.html`,
`dist/sitemap.xml` and `dist/robots.txt`. Every URL therefore works when opened directly. The client hydrates
the prerendered markup and handles navigation without reloading.

`vercel.json` sets `trailingSlash: false`, so `/platform` is served from `platform/index.html`. Vercel uses
`404.html` for unknown paths.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/platform` | Platform overview |
| `/features` | Features overview |
| `/features/stock-management`, `/stocksync`, `/crm-sales`, `/finance`, `/warranty-manager`, `/reporting` | Feature pages (one template, content in `src/content/features.ts`) |
| `/websites` | Bespoke websites |
| `/integrations` | Integration directory |
| `/pricing` | Packages (no prices) |
| `/resources`, `/resources/faqs`, `/resources/<article>` | Guides and FAQs |
| `/about`, `/contact`, `/book-a-demo` | Company and conversion pages |

To add a page, create it in `src/pages/` and add an entry to `src/routes.tsx` (title, description and sitemap
priority). To add an article, add an object to `src/content/articles.ts`.

## Structure

```
src/
  routes.tsx            route table with SEO metadata and structured data
  head.ts               head tags for prerendering and client-side navigation
  entry-server.tsx      SSR entry used by the prerender script
  router/               tiny history-based router (nav.ts) and <Link>
  config/site.ts        site URL, contact details, socials, login URL, form endpoints
  content/              editable content: features, integrations, pricing, FAQs, articles, nav, forms
  pages/                one component per page
  components/
    Header, Footer, Hero, FeatureStrip, WebsiteShowcase, DMSOverview, Integrations,
    Testimonial (brand statement band), LaptopMockup, DealerDashboard   original homepage
    home/               How it works, platform preview, website gallery, onboarding, FAQ
    mockups/            illustrative app screens (ScreenFrame, AppScreen) and warranty certificate
    sites/              three fictional dealer website designs, browser frame, gallery
    ui/                 PageHero, SectionHead, Breadcrumbs, FaqList, CtaBanner, form fields, submit feedback
public/                 favicon, apple-touch-icon, og-image.jpg, WebP photography
```

### Desktop scaling

The homepage was authored against a 1024px-wide reference design. CSS uses `calc(N * var(--u))`, where `--u`
is one reference pixel (1px at 1024px, up to 1.3px on wide screens). On desktop the root font size also scales
with `--u`, so the rem-based inner pages scale in step. Below 1024px the layout switches to tablet and mobile rules.

## Before launch: things to configure or confirm

All of these live in `src/config/site.ts` or `src/content/`.

- **Form delivery** (`forms.contactEndpoint`, `forms.demoEndpoint`): both are empty. The forms validate input but
  tell the visitor plainly that nothing has been sent. Set each to an endpoint that accepts a JSON POST (your API,
  a CRM webhook or a form service).
- **Contact details** (`contact`): phone and email are empty and hidden. Add genuine details; they then appear
  in the footer, on the contact page and in the form fallback messages.
- **Social links** (`social`): empty and hidden until added.
- **App login** (`appLoginUrl`): empty, so "Log in" goes to a support enquiry.
- **Site URL** (`siteUrl`): used for canonical URLs, Open Graph and the sitemap. Change it when a custom domain is live.
- **Integration statuses** (`content/integrations.ts`): every named third party is `enquire`. The DealerOps
  stock feed, custom domains and website enquiry forms are marked `available` and must be confirmed.
- **Module availability** (`content/features.ts → availability`): blank means no label. Set e.g.
  `'In development'` for anything not live yet.
- **Pricing** (`content/pricing.ts`): packages and the comparison are illustrative; no prices are shown.
- **Legal pages**: there are no privacy policy or terms pages yet. Add them before collecting form submissions.

## Content rules

The site avoids invented testimonials, customers, partnerships, prices, statistics, response times and contact
details. Product screens and example websites are labelled as illustrative and use fictional dealerships.
The finance pages state that DealerOps does not arrange finance or hold FCA authorisation, and the warranty
pages state that voluntary warranties do not replace statutory rights.

## Image credits

Photography is from [Unsplash](https://unsplash.com) under the Unsplash licence, cropped and converted to WebP.
