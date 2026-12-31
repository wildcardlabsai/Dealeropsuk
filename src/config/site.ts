/**
 * Central, editable site configuration.
 * Anything that is unverified is left empty (and therefore hidden) or flagged.
 */

/** Public URL used for canonical links, Open Graph and the sitemap. */
export const siteUrl = 'https://dealeropsuk.vercel.app'
export const siteName = 'DealerSuite'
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

/** Customer login for the DealerSuite application. Empty = link to support enquiry instead. */
export const appLoginUrl = ''

/**
 * Form delivery. Each endpoint must accept a JSON POST (see README, "Form
 * delivery") and return a 2xx status only once the submission is stored or sent
 * on — e.g. your own API route, a CRM webhook or a form service.
 *
 * Set them as Vercel environment variables (VITE_CONTACT_FORM_ENDPOINT,
 * VITE_DEMO_FORM_ENDPOINT) and redeploy, or hard-code them here. While empty,
 * the forms validate input, say up front that online submission is not yet
 * switched on, and never report a submission as sent.
 */
export const forms = {
  contactEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() || '',
  demoEndpoint: import.meta.env.VITE_DEMO_FORM_ENDPOINT?.trim() || '',
  /** Milliseconds before a request is abandoned and reported as failed. */
  timeoutMs: 15000,
}

/** Shown under illustrative product screens. */
export const illustrativeNote = 'Illustrative interface with demonstration data'

/**
 * Shown on feature pages. Module copy describes intended capability; update
 * each module's `availability` in src/content/features.ts as features go live.
 */
export const productStatusNote =
  'Module pages describe what each part of DealerSuite is designed to do. Availability can vary by module and package, so we will confirm exactly what is available to your dealership during your demonstration.'
