import { features } from './features'
import { articles } from './articles'

export type NavChild = { label: string; to: string; text?: string }
export type NavItem = { label: string; to: string; children?: NavChild[] }

export const nav: NavItem[] = [
  {
    label: 'Platform',
    to: '/platform',
    children: [
      { label: 'Platform overview', to: '/platform', text: 'How DealerSuite connects your dealership.' },
      { label: 'All features', to: '/features', text: 'Every module at a glance.' },
      ...features.map((f) => ({ label: f.name, to: `/features/${f.slug}`, text: f.short })),
    ],
  },
  { label: 'Websites', to: '/websites' },
  { label: 'Integrations', to: '/integrations' },
  { label: 'Pricing', to: '/pricing' },
  {
    label: 'Resources',
    to: '/resources',
    children: [
      { label: 'All resources', to: '/resources' },
      { label: 'FAQs', to: '/resources/faqs' },
      ...articles.slice(0, 3).map((a) => ({ label: a.title, to: `/resources/${a.slug}` })),
    ],
  },
  {
    label: 'Company',
    to: '/about',
    children: [
      { label: 'About DealerSuite', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Book a Demo', to: '/book-a-demo' },
    ],
  },
]

export const footerColumns: { title: string; links: [string, string][] }[] = [
  {
    title: 'Platform',
    links: [
      ['Platform Overview', '/platform'],
      ['All Features', '/features'],
      ...features.map((f) => [f.name, `/features/${f.slug}`] as [string, string]),
    ],
  },
  {
    title: 'Websites',
    links: [
      ['Bespoke Websites', '/websites'],
      ['Website Examples', '/websites#examples'],
      ['Design Process', '/websites#process'],
      ['Integrations', '/integrations'],
      ['Pricing', '/pricing'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About DealerSuite', '/about'],
      ['Contact', '/contact'],
      ['Book a Demo', '/book-a-demo'],
      ['Resources', '/resources'],
      ['FAQs', '/resources/faqs'],
    ],
  },
]
