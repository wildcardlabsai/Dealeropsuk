export type SubmitResult = 'sent' | 'not-configured' | 'error'

/**
 * Sends form data as JSON to the configured endpoint.
 * With no endpoint configured it resolves to 'not-configured' — the UI must then
 * tell the visitor plainly that nothing was sent.
 */
export async function submitForm(endpoint: string, data: Record<string, unknown>): Promise<SubmitResult> {
  if (!endpoint) return 'not-configured'
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString(), page: window.location.pathname }),
    })
    return res.ok ? 'sent' : 'error'
  } catch {
    return 'error'
  }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
export const isPhone = (v: string) => /^[+()\d\s-]{7,20}$/.test(v.trim())
export const isUrl = (v: string) => /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v.trim())
