import { Brush, Building, Car, Code, Globe, Link2, Message, Mobile, Pound, Rocket, Search, Settings } from '../components/Icons'

/** Bespoke website capabilities (homepage and /websites). */
export const websiteFeatures = [
  { icon: Brush, title: 'Bespoke visual design', text: 'Designed around your brand, not a recoloured template.' },
  { icon: Globe, title: 'Custom domain support', text: 'Designed to run on your own dealership domain.' },
  { icon: Mobile, title: 'Responsive mobile design', text: 'Built to work properly on phones, tablets and desktops.' },
  { icon: Car, title: 'Live stock integration', text: 'Listings designed to come from the vehicles you manage in DealerSuite.' },
  { icon: Search, title: 'Vehicle search and listings', text: 'Search, filter and detailed vehicle pages for buyers.' },
  { icon: Message, title: 'Enquiry forms', text: 'Enquiries are designed to flow straight into your CRM.' },
  { icon: Pound, title: 'Finance information', text: 'Finance content and supported calculators where configured.' },
  { icon: Code, title: 'SEO-friendly structure', text: 'Clean pages, sensible URLs and fast-loading layouts.' },
]

/** Onboarding steps. No timescales are promised. */
export const onboardingSteps = [
  {
    icon: Building,
    title: 'Tell us about your dealership',
    text: 'We start with a conversation about how you work today: your stock, your team, the software you use and what you want to improve.',
  },
  {
    icon: Settings,
    title: 'Configure your platform',
    text: 'We work with you to configure DealerSuite around your dealership — such as stock details, sales processes, finance information and warranty products.',
  },
  {
    icon: Link2,
    title: 'Connect your website and integrations',
    text: 'Your bespoke website is designed and connected, along with any supported integrations that are right for your business.',
  },
  {
    icon: Rocket,
    title: 'Get up and running',
    text: 'Your team starts using DealerSuite day to day, with guidance on getting the most from the platform as you settle in.',
  },
]
