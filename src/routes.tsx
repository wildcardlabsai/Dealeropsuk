import type { ReactNode } from 'react'
import Home from './pages/Home'
import Platform from './pages/Platform'
import Features from './pages/Features'
import FeaturePage from './pages/FeaturePage'
import Websites from './pages/Websites'
import WebsiteExample from './pages/WebsiteExample'
import IntegrationsPage from './pages/IntegrationsPage'
import Pricing from './pages/Pricing'
import Resources from './pages/Resources'
import ResourcesFaqs from './pages/ResourcesFaqs'
import Article from './pages/Article'
import About from './pages/About'
import Contact from './pages/Contact'
import BookDemo from './pages/BookDemo'
import NotFound from './pages/NotFound'
import { features } from './content/features'
import { articles } from './content/articles'
import { faqs, websiteFaqs } from './content/faqs'
import { siteExamples } from './content/siteExamples'
import { siteName, siteUrl } from './config/site'

export type RouteDef = {
  path: string
  /** Page title without the brand suffix. */
  title: string
  description: string
  render: () => ReactNode
  image?: string
  ogType?: 'website' | 'article'
  /** Breadcrumb trail for structured data (excluding Home). */
  crumbs?: { name: string; path: string }[]
  jsonLd?: Record<string, unknown>[]
  sitemap?: { priority: number }
}

const faqLd = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

const organisationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/brand/dealersuite-icon-512.png`,
  description: 'DealerSuite is a UK automotive technology platform for independent used car dealerships.',
}

export const routes: RouteDef[] = [
  {
    path: '/',
    title: 'DealerSuite — The dealership platform for independent car dealers',
    description:
      'DealerSuite brings a dealership management system, bespoke dealer websites and integrations together in one connected platform for independent UK used car dealers.',
    render: () => <Home />,
    jsonLd: [organisationLd, faqLd(faqs)],
    sitemap: { priority: 1 },
  },
  {
    path: '/platform',
    title: 'The DealerSuite Platform',
    description:
      'One connected dealership platform for stock management, CRM, sales, finance information, warranties and reporting — built for independent used car dealers.',
    render: () => <Platform />,
    crumbs: [{ name: 'Platform', path: '/platform' }],
    sitemap: { priority: 0.9 },
  },
  {
    path: '/features',
    title: 'Features — Dealership Management Tools',
    description:
      'Explore the DealerSuite modules: Stock Management, StockSync advertising, CRM & Sales, Finance, Warranty Manager and Reporting & Insights.',
    render: () => <Features />,
    crumbs: [{ name: 'Features', path: '/features' }],
    sitemap: { priority: 0.9 },
  },
  ...features.map<RouteDef>((f) => ({
    path: `/features/${f.slug}`,
    title: f.metaTitle,
    description: f.metaDescription,
    render: () => <FeaturePage slug={f.slug} />,
    crumbs: [
      { name: 'Features', path: '/features' },
      { name: f.name, path: `/features/${f.slug}` },
    ],
    sitemap: { priority: 0.8 },
  })),
  {
    path: '/websites',
    title: 'Bespoke Dealership Websites',
    description:
      'Professionally designed, bespoke dealership websites connected to your DealerSuite stock, enquiries and finance information. Custom domains and mobile-first design.',
    render: () => <Websites />,
    image: '/images/site-premium.webp',
    crumbs: [{ name: 'Websites', path: '/websites' }],
    jsonLd: [faqLd(websiteFaqs)],
    sitemap: { priority: 0.9 },
  },
  ...siteExamples.map<RouteDef>((s) => ({
    path: `/websites/examples/${s.key}`,
    title: `${s.name} – Example Dealership Website Design`,
    description: `A fictional example of a DealerSuite bespoke website: ${s.style.toLowerCase()}. ${s.text}`,
    render: () => <WebsiteExample site={s.key} />,
    image: s.key === 'traditional' ? undefined : `/images/site-${s.key}.webp`,
    crumbs: [
      { name: 'Websites', path: '/websites' },
      { name: s.name, path: `/websites/examples/${s.key}` },
    ],
    sitemap: { priority: 0.6 },
  })),
  {
    path: '/integrations',
    title: 'Integrations Directory',
    description:
      'See how DealerSuite is designed to connect with vehicle advertising, finance, business and website services — with an honest status for every integration.',
    render: () => <IntegrationsPage />,
    crumbs: [{ name: 'Integrations', path: '/integrations' }],
    sitemap: { priority: 0.8 },
  },
  {
    path: '/pricing',
    title: 'Pricing — Packages for Independent Dealers',
    description:
      'DealerSuite packages are configured around your dealership: stock size, modules, website, locations and integrations. Discuss your requirements or book a demo.',
    render: () => <Pricing />,
    crumbs: [{ name: 'Pricing', path: '/pricing' }],
    sitemap: { priority: 0.8 },
  },
  {
    path: '/resources',
    title: 'Resources for Independent Car Dealers',
    description:
      'Practical guides for independent car dealers on dealership software, stock management, enquiries, profitability and online presence, plus DealerSuite FAQs.',
    render: () => <Resources />,
    crumbs: [{ name: 'Resources', path: '/resources' }],
    sitemap: { priority: 0.7 },
  },
  {
    path: '/resources/faqs',
    title: 'DealerSuite FAQs',
    description: 'Answers to common questions about DealerSuite: the platform, bespoke websites, integrations, finance, warranties and getting started.',
    render: () => <ResourcesFaqs />,
    crumbs: [
      { name: 'Resources', path: '/resources' },
      { name: 'FAQs', path: '/resources/faqs' },
    ],
    jsonLd: [faqLd([...faqs, ...websiteFaqs])],
    sitemap: { priority: 0.7 },
  },
  ...articles.map<RouteDef>((a) => ({
    path: `/resources/${a.slug}`,
    title: a.title,
    description: a.description,
    render: () => <Article slug={a.slug} />,
    image: a.image,
    ogType: 'article',
    crumbs: [
      { name: 'Resources', path: '/resources' },
      { name: a.title, path: `/resources/${a.slug}` },
    ],
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: a.title,
        description: a.description,
        image: `${siteUrl}${a.image}`,
        mainEntityOfPage: `${siteUrl}/resources/${a.slug}`,
        publisher: { '@type': 'Organization', name: siteName, url: siteUrl },
      },
    ],
    sitemap: { priority: 0.6 },
  })),
  {
    path: '/about',
    title: 'About DealerSuite',
    description:
      'DealerSuite builds connected software for independent used car dealerships — bringing stock, customers, sales, websites and reporting together in one platform.',
    render: () => <About />,
    image: '/images/about-showroom.webp',
    crumbs: [{ name: 'About', path: '/about' }],
    sitemap: { priority: 0.6 },
  },
  {
    path: '/contact',
    title: 'Contact DealerSuite',
    description:
      'Get in touch with DealerSuite about dealership management software, bespoke dealer websites, integrations or support for existing customers.',
    render: () => <Contact />,
    crumbs: [{ name: 'Contact', path: '/contact' }],
    sitemap: { priority: 0.6 },
  },
  {
    path: '/book-a-demo',
    title: 'Book a Demo',
    description:
      'Arrange a personalised, no-obligation DealerSuite demonstration and see how a connected platform could support your independent dealership.',
    render: () => <BookDemo />,
    crumbs: [{ name: 'Book a Demo', path: '/book-a-demo' }],
    sitemap: { priority: 0.9 },
  },
]

export const notFoundRoute: RouteDef = {
  path: '/404',
  title: 'Page not found',
  description: 'The page you were looking for could not be found.',
  render: () => <NotFound />,
}

const byPath = new Map(routes.map((r) => [r.path, r]))
export const matchRoute = (path: string) => byPath.get(path) ?? notFoundRoute
