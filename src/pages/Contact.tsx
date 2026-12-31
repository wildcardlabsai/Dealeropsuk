import { useEffect, useState, type FormEvent, useRef } from 'react'
import PageHero from '../components/ui/PageHero'
import { Field } from '../components/ui/form'
import { isEmail, isPhone, submitForm, type SubmitResult } from '../components/ui/formUtils'
import { Honeypot, NotConnectedNotice } from '../components/ui/FormDelivery'
import SubmitOutcome from '../components/ui/SubmitOutcome'
import { Link } from '../router/router'
import { contact, forms } from '../config/site'
import { enquiryTypes, stockSizes } from '../content/forms'
import { ArrowRight, Calendar, Mail, Phone, Pin, Message } from '../components/Icons'
import './pages.css'
import './FormPage.css'


const enquiryParam: Record<string, string> = {
  general: 'General enquiry',
  demo: 'DMS demonstration',
  website: 'Bespoke website',
  integrations: 'Integrations',
  support: 'Existing customer support',
}

const empty = { name: '', dealership: '', email: '', phone: '', enquiry: '', stock: '', message: '' }
type Values = typeof empty

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.dealership.trim()) e.dealership = 'Please enter your dealership name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!isEmail(v.email)) e.email = 'Please enter a valid email address.'
  if (v.phone.trim() && !isPhone(v.phone)) e.phone = 'Please enter a valid telephone number.'
  if (!v.enquiry) e.enquiry = 'Please choose an enquiry type.'
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).'
  return e
}

export default function Contact() {
  const [values, setValues] = useState<Values>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({})
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<SubmitResult | null>(null)
  const honeypot = useRef('')

  // Pre-select the enquiry type from ?enquiry= after hydration (the prerendered HTML has no query string).
  useEffect(() => {
    const preset = enquiryParam[new URLSearchParams(window.location.search).get('enquiry') || '']
    // oxlint-disable-next-line react/set-state-in-effect
    if (preset) setValues((v) => ({ ...v, enquiry: preset }))
  }, [])

  const change = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name as keyof Values]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const e = validate(values)
    setErrors(e)
    setResult(null)
    const first = Object.keys(e)[0]
    if (first) {
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    setBusy(true)
    const r = await submitForm(forms.contactEndpoint, { ...{ form: 'contact', ...values }, _honeypot: honeypot.current })
    setBusy(false)
    setResult(r)
    if (r === 'sent') setValues(empty)
  }

  return (
    <>
      <PageHero
        layout="text"
        crumbs={[{ label: 'Contact' }]}
        eyebrow="Contact DealerSuite"
        title={
          <>
            Let’s talk about <em>your dealership.</em>
          </>
        }
        lead="Whether you’re looking for a new dealership management system, a bespoke website or a more connected way to run your business, we’d love to hear from you."
      />

      <section className="section section--pale fp-section">
        <div className="wrap fp-layout">
          <div className="fp-card">
            <h2 className="fp-card__title">Send us a message</h2>
            <p className="fp-card__intro">Fields marked * are required.</p>
            <NotConnectedNotice endpoint={forms.contactEndpoint} />
            <form noValidate onSubmit={submit} aria-describedby="contact-privacy">
              <div className="form-grid">
                <Field name="name" label="Your name" value={values.name} onChange={change} error={errors.name} required autoComplete="name" />
                <Field
                  name="dealership"
                  label="Dealership name"
                  value={values.dealership}
                  onChange={change}
                  error={errors.dealership}
                  required
                  autoComplete="organization"
                />
                <Field name="email" label="Email address" type="email" value={values.email} onChange={change} error={errors.email} required autoComplete="email" />
                <Field name="phone" label="Telephone" type="tel" value={values.phone} onChange={change} error={errors.phone} autoComplete="tel" />
                <Field name="enquiry" label="Enquiry type" value={values.enquiry} onChange={change} error={errors.enquiry} required options={enquiryTypes} />
                <Field name="stock" label="Approximate vehicle stock" value={values.stock} onChange={change} options={stockSizes} />
                <Field name="message" label="Message" value={values.message} onChange={change} error={errors.message} required multiline wide />
              </div>
              <Honeypot onChange={(val) => (honeypot.current = val)} />
              <div className="form-actions">
                <button type="submit" className="btn btn--primary" disabled={busy}>
                  {busy ? 'Sending…' : 'Send Message'} {!busy && <ArrowRight />}
                </button>
                <p id="contact-privacy" className="fp-privacy">
                  We’ll only use these details to respond to your enquiry.
                </p>
              </div>
              <div aria-live="polite">
                <SubmitOutcome result={result} sentText="We’ll be in touch about your enquiry." />
              </div>
            </form>
          </div>

          <aside className="fp-aside">
            <div className="fp-aside__block fp-aside__block--dark">
              <Calendar />
              <h2>Want to see the platform?</h2>
              <p>Book a personalised demonstration and we’ll show you the parts of DealerSuite that matter to your dealership.</p>
              <Link to="/book-a-demo" className="btn btn--primary">
                Book a Demo <ArrowRight />
              </Link>
            </div>
            <div className="fp-aside__block">
              <Message />
              <h2>Other ways to reach us</h2>
              <ul className="fp-contact">
                {contact.phone && (
                  <li>
                    <Phone /> <a href={contact.phoneHref || `tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
                  </li>
                )}
                {contact.email && (
                  <li>
                    <Mail /> <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </li>
                )}
                <li>
                  <Pin /> {contact.location}
                </li>
              </ul>
              {!contact.phone && !contact.email && <p>The contact form is the best way to get in touch with us.</p>}
            </div>
            <div className="fp-aside__block">
              <h2>Existing customer?</h2>
              <p>Choose “Existing customer support” as the enquiry type so your message reaches the right place.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
