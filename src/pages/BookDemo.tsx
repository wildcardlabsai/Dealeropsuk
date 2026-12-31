import { useState, type FormEvent, useRef } from 'react'
import PageHero from '../components/ui/PageHero'
import { CheckboxGroup, Field } from '../components/ui/form'
import { isEmail, isPhone, isUrl, submitForm, type SubmitResult } from '../components/ui/formUtils'
import { Honeypot, NotConnectedNotice } from '../components/ui/FormDelivery'
import SubmitOutcome from '../components/ui/SubmitOutcome'
import { demoModules as modules, stockSizes } from '../content/forms'
import { forms } from '../config/site'
import { ArrowRight, Calendar, Check, Shield, Users } from '../components/Icons'
import './pages.css'
import './FormPage.css'

const assurances = [
  { icon: Check, title: 'No obligation.', text: 'A demonstration does not commit you to anything.' },
  { icon: Users, title: 'Tailored to you.', text: 'We focus on the parts of DealerSuite you tell us matter.' },
  { icon: Calendar, title: 'At a time that suits you.', text: 'We arrange the demo around your dealership.' },
  { icon: Shield, title: 'Your details stay with us.', text: 'Used only to arrange and follow up your demo.' },
]

const nextSteps = [
  { title: 'We review your request', text: 'We look at your dealership, stock size and the modules you’re interested in.' },
  { title: 'We get in touch', text: 'We contact you to arrange a convenient time and understand what you’d like to see.' },
  { title: 'Your demonstration', text: 'A walkthrough of DealerSuite focused on your dealership, with time for questions.' },
  { title: 'No obligation', text: 'Afterwards you decide whether DealerSuite is right for you. There’s no pressure to commit.' },
]

const empty = { name: '', dealership: '', email: '', phone: '', website: '', stock: '', software: '', info: '' }
type Values = typeof empty
type Errors = Partial<Record<keyof Values | 'modules', string>>

export default function BookDemo() {
  const [values, setValues] = useState<Values>(empty)
  const [chosen, setChosen] = useState<string[]>([])
  const [errors, setErrors] = useState<Errors>({})
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<SubmitResult | null>(null)
  const honeypot = useRef('')

  const change = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name as keyof Values]) setErrors((e) => ({ ...e, [name]: undefined }))
  }
  const toggle = (m: string) => {
    setChosen((c) => (c.includes(m) ? c.filter((x) => x !== m) : [...c, m]))
    setErrors((e) => ({ ...e, modules: undefined }))
  }

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const v = values
    const e: Errors = {}
    if (!v.name.trim()) e.name = 'Please enter your full name.'
    if (!v.dealership.trim()) e.dealership = 'Please enter your dealership name.'
    if (!v.email.trim()) e.email = 'Please enter your business email.'
    else if (!isEmail(v.email)) e.email = 'Please enter a valid email address.'
    if (!v.phone.trim()) e.phone = 'Please enter a telephone number.'
    else if (!isPhone(v.phone)) e.phone = 'Please enter a valid telephone number.'
    if (v.website.trim() && !isUrl(v.website)) e.website = 'Please enter a valid web address, e.g. www.yourdealership.co.uk'
    if (!v.stock) e.stock = 'Please choose your approximate stock size.'
    if (!chosen.length) e.modules = 'Please choose at least one area of interest.'
    setErrors(e)
    setResult(null)
    const first = Object.keys(e)[0]
    if (first) {
      const el = first === 'modules' ? document.querySelector<HTMLInputElement>('input[name="modules"]') : document.getElementById(`f-${first}`)
      el?.focus()
      return
    }
    setBusy(true)
    const r = await submitForm(forms.demoEndpoint, { ...{ form: 'demo', ...v, modules: chosen }, _honeypot: honeypot.current })
    setBusy(false)
    setResult(r)
    if (r === 'sent') {
      setValues(empty)
      setChosen([])
    }
  }

  return (
    <>
      <PageHero
        layout="text"
        crumbs={[{ label: 'Book a Demo' }]}
        eyebrow="Book a demonstration"
        title={
          <>
            See what DealerSuite could do <em>for your dealership.</em>
          </>
        }
        lead="Arrange a personalised demonstration and explore how a connected platform could support your dealership."
      />

      <div className="fp-assure">
        <ul className="wrap">
          {assurances.map((a) => (
            <li key={a.title}>
              <a.icon aria-hidden="true" />
              <span>
                <b>{a.title}</b> {a.text}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <section className="section section--pale fp-section">
        <div className="wrap fp-layout">
          <div className="fp-card">
            <h2 className="fp-card__title">Request your demo</h2>
            <p className="fp-card__intro">Fields marked * are required.</p>
            <NotConnectedNotice endpoint={forms.demoEndpoint} />
            <form noValidate onSubmit={submit}>
              <div className="form-grid">
                <Field name="name" label="Full name" value={values.name} onChange={change} error={errors.name} required autoComplete="name" />
                <Field
                  name="dealership"
                  label="Dealership name"
                  value={values.dealership}
                  onChange={change}
                  error={errors.dealership}
                  required
                  autoComplete="organization"
                />
                <Field name="email" label="Business email" type="email" value={values.email} onChange={change} error={errors.email} required autoComplete="email" />
                <Field name="phone" label="Telephone number" type="tel" value={values.phone} onChange={change} error={errors.phone} required autoComplete="tel" />
                <Field
                  name="website"
                  label="Website URL"
                  type="url"
                  value={values.website}
                  onChange={change}
                  error={errors.website}
                  autoComplete="url"
                  placeholder="www.yourdealership.co.uk"
                />
                <Field name="stock" label="Number of vehicles in stock" value={values.stock} onChange={change} error={errors.stock} required options={stockSizes} />
                <Field
                  name="software"
                  label="Current dealership software"
                  value={values.software}
                  onChange={change}
                  wide
                  placeholder="e.g. spreadsheets, another DMS, none"
                />
                <CheckboxGroup legend="Interested in" name="modules" options={modules} values={chosen} onToggle={toggle} error={errors.modules} />
                <Field
                  name="info"
                  label="Additional information"
                  value={values.info}
                  onChange={change}
                  multiline
                  wide
                  placeholder="Anything you’d particularly like to see or discuss"
                />
              </div>
              <Honeypot onChange={(val) => (honeypot.current = val)} />
              <div className="form-actions">
                <button type="submit" className="btn btn--primary" disabled={busy}>
                  {busy ? 'Sending…' : 'Request My Demo'} {!busy && <ArrowRight />}
                </button>
                <p className="fp-privacy">We’ll only use these details to arrange and follow up your demonstration.</p>
              </div>
              <div aria-live="polite">
                <SubmitOutcome result={result} sentText="We’ll be in touch to arrange your demonstration." />
              </div>
            </form>
          </div>

          <aside className="fp-aside">
            <div className="fp-aside__block fp-aside__block--dark">
              <h2>What happens next</h2>
              <ol className="fp-steps">
                {nextSteps.map((s, i) => (
                  <li key={s.title}>
                    <span>{i + 1}</span>
                    <div>
                      <b>{s.title}</b>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="fp-aside__block">
              <h2>In your demo</h2>
              <ul className="ticks">
                <li>
                  <Check /> How a vehicle moves through DealerSuite
                </li>
                <li>
                  <Check /> Bespoke website examples and options
                </li>
                <li>
                  <Check /> Enquiries, sales, finance and warranties
                </li>
                <li>
                  <Check /> Integration status for the tools you use
                </li>
                <li>
                  <Check /> Onboarding and next steps
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
