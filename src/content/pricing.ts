/**
 * Illustrative package structure. Commercial pricing has NOT been finalised:
 * no prices are shown and all packages are subject to final configuration.
 */

export const pricingNote = 'Packages are illustrative and subject to final commercial configuration.'

export const pricingFactors = [
  { title: 'Number of vehicles', text: 'The size of the stock you manage and advertise.' },
  { title: 'DMS functionality', text: 'Which modules your dealership needs day to day.' },
  { title: 'Website requirements', text: 'Whether you need a bespoke website and how much design work it involves.' },
  { title: 'Number of locations', text: 'Single-site dealers and groups have different needs.' },
  { title: 'Integration requirements', text: 'The advertising, finance and business tools you want to connect.' },
  { title: 'Additional services', text: 'Onboarding, data migration and other support you may want.' },
]

export type Package = {
  name: string
  summary: string
  idealFor: string
  highlight?: boolean
}

export const packages: Package[] = [
  {
    name: 'Essential',
    summary: 'For independent dealers looking to organise their stock and daily operations.',
    idealFor: 'Smaller dealerships moving away from spreadsheets and paper.',
  },
  {
    name: 'Professional',
    summary: 'For dealerships wanting connected stock management, customer management and sales workflows.',
    idealFor: 'Growing dealerships handling regular enquiries and sales.',
    highlight: true,
  },
  {
    name: 'Complete',
    summary: 'For dealerships wanting a broader connected platform, bespoke website and additional services.',
    idealFor: 'Dealers who want DealerSuite across the whole business.',
  },
]

/** true = included, false = not included, string = note (e.g. 'Optional'). */
export type Cell = boolean | string

export const comparison: { group: string; rows: { label: string; values: [Cell, Cell, Cell] }[] }[] = [
  {
    group: 'Stock',
    rows: [
      { label: 'Central vehicle records', values: [true, true, true] },
      { label: 'Photographs and specifications', values: [true, true, true] },
      { label: 'Purchase and preparation costs', values: [true, true, true] },
      { label: 'StockSync advertising management', values: ['Optional', true, true] },
    ],
  },
  {
    group: 'Customers & sales',
    rows: [
      { label: 'Enquiry management', values: [true, true, true] },
      { label: 'Customer records', values: [true, true, true] },
      { label: 'Appointments and test drives', values: [false, true, true] },
      { label: 'Sales pipeline and deals', values: [false, true, true] },
    ],
  },
  {
    group: 'Finance & warranties',
    rows: [
      { label: 'Finance calculators', values: ['Optional', true, true] },
      { label: 'Warranty Manager', values: ['Optional', 'Optional', true] },
      { label: 'CRA Shield (in development)', values: ['Optional', 'Optional', true] },
    ],
  },
  {
    group: 'Website & reporting',
    rows: [
      { label: 'Bespoke dealership website', values: ['Optional', 'Optional', true] },
      { label: 'Reporting & insights', values: ['Core reports', true, true] },
      { label: 'Multiple locations', values: [false, 'Optional', 'Optional'] },
      { label: 'Onboarding support', values: [true, true, true] },
    ],
  },
]
