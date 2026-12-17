/**
 * Central, editable site configuration.
 *
 * IMPORTANT: Several values below come from the illustrative design mockup and
 * have NOT been verified. Each is flagged with `verified: false` (or a comment).
 * Confirm them before the site goes live.
 */

export const contact = {
  // Illustrative values from the mockup — confirm before launch.
  verified: false,
  phone: '0330 133 4170',
  phoneHref: 'tel:+443301334170',
  email: 'info@dealerops.uk',
  location: 'United Kingdom',
}

export const social = {
  // Replace with the real profile URLs once confirmed.
  linkedin: '#',
  youtube: '#',
  facebook: '#',
  instagram: '#',
}

/**
 * Optional endpoint that receives demo requests as JSON (POST).
 * Leave empty until a backend/CRM is connected: the form will then prepare an
 * email instead and will say clearly that nothing has been sent automatically.
 */
export const demoRequestEndpoint = ''

/**
 * PLACEHOLDER TESTIMONIAL — illustrative content from the design mockup.
 * "James Fletcher" / "Fletcher Automotive" is not a verified customer and the
 * photo is a stock image. Replace with a genuine, authorised testimonial
 * (and the customer's own photo) before publishing.
 */
export const testimonial = {
  isPlaceholder: true,
  quote:
    'DealerOps has transformed the way we run our business. The ability to manage our stock, sales, finance and website all in one place has saved us so much time and helped us sell more cars.',
  name: 'James Fletcher',
  business: 'Fletcher Automotive',
  photo: '/images/testimonial-placeholder.webp',
}

/**
 * Integration partners shown in the "Works with" strip.
 * Logos are simple text-based wordmark placeholders, not official artwork.
 * `confirmed: false` means the integration has not been confirmed as live —
 * check partner agreements and brand guidelines before launch.
 */
export const integrations = [
  { name: 'AutoTrader', confirmed: false },
  { name: 'Motorway', confirmed: false },
  { name: 'Evolution Funding', confirmed: false },
  { name: 'iVendi', confirmed: false },
] as const

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] }

export const nav: NavItem[] = [
  {
    label: 'Platform',
    href: '#platform',
    children: [
      { label: 'DMS Overview', href: '#platform' },
      { label: 'Stock Management', href: '#features' },
      { label: 'Sales & CRM', href: '#features' },
      { label: 'Finance', href: '#features' },
      { label: 'Warranties', href: '#features' },
      { label: 'Reporting', href: '#platform' },
    ],
  },
  {
    label: 'Websites',
    href: '#websites',
    children: [
      { label: 'Bespoke Design', href: '#websites' },
      { label: 'Website Features', href: '#websites' },
      { label: 'Examples', href: '#websites' },
    ],
  },
  {
    label: 'Integrations',
    href: '#integrations',
    children: [
      { label: 'Marketplaces', href: '#integrations' },
      { label: 'Finance partners', href: '#integrations' },
    ],
  },
  { label: 'Pricing', href: '#demo' },
  {
    label: 'Resources',
    href: '#testimonial',
    children: [
      { label: 'Customer stories', href: '#testimonial' },
      { label: 'Contact', href: '#contact' },
    ],
  },
]
