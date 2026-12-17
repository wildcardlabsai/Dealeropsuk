/**
 * Central, editable site configuration.
 * Anything that is unverified is left empty (and therefore hidden) or flagged.
 */

/** Public URL used for canonical links, Open Graph and the sitemap. */
export const siteUrl = 'https://dealeropsuk.vercel.app'
export const siteName = 'DealerOps'
export const defaultOgImage = '/og-image.jpg'

export const contact = {
  // Leave empty until genuine details are confirmed — empty values are not displayed.
  phone: '',
  phoneHref: '',
  email: '',
  location: 'United Kingdom',
}

export const social: Record<'linkedin' | 'youtube' | 'facebook' | 'instagram', string> = {
  // Add profile URLs once they exist. Empty entries are hidden.
  linkedin: '',
  youtube: '',
  facebook: '',
  instagram: '',
}

/** Customer login for the DealerOps application. Empty = link to support enquiry instead. */
export const appLoginUrl = ''

/**
 * Form delivery. Each endpoint should accept a JSON POST and return 2xx on success
 * (e.g. your own API route, a CRM webhook or a form service such as Formspree).
 * While empty, the forms validate input but clearly tell the visitor that the
 * submission has NOT been sent.
 */
export const forms = {
  contactEndpoint: '',
  demoEndpoint: '',
}

/** Shown under illustrative product screens. */
export const illustrativeNote = 'Illustrative interface with demonstration data'
