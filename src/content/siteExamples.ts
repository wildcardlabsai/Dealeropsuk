/** Fictional dealerships used for the example website designs. */
export type SiteKey = 'premium' | 'traditional' | 'performance'

export const siteExamples: { key: SiteKey; name: string; style: string; text: string }[] = [
  {
    key: 'premium',
    name: 'Ashford & Lane',
    style: 'Premium automotive dealership',
    text: 'An understated, editorial design with serif typography, generous imagery and a curated collection.',
  },
  {
    key: 'traditional',
    name: 'Oakwood Motors',
    style: 'Traditional independent used car dealer',
    text: 'A friendly, practical layout that puts vehicle search, trust signals and contact details first.',
  },
  {
    key: 'performance',
    name: 'Apex Performance',
    style: 'Modern performance and prestige specialist',
    text: 'A bold, high-contrast design with angled layouts and a focus on striking vehicle photography.',
  },
]
