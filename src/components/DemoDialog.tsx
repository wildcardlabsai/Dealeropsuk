import { useEffect, useRef, useState, type FormEvent } from 'react'
import { contact, demoRequestEndpoint } from '../config/site'
import { Close } from './Icons'
import './DemoDialog.css'

import { OPEN_DEMO_EVENT as EVENT } from './demo'

type Fields = { name: string; dealership: string; email: string; phone: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = { kind: 'idle' | 'sending' | 'sent' | 'email' | 'error'; text?: string }

const empty: Fields = { name: '', dealership: '', email: '', phone: '', message: '' }

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (!f.name.trim()) e.name = 'Please enter your name.'
  if (!f.dealership.trim()) e.dealership = 'Please enter your dealership name.'
  if (!f.email.trim()) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.phone.trim() && !/^[+()\d\s-]{7,20}$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone number.'
  return e
}

export default function DemoDialog() {
  const ref = useRef<HTMLDialogElement>(null)
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  useEffect(() => {
    const open = () => {
      setStatus({ kind: 'idle' })
      ref.current?.showModal()
    }
    window.addEventListener(EVENT, open)
    if (window.location.hash === '#book-demo') open()
    return () => window.removeEventListener(EVENT, open)
  }, [])

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      ref.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    if (demoRequestEndpoint) {
      setStatus({ kind: 'sending' })
      try {
        const res = await fetch(demoRequestEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(fields),
        })
        if (!res.ok) throw new Error(String(res.status))
        setStatus({ kind: 'sent' })
        setFields(empty)
      } catch {
        setStatus({ kind: 'error', text: `Sorry, something went wrong. Please email us at ${contact.email}.` })
      }
      return
    }

    // No backend configured: prepare an email instead and say so plainly.
    const body = [
      `Name: ${fields.name}`,
      `Dealership: ${fields.dealership}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone || '-'}`,
      '',
      fields.message,
    ].join('\n')
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('DealerOps demo request')}&body=${encodeURIComponent(body)}`
    setStatus({ kind: 'email' })
  }

  const field = (k: keyof Fields, label: string, type = 'text', opts: { optional?: boolean; auto?: string } = {}) => (
    <label className="demo__field">
      <span>
        {label}
        {opts.optional && <em> (optional)</em>}
      </span>
      <input
        name={k}
        type={type}
        value={fields[k]}
        onChange={set(k)}
        autoComplete={opts.auto}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `err-${k}` : undefined}
      />
      {errors[k] && (
        <small id={`err-${k}`} className="demo__error">
          {errors[k]}
        </small>
      )}
    </label>
  )

  return (
    <dialog
      ref={ref}
      className="demo"
      aria-labelledby="demo-title"
      onClick={(e) => e.target === ref.current && ref.current?.close()}
    >
      <div className="demo__panel">
        <button type="button" className="demo__close" aria-label="Close" onClick={() => ref.current?.close()}>
          <Close />
        </button>
        <h2 id="demo-title">Book a DealerOps demo</h2>
        <p className="demo__intro">Tell us a little about your dealership and we’ll arrange a no-obligation walkthrough.</p>

        {status.kind === 'sent' ? (
          <p className="demo__status demo__status--ok" role="status">
            Thank you — your request has been received. We’ll be in touch shortly.
          </p>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="demo__grid">
              {field('name', 'Your name', 'text', { auto: 'name' })}
              {field('dealership', 'Dealership', 'text', { auto: 'organization' })}
              {field('email', 'Email', 'email', { auto: 'email' })}
              {field('phone', 'Phone', 'tel', { optional: true, auto: 'tel' })}
            </div>
            <label className="demo__field">
              <span>
                Anything we should know? <em>(optional)</em>
              </span>
              <textarea name="message" rows={3} value={fields.message} onChange={set('message')} />
            </label>
            {status.kind === 'email' && (
              <p className="demo__status" role="status">
                Online booking isn’t connected yet, so your request has <strong>not</strong> been sent automatically. We’ve
                opened an email to {contact.email} with your details — please press send in your email app.
              </p>
            )}
            {status.kind === 'error' && (
              <p className="demo__status demo__status--err" role="alert">
                {status.text}
              </p>
            )}
            <button type="submit" className="btn btn--primary demo__submit" disabled={status.kind === 'sending'}>
              {status.kind === 'sending' ? 'Sending…' : 'Request my demo'}
            </button>
          </form>
        )}
      </div>
    </dialog>
  )
}
