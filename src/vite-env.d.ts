/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** JSON POST endpoint for the contact form (set in Vercel project settings). */
  readonly VITE_CONTACT_FORM_ENDPOINT?: string
  /** JSON POST endpoint for the Book a Demo form. */
  readonly VITE_DEMO_FORM_ENDPOINT?: string
}
