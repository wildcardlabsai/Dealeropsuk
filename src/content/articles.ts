/**
 * Resource articles. Add a new object to publish a new article at
 * /resources/<slug>. Keep content practical; avoid statistics or regulatory
 * advice that has not been sourced and checked.
 */

export type ArticleBlock = { heading: string; paragraphs: string[]; list?: string[] }

export type Article = {
  slug: string
  title: string
  description: string
  category: string
  readTime: string
  image: string
  imageAlt: string
  intro: string
  blocks: ArticleBlock[]
}

export const articles: Article[] = [
  {
    slug: 'getting-started-with-dealership-software',
    title: 'Getting started with dealership software',
    description:
      'A practical guide for independent car dealers moving from spreadsheets and paper to dealership management software.',
    category: 'Guides',
    readTime: '6 min read',
    image: '/images/article-garage.webp',
    imageAlt: 'A white car parked in a garage lit with red and blue light',
    intro:
      'Moving to dealership software is less about technology and more about deciding how you want your business to run. Taking time over a few early decisions makes the change far smoother.',
    blocks: [
      {
        heading: 'Start with the problems you want to solve',
        paragraphs: [
          'Before comparing systems, write down where time is lost today. Perhaps vehicle costs are tracked in one place and prices in another, enquiries are missed when the person who took them is away, or nobody is quite sure how much profit last month produced.',
          'A clear list of problems helps you judge any software on whether it actually fixes them, rather than on the length of its feature list.',
        ],
      },
      {
        heading: 'Map how a vehicle moves through your business',
        paragraphs: [
          'Follow a typical vehicle from purchase to handover. Note each step, who is involved and what information is needed. This becomes the backbone of how you configure your new system.',
        ],
        list: [
          'Buying and collecting the vehicle',
          'Preparation, repairs and valeting',
          'Photography, pricing and advertising',
          'Enquiries, viewings and test drives',
          'Agreeing the deal, finance and paperwork',
          'Handover, warranty and aftercare',
        ],
      },
      {
        heading: 'Get your data ready',
        paragraphs: [
          'Gather your current stock list, customer records and any cost information. It does not need to be perfect, but knowing what you have — and where it lives — makes the move into new software much easier.',
        ],
      },
      {
        heading: 'Bring your team along',
        paragraphs: [
          'Software only helps if people use it. Involve the people who will use the system every day, agree how things will be done and set a date from which the new system becomes the single source of truth.',
        ],
      },
      {
        heading: 'Change in stages',
        paragraphs: [
          'You do not have to switch everything on at once. Many dealers start with stock management and enquiries, then add website, warranties and reporting once the basics are part of everyday routine.',
        ],
      },
    ],
  },
  {
    slug: 'managing-vehicle-stock-effectively',
    title: 'Managing vehicle stock effectively',
    description: 'How independent dealers can keep better control of vehicle records, preparation costs, pricing and stock age.',
    category: 'Stock',
    readTime: '5 min read',
    image: '/images/article-r8.webp',
    imageAlt: 'A grey sports car on a winding road through hills',
    intro:
      'Stock is usually a dealership’s biggest investment. Knowing exactly what you have, what it has cost and how long it has been waiting is the foundation of a healthy business.',
    blocks: [
      {
        heading: 'Keep one record per vehicle',
        paragraphs: [
          'When information is copied between spreadsheets, notebooks and advertising sites, it drifts out of date. A single record for each vehicle — holding its specification, photographs, costs and status — means everyone works from the same facts.',
        ],
      },
      {
        heading: 'Record every cost as it happens',
        paragraphs: [
          'Preparation costs add up quickly: tyres, bodywork, servicing, MOT work and valeting. Logging them against the vehicle as they occur gives you a true picture of what each car has cost before you set a price.',
        ],
      },
      {
        heading: 'Watch the age of your stock',
        paragraphs: [
          'Vehicles that sit for a long time tie up money and space. Reviewing stock by age each week helps you spot slow movers early and decide whether to reprice, re-advertise or move them on.',
        ],
      },
      {
        heading: 'Use clear statuses',
        paragraphs: ['Simple, consistent statuses make it obvious where every vehicle is.'],
        list: ['In preparation', 'On sale', 'Reserved', 'Sold', 'Delivered'],
      },
      {
        heading: 'Review profit per vehicle',
        paragraphs: [
          'Looking back at the margin on each vehicle sold shows which purchases worked well and which did not — information that should shape the next buying decision.',
        ],
      },
    ],
  },
  {
    slug: 'improving-enquiry-management',
    title: 'Improving enquiry management',
    description: 'Practical steps to make sure every customer enquiry is answered, followed up and given the best chance of becoming a sale.',
    category: 'Sales',
    readTime: '5 min read',
    image: '/images/article-camaro.webp',
    imageAlt: 'A blue coupé parked on a desert track at sunset',
    intro:
      'Every enquiry represents a customer who is interested in one of your vehicles. How quickly and consistently you respond has a real effect on whether that interest becomes a sale.',
    blocks: [
      {
        heading: 'Bring every enquiry into one place',
        paragraphs: [
          'Enquiries arrive through your website, phone calls, emails, social media and walk-ins. When each channel is handled separately, some will be missed. Collecting them in one list, linked to the vehicle of interest, makes it clear what needs attention.',
        ],
      },
      {
        heading: 'Agree who responds and how',
        paragraphs: [
          'Decide who is responsible for each enquiry and what a good first response looks like. Simple, consistent replies that answer the customer’s question and suggest a next step work well.',
        ],
      },
      {
        heading: 'Follow up deliberately',
        paragraphs: [
          'Many customers do not buy on the first contact. Setting a follow-up reminder against each live enquiry stops promising conversations from quietly going cold.',
        ],
      },
      {
        heading: 'Keep a record of conversations',
        paragraphs: [
          'Notes of calls, messages and visits help anyone in the team pick up a conversation where it left off, which customers notice and appreciate.',
        ],
      },
      {
        heading: 'Learn from the results',
        paragraphs: [
          'Over time, look at how many enquiries lead to appointments and sales, and which sources produce the best customers. Use what you learn to decide where to focus your advertising and your team’s time.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-dealership-profitability',
    title: 'Understanding dealership profitability',
    description: 'A plain-English look at the numbers that show whether an independent car dealership is making money.',
    category: 'Business',
    readTime: '6 min read',
    image: '/images/article-mustang.webp',
    imageAlt: 'A black muscle car parked in evening sunlight',
    intro:
      'Turnover shows how busy a dealership is; profit shows whether it is working. Understanding a handful of measures helps you see where money is made and where it leaks away.',
    blocks: [
      {
        heading: 'Gross profit per vehicle',
        paragraphs: [
          'Start with the difference between the selling price and the total cost of the vehicle — not just what you paid for it, but every preparation cost along the way. Without those costs, margins can look healthier than they are.',
        ],
      },
      {
        heading: 'The cost of time',
        paragraphs: [
          'A vehicle that takes months to sell ties up money that could have bought other stock. Looking at profit alongside how long each vehicle took to sell gives a more complete picture than margin alone.',
        ],
      },
      {
        heading: 'Additional income',
        paragraphs: [
          'Warranties, part-exchanges and other products can contribute to the overall result of a sale. Recording them alongside the vehicle sale shows the true value of each deal. Make sure any products you offer are described accurately and handled in line with your obligations.',
        ],
      },
      {
        heading: 'Overheads',
        paragraphs: [
          'Rent, staff, advertising, software and utilities all need to be covered before the business is truly profitable. Knowing your monthly overheads tells you how many sales, at what margin, you need each month.',
        ],
      },
      {
        heading: 'Review regularly',
        paragraphs: [
          'A monthly review of sales, profit, stock age and overheads helps you spot trends early. If the numbers are hard to produce, that is a sign your records need to be brought together. For financial or tax advice specific to your business, speak to a qualified accountant.',
        ],
      },
    ],
  },
  {
    slug: 'creating-a-better-online-presence',
    title: 'Creating a better online presence',
    description: 'How independent dealers can make their website and online listings work harder to build trust and generate enquiries.',
    category: 'Websites',
    readTime: '5 min read',
    image: '/images/site-premium.webp',
    imageAlt: 'A grey Mercedes-AMG coupé parked on an open road',
    intro:
      'For most buyers, the first visit to your dealership happens online. Your website and listings are where they decide whether you are a business they want to deal with.',
    blocks: [
      {
        heading: 'Make your website feel like your business',
        paragraphs: [
          'Customers buy from people they trust. A website that reflects your dealership — your story, your premises, the type of vehicles you specialise in — stands out from listings that all look the same.',
        ],
      },
      {
        heading: 'Keep stock accurate',
        paragraphs: [
          'Few things frustrate a buyer more than enquiring about a car that has already sold. A website that draws stock from the same records you use to run the business stays accurate without extra work.',
        ],
      },
      {
        heading: 'Invest in photographs and descriptions',
        paragraphs: ['Good, consistent photography and honest, detailed descriptions answer questions before they are asked.'],
        list: [
          'Shoot vehicles in the same location and lighting',
          'Include interior, boot, tyres and any imperfections',
          'Describe specification, history and preparation clearly',
        ],
      },
      {
        heading: 'Make it easy to get in touch',
        paragraphs: [
          'Put contact options and enquiry forms where customers expect them, especially on vehicle pages and on mobile, where many people browse.',
        ],
      },
      {
        heading: 'Build for search engines and people',
        paragraphs: [
          'Clear page titles, fast pages, mobile-friendly layouts and useful content help search engines understand your site. There are no guaranteed shortcuts to rankings, but a well-built website gives you the best foundation.',
        ],
      },
    ],
  },
]

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug)
