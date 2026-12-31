/**
 * Integration directory — edit here to update the website.
 *
 * STATUS RULES
 *  available       – working today for DealerSuite customers (verify before setting)
 *  in-development  – actively being built
 *  planned         – on the roadmap, not yet started
 *  enquire         – status not confirmed; discussed case by case
 *
 * Every entry is currently 'enquire' because no integration has yet been
 * confirmed as live. Change a status here and it updates everywhere: the
 * integrations directory, the homepage strip and the StockSync page.
 *
 * Third-party names are shown as plain text, not official logos. Nothing here
 * implies a commercial partnership, API approval or endorsement. Only change a
 * status once it has been confirmed.
 */

export type IntegrationStatus = 'available' | 'in-development' | 'planned' | 'enquire'
export type IntegrationCategory = 'advertising' | 'finance' | 'business' | 'website'

export const statusLabels: Record<IntegrationStatus, string> = {
  available: 'Available',
  'in-development': 'In development',
  planned: 'Planned',
  enquire: 'Enquire',
}

export const statusDescriptions: Record<IntegrationStatus, string> = {
  available: 'Working today for DealerSuite customers.',
  'in-development': 'Currently being built.',
  planned: 'On our roadmap but not yet in development.',
  enquire: 'Not yet confirmed — ask us about your requirements.',
}

export const categories: { key: IntegrationCategory; label: string; text: string }[] = [
  {
    key: 'advertising',
    label: 'Vehicle Advertising',
    text: 'Marketplaces and classified sites where dealers advertise their stock.',
  },
  { key: 'finance', label: 'Finance', text: 'Finance brokers, lenders and finance technology providers.' },
  { key: 'business', label: 'Business Tools', text: 'Accounting, payments, documents and other operational tools.' },
  { key: 'website', label: 'Website Connections', text: 'Domains, analytics, enquiries and other website services.' },
]

export type Integration = {
  name: string
  category: IntegrationCategory
  text: string
  status: IntegrationStatus
}

export const integrations: Integration[] = [
  // Vehicle advertising
  { name: 'Auto Trader', category: 'advertising', text: 'Publishing stock to the UK’s largest vehicle marketplace.', status: 'enquire' },
  { name: 'Motors.co.uk', category: 'advertising', text: 'Advertising stock on the Motors.co.uk marketplace.', status: 'enquire' },
  { name: 'CarGurus', category: 'advertising', text: 'Listing vehicles on the CarGurus marketplace.', status: 'enquire' },
  { name: 'eBay Motors', category: 'advertising', text: 'Advertising vehicles through eBay’s motors listings.', status: 'enquire' },
  { name: 'Motorway', category: 'advertising', text: 'Vehicle sourcing via the Motorway dealer platform.', status: 'enquire' },
  { name: 'Other marketplaces', category: 'advertising', text: 'Tell us where you advertise and we’ll discuss what is possible.', status: 'enquire' },

  // Finance
  { name: 'Evolution Funding', category: 'finance', text: 'Motor finance brokerage for dealer customers.', status: 'enquire' },
  { name: 'iVendi', category: 'finance', text: 'Finance technology for online vehicle retailing.', status: 'enquire' },
  { name: 'Finance brokers', category: 'finance', text: 'Handoffs to the broker your dealership already works with.', status: 'enquire' },
  { name: 'Lenders', category: 'finance', text: 'Connections to lenders where an integration route exists.', status: 'enquire' },

  // Business tools
  { name: 'Accounting software', category: 'business', text: 'Sharing sales and cost information with your accounts package.', status: 'enquire' },
  { name: 'Payments', category: 'business', text: 'Taking deposits and payments from customers.', status: 'enquire' },
  { name: 'Document signing', category: 'business', text: 'Electronic signatures for sales and warranty documents.', status: 'enquire' },
  { name: 'Vehicle data lookups', category: 'business', text: 'Retrieving vehicle details from a registration.', status: 'enquire' },

  // Website connections
  { name: 'DealerSuite stock feed', category: 'website', text: 'Your DealerSuite website is designed to display stock from your vehicle records.', status: 'enquire' },
  { name: 'Custom domains', category: 'website', text: 'Running your DealerSuite website on your own dealership domain name.', status: 'enquire' },
  { name: 'Website enquiry forms', category: 'website', text: 'Website enquiries designed to be routed into the DealerSuite CRM.', status: 'enquire' },
  { name: 'Website analytics', category: 'website', text: 'Connecting analytics tools such as Google Analytics.', status: 'enquire' },
]

/** Names shown in the homepage strip (must match `name` above). */
export const featuredIntegrations = ['Auto Trader', 'Motorway', 'Evolution Funding', 'iVendi']

export const integrationByName = (name: string) => integrations.find((i) => i.name === name)
