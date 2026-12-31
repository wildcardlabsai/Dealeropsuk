/**
 * Fictional dealerships used for the example website designs.
 * None of these businesses exist; every page that shows them says so.
 */
export type SiteKey = 'premium' | 'traditional' | 'performance'

export type SiteExample = {
  key: SiteKey
  name: string
  style: string
  text: string
  /** Who this kind of design suits. */
  suits: string
  design: { label: string; value: string }[]
  priorities: string[]
}

export const siteExamples: SiteExample[] = [
  {
    key: 'premium',
    name: 'Ashford & Lane',
    style: 'Premium automotive dealership',
    text: 'An understated, editorial design with serif typography, generous imagery and a curated collection.',
    suits: 'Dealers selling a smaller number of high-value vehicles, where presentation and reputation matter as much as price.',
    design: [
      { label: 'Typography', value: 'Classic serif headings with spaced capitals for navigation' },
      { label: 'Palette', value: 'Near-black with warm gold accents' },
      { label: 'Layout', value: 'Centred, magazine-style hero with a curated collection strip' },
      { label: 'Tone', value: 'Calm, confident and personal' },
    ],
    priorities: ['Large, atmospheric photography', 'A short, curated collection rather than long lists', 'Appointments and personal service'],
  },
  {
    key: 'traditional',
    name: 'Oakwood Motors',
    style: 'Traditional independent used car dealer',
    text: 'A friendly, practical layout that puts vehicle search, trust signals and contact details first.',
    suits: 'Local forecourts with a broad range of everyday used cars, where buyers want to search quickly and feel reassured.',
    design: [
      { label: 'Typography', value: 'Clear, rounded sans-serif built for easy scanning' },
      { label: 'Palette', value: 'Fresh greens and white with a friendly, local feel' },
      { label: 'Layout', value: 'Search-first hero, stock cards and trust points up front' },
      { label: 'Tone', value: 'Approachable, helpful and straightforward' },
    ],
    priorities: ['Vehicle search on the first screen', 'Trust signals such as reviews, warranties and opening hours', 'Phone and directions always within reach'],
  },
  {
    key: 'performance',
    name: 'Apex Performance',
    style: 'Modern performance and prestige specialist',
    text: 'A bold, high-contrast design with angled layouts and a focus on striking vehicle photography.',
    suits: 'Specialists in performance and prestige cars who want their website to feel as dramatic as the vehicles they sell.',
    design: [
      { label: 'Typography', value: 'Heavy, italic uppercase headlines' },
      { label: 'Palette', value: 'Black with racing red highlights' },
      { label: 'Layout', value: 'Angled image crops and a “latest arrivals” rail' },
      { label: 'Tone', value: 'Energetic, bold and enthusiast-led' },
    ],
    priorities: ['Dramatic full-width imagery', 'New arrivals featured prominently', 'Specification-led vehicle pages'],
  },
]

export const siteExampleByKey = (key: string) => siteExamples.find((s) => s.key === key)
