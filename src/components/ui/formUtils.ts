import { forms } from '../../config/site'

export type SubmitResult = 'sent' | 'not-configured' | 'error'

/** Name of the hidden anti-spam field. Real visitors never fill it in. */
export const HONEYPOT = 'company_url'

/**
 * Sends form data as JSON to the configured endpoint.
 *
 * - No endpoint configured → 'not-configured' (nothing is sent; the UI must say so).
 * - 2xx response → 'sent'. Anything else, a network failure or a timeout → 'error'.
 *
 * The honeypot value is passed through as `_honeypot` so the receiving service can
 * discard spam; the browser never pretends a submission succeeded.
 */
export async function submitForm(endpoint: string, data: Record<string, unknown>): Promise<SubmitResult> {
  if (!endpoint) return 'not-configured'
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), forms.timeoutMs)
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString(), page: window.location.pathname }),
      signal: controller.signal,
    })
    return res.ok ? 'sent' : 'error'
  } catch {
    return 'error'
  } finally {
    clearTimeout(timer)
  }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
export const isPhone = (v: string) => /^[+()\d\s-]{7,20}$/.test(v.trim()) && v.replace(/\D/g, '').length >= 7
export const isUrl = (v: string) => /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v.trim())
