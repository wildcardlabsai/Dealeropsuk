/**
 * DealerSuite product modules.
 * Copy describes what each module is designed to do. Where something is planned
 * rather than live, set `availability` so the page labels it honestly.
 */

export type ScreenKey = 'dashboard' | 'stock' | 'stocksync' | 'crm' | 'sales' | 'finance' | 'warranty' | 'reports' | 'cra'
export type IconKey = 'car' | 'broadcast' | 'users' | 'pound' | 'shield' | 'chart' | 'scale'

export type Feature = {
  slug: string
  name: string
  icon: IconKey
  /** One-line summary used on cards and menus. */
  short: string
  title: string
  lead: string
  metaTitle: string
  metaDescription: string
  screen: ScreenKey
  /** e.g. 'In development' — empty means no label is shown. */
  availability: string
  capabilities: { title: string; text: string }[]
  /** Editorial "why it matters" paragraphs. */
  story: { heading: string; paragraphs: string[] }
  workflow: string[]
}

export const features: Feature[] = [
  {
    slug: 'stock-management',
    name: 'Stock Management',
    icon: 'car',
    short: 'One central record for every vehicle, from purchase to sale.',
    title: 'Every vehicle, one complete record.',
    lead: 'Keep specifications, photographs, purchase details, preparation costs and pricing together, so everyone in the dealership is working from the same information.',
    metaTitle: 'Vehicle Stock Management for Independent Dealers',
    metaDescription:
      'DealerSuite Stock Management keeps specifications, photographs, purchase costs, preparation and pricing in one central vehicle record for independent car dealers.',
    screen: 'stock',
    availability: '',
    capabilities: [
      { title: 'Central vehicle records', text: 'A single record for each vehicle that the rest of the platform works from.' },
      { title: 'Vehicle specifications', text: 'Make, model, derivative, mileage, colour, fuel, transmission and key equipment.' },
      { title: 'Photographs', text: 'Upload, order and manage the images used on your website and adverts.' },
      { title: 'Purchase information', text: 'Record where and when a vehicle was bought and what you paid for it.' },
      { title: 'Preparation costs', text: 'Log valeting, repairs, MOT work and other costs against the vehicle.' },
      { title: 'Retail pricing', text: 'Set and adjust the advertised price with the full cost picture in view.' },
      { title: 'Stock status', text: 'Track vehicles through statuses such as in preparation, on sale, reserved and sold.' },
      { title: 'Vehicle history', text: 'See what has happened to a vehicle since it arrived at the dealership.' },
      { title: 'Vehicle profitability', text: 'Understand the margin on each vehicle once costs are taken into account.' },
    ],
    story: {
      heading: 'Why a single vehicle record matters',
      paragraphs: [
        'In many dealerships, vehicle information lives in several places: a spreadsheet for costs, a folder of photographs, an advertising portal and a notebook for preparation work. Every copy is another chance for something to be out of date.',
        'DealerSuite starts with one record per vehicle. Pricing, photographs and status are entered once and reused across your website, advertising and sales process, so changes only need to be made in one place.',
      ],
    },
    workflow: ['Vehicle acquired', 'Record created', 'Preparation logged', 'Priced and photographed', 'Ready to advertise'],
  },
  {
    slug: 'stocksync',
    name: 'StockSync',
    icon: 'broadcast',
    short: 'Manage where each vehicle is advertised from one place.',
    title: 'Advertise from one place.',
    lead: 'StockSync is the DealerSuite approach to centralised vehicle advertising: manage listing information once and control where each vehicle appears.',
    metaTitle: 'StockSync – Centralised Vehicle Advertising',
    metaDescription:
      'StockSync is the DealerSuite approach to centralised vehicle advertising: manage listings, publishing destinations, advertising status and stock updates from one place.',
    screen: 'stocksync',
    availability: '',
    capabilities: [
      { title: 'Advertising destinations', text: 'Choose which destinations each vehicle should be published to.' },
      { title: 'Listing information', text: 'Titles, descriptions, features and photographs prepared once from the vehicle record.' },
      { title: 'Channel-specific publishing', text: 'Adjust content where a destination needs something different.' },
      { title: 'Advertising status', text: 'See at a glance where each vehicle is live, pending or withdrawn.' },
      { title: 'Errors and monitoring', text: 'Surface publishing problems so they can be fixed rather than missed.' },
      { title: 'Stock status updates', text: 'When a vehicle is reserved or sold, its listings can be updated to match.' },
    ],
    story: {
      heading: 'Your website first, then the destinations you choose',
      paragraphs: [
        'Every DealerSuite website is designed to display stock directly from the vehicle record. Third-party marketplaces are a different matter: each requires its own agreement, data access and approval.',
        'We list the destinations StockSync is designed to work with on our integrations page, together with an honest status for each. Where a connection is not yet available, we will tell you during your demonstration rather than imply that it is.',
      ],
    },
    workflow: ['Vehicle ready', 'Listing prepared', 'Destinations selected', 'Published', 'Status kept in step'],
  },
  {
    slug: 'crm-sales',
    name: 'CRM & Sales',
    icon: 'users',
    short: 'Enquiries, customers, appointments and deals in one workflow.',
    title: 'From first enquiry to completed sale.',
    lead: 'Bring enquiries, customer records, follow-ups, appointments, test drives and deals into one connected sales workflow.',
    metaTitle: 'Dealership CRM & Sales Management',
    metaDescription:
      'DealerSuite CRM & Sales brings customer enquiries, records, follow-up tasks, appointments, test drives and deal management together for independent dealerships.',
    screen: 'crm',
    availability: '',
    capabilities: [
      { title: 'Customer enquiries', text: 'Enquiries from your website arrive in one inbox, linked to the vehicle.' },
      { title: 'Customer records', text: 'Contact details, vehicles of interest and history kept together.' },
      { title: 'Enquiry management', text: 'Assign enquiries, set their status and see what needs attention.' },
      { title: 'Follow-up tasks', text: 'Reminders so promising enquiries are not forgotten.' },
      { title: 'Appointments', text: 'Book viewings and collections against the customer and vehicle.' },
      { title: 'Test drives', text: 'Record test drives with the vehicle and customer involved.' },
      { title: 'Sales pipeline', text: 'See every live opportunity and where it sits in the process.' },
      { title: 'Deal management', text: 'Bring the vehicle, customer, part-exchange and price together.' },
      { title: 'Communication records', text: 'Keep notes of calls, emails and conversations in one timeline.' },
    ],
    story: {
      heading: 'Enquiries are only valuable if they are followed up',
      paragraphs: [
        'Enquiries arrive by phone, email, website forms and walk-ins, often to different people. Without one place to see them, it is easy for a good lead to go cold.',
        'DealerSuite links each enquiry to a customer and a vehicle, so your team can see what has been said, what happens next and which deals are close to completion.',
      ],
    },
    workflow: ['Enquiry received', 'Customer contacted', 'Appointment or test drive', 'Deal agreed', 'Sale completed'],
  },
  {
    slug: 'finance',
    name: 'Finance',
    icon: 'pound',
    short: 'Finance information and calculators on your website and in the DMS.',
    title: 'Finance information, presented clearly.',
    lead: 'Display configurable finance information on your website, run illustrative calculations in the DMS and connect with supported finance partners where an integration exists.',
    metaTitle: 'Finance Tools for Dealership Websites and DMS',
    metaDescription:
      'Finance tools in DealerSuite: configurable website finance calculators, DMS finance calculations and handoffs to supported finance partners. DealerSuite does not arrange regulated finance.',
    screen: 'finance',
    availability: '',
    capabilities: [
      { title: 'Website finance calculators', text: 'Let visitors explore illustrative monthly costs on your vehicle pages.' },
      { title: 'DMS finance calculations', text: 'Work through illustrative figures with a customer in the showroom.' },
      { title: 'Configurable finance information', text: 'Control the representative examples, wording and products you display.' },
      { title: 'Supported provider integrations', text: 'Connect with finance partners where an integration is available.' },
      { title: 'Application handoffs', text: 'Pass customers to your finance partner’s application process where supported.' },
      { title: 'Tracking where supported', text: 'Follow the progress of applications where the provider makes it available.' },
    ],
    story: {
      heading: 'Technology for presenting finance — not a lender or broker',
      paragraphs: [
        'DealerSuite provides software that helps dealerships display finance information and connect with their chosen finance partners. DealerSuite does not lend money, arrange or broker credit, and does not hold FCA authorisation to do so.',
        'Any finance figures produced by a calculator are illustrations only. Regulated finance must be arranged by appropriately authorised firms, and dealerships remain responsible for their own regulatory obligations, including how finance is promoted.',
      ],
    },
    workflow: ['Vehicle priced', 'Illustration shown', 'Customer interested', 'Handoff to partner', 'Progress tracked'],
  },
  {
    slug: 'warranty-manager',
    name: 'Warranty Manager',
    icon: 'shield',
    short: 'Create, issue and track dealer warranties and claims.',
    title: 'Your warranties, properly managed.',
    lead: 'Configure your own warranty packages, issue branded certificates linked to the customer and vehicle, and keep track of expiry dates and claims.',
    metaTitle: 'Warranty Manager for Car Dealers',
    metaDescription:
      'DealerSuite Warranty Manager helps dealers configure warranty packages, issue branded PDF certificates, track expiry dates, manage claims and keep third-party warranty records.',
    screen: 'warranty',
    availability: '',
    capabilities: [
      { title: 'Dealer-configured packages', text: 'Define the warranty products your dealership offers.' },
      { title: 'In-house templates', text: 'Reusable templates for your own in-house warranties.' },
      { title: 'Durations and mileage limits', text: 'Set the term, mileage cap and claim limits for each package.' },
      { title: 'Covered components and exclusions', text: 'Spell out exactly what is and is not included.' },
      { title: 'Automatic certificate creation', text: 'Certificates are created from the sale, customer and vehicle details.' },
      { title: 'Branded PDF certificates', text: 'Professional documents carrying your dealership’s branding.' },
      { title: 'Warranty references', text: 'Unique references to find any warranty quickly.' },
      { title: 'Customer and vehicle records', text: 'Each warranty is linked to the customer and the vehicle it covers.' },
      { title: 'Expiry tracking', text: 'See which warranties are active and which are coming to an end.' },
      { title: 'Claims management', text: 'Record claims, decisions and costs against the warranty.' },
      { title: 'Third-party record keeping', text: 'Keep a record of warranties provided by external companies too.' },
    ],
    story: {
      heading: 'Warranties deserve more than a paper form',
      paragraphs: [
        'Many independent dealers offer their own warranties, but the paperwork is often handwritten or copied from an old template, making it hard to know what was promised and when cover ends.',
        'Warranty Manager connects warranty records to the sale, the customer and the vehicle, so certificates are consistent, references are easy to find and claims are handled with the full history in view.',
      ],
    },
    workflow: ['Package configured', 'Vehicle sold', 'Certificate issued', 'Cover tracked', 'Claims recorded'],
  },
  {
    slug: 'cra-shield',
    name: 'CRA Shield',
    icon: 'scale',
    short: 'Understand where you and your customer stand under the Consumer Rights Act.',
    title: 'Know where you stand when a customer reports a fault.',
    lead: 'CRA Shield is a Consumer Rights Act helper for dealers. Enter a few details about the sale and the problem, and it sets out the likely position of both your dealership and your customer at that point in time.',
    metaTitle: 'CRA Shield – Consumer Rights Act Helper for Car Dealers',
    metaDescription:
      'CRA Shield helps independent car dealers understand their position and their customer’s rights under the Consumer Rights Act 2015 when a fault is reported. General guidance, not legal advice.',
    screen: 'cra',
    availability: 'In development',
    capabilities: [
      { title: 'Guided case checks', text: 'Answer simple questions about the sale, the customer and the fault.' },
      { title: 'Where the customer stands', text: 'A plain-English summary of the remedies the customer is likely to be entitled to.' },
      { title: 'Where you stand', text: 'Your likely position and options as the dealer at that stage.' },
      { title: 'Timeline awareness', text: 'Recognises the key stages: 30 days, six months and beyond.' },
      { title: 'Linked to the sale', text: 'Designed to use the sale date, vehicle and customer already held in DealerSuite.' },
      { title: 'Repair attempts tracked', text: 'Record repairs and replacements so the next stage is clear.' },
      { title: 'Case notes and records', text: 'Keep a dated record of reports, inspections, decisions and communication.' },
      { title: 'Suggested next steps', text: 'Practical prompts on what to check, record or ask for next.' },
      { title: 'Signposting', text: 'Clear prompts to take professional advice when a case needs it.' },
    ],
    story: {
      heading: 'Fault reports are stressful for both sides',
      paragraphs: [
        'When a customer comes back with a problem, the first question is usually “what do we have to do?” The answer depends on when the vehicle was bought, what has happened since and how it was sold — and getting it wrong can cost money or a good reputation.',
        'CRA Shield is designed to give dealers a clear, balanced starting point: the customer’s likely rights, your likely position and the sensible next steps. It provides general guidance, not legal advice, and it will point you towards professional advice when a case needs it.',
      ],
    },
    workflow: ['Fault reported', 'Details entered', 'Positions explained', 'Remedy agreed', 'Case recorded'],
  },
  {
    slug: 'reporting',
    name: 'Reporting & Insights',
    icon: 'chart',
    short: 'Understand stock, sales and profitability at a glance.',
    title: 'See how your dealership is really performing.',
    lead: 'Because stock, sales and costs live in the same platform, DealerSuite can turn everyday activity into clear reports on stock, profit and performance.',
    metaTitle: 'Dealership Reporting & Business Insights',
    metaDescription:
      'DealerSuite Reporting shows stock levels, stock ageing, vehicle profitability, sales performance, gross profit and enquiry conversion for independent dealerships.',
    screen: 'reports',
    availability: '',
    capabilities: [
      { title: 'Stock levels', text: 'How many vehicles you have, by status and type.' },
      { title: 'Stock ageing', text: 'How long vehicles have been in stock, so slow movers stand out.' },
      { title: 'Vehicle profitability', text: 'Margin per vehicle after purchase and preparation costs.' },
      { title: 'Sales performance', text: 'Vehicles sold across any period you choose.' },
      { title: 'Gross profit', text: 'Profit generated by sales over time.' },
      { title: 'Enquiry conversion', text: 'How many enquiries turn into appointments and sales.' },
      { title: 'Sales trends', text: 'Patterns across months and seasons.' },
      { title: 'Business performance', text: 'A summary view of the measures that matter to you.' },
    ],
    story: {
      heading: 'Reports built from the work you already do',
      paragraphs: [
        'Good decisions depend on reliable numbers, but pulling them together from several systems takes time that most independent dealers do not have.',
        'In DealerSuite, reporting draws on the same vehicle, enquiry and sales records your team uses every day, so the figures reflect what is actually happening in the business.',
      ],
    },
    workflow: ['Stock recorded', 'Costs logged', 'Sales completed', 'Data combined', 'Reports ready'],
  },
]

export const featureBySlug = (slug: string) => features.find((f) => f.slug === slug)
