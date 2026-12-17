# DealerOps website

Marketing landing page for DealerOps — the integrated DMS, bespoke dealer website and integrations platform for independent UK car dealers.

Built with Vite + React + TypeScript and plain CSS (no UI framework).

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
npm run lint
```

## Structure

```
src/
  App.tsx                 page composition
  index.css               design tokens, shared buttons/labels, the --u scaling unit
  config/site.ts          editable content: contact details, socials, nav, integrations,
                          testimonial, demo-request endpoint
  components/
    Header                sticky nav, dropdowns, mobile menu
    Hero                  hero copy + angled laptop
    LaptopMockup          CSS laptop frame (angled / front variants)
    DealerDashboard       HTML/CSS/SVG dashboard shown in the hero laptop
    FeatureStrip          four-column feature strip
    WebsiteShowcase       laptop + phone dealer-website showcase
    OakwoodSite           fictional "Oakwood Motors" site rendered inside the devices
    DMSOverview           complete DMS section with 2x2 feature panels
    Integrations          "Works with" strip (text-based wordmark placeholders)
    Testimonial           testimonial with automotive photography
    FinalCTA              blue conversion banner
    Footer                footer with link columns and contact details
    DemoDialog            "Book a Demo" form (validation + honest no-backend fallback)
public/images/            optimised WebP photography
```

### Desktop scaling

The desktop layout was authored against a 1024px-wide reference design. CSS uses
`calc(N * var(--u))`, where `--u` is one reference pixel (1px at 1024px viewport,
scaling up to 1.3px on wide screens), so proportions stay faithful at any desktop
width. Below 1024px the layout switches to dedicated tablet/mobile rules.

## Before launch — placeholders to replace

- **Testimonial** (`src/config/site.ts → testimonial`): "James Fletcher / Fletcher Automotive" is
  illustrative mockup content and the portrait is a stock photo. Replace with an authorised customer testimonial.
- **Contact details** (`contact`): phone, email and location came from the mockup and are unverified.
- **Social links** (`social`): currently `#`.
- **Integration partners** (`integrations`): logos are text-based placeholders, not official artwork, and every
  integration is marked `confirmed: false`. Confirm partnerships and brand-usage permissions before publishing.
- **Demo requests** (`demoRequestEndpoint`): empty, so the form opens a pre-filled email and tells the visitor it was
  not sent automatically. Set a JSON POST endpoint to submit directly.
- **Log in / Pricing / Privacy / Terms** links point to in-page anchors until those pages exist.

## Image credits

Photography from [Unsplash](https://unsplash.com) (Unsplash licence), cropped and converted to WebP:
photo-1503376780353 (tail light), photo-1580273916550 (dealer website hero), photo-1555215695,
photo-1606664515524, photo-1541899481282 (stock thumbnails), photo-1500648767791 (placeholder portrait).
