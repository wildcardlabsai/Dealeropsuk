import { useId, useState } from 'react'
import { assessCra, craDisclaimer, type CraInput } from '../../content/craShield'
import { Info } from '../Icons'
import './CraChecker.css'

type Choice<T extends string> = { value: T; label: string }

function Toggle<T extends string>({ legend, value, options, onChange }: { legend: string; value: T; options: Choice<T>[]; onChange: (v: T) => void }) {
  const name = useId()
  return (
    <fieldset className="crac-toggle">
      <legend>{legend}</legend>
      <div>
        {options.map((o) => (
          <label key={o.value} className={value === o.value ? 'is-on' : ''}>
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

const presets = [
  { label: '2 weeks', days: 14 },
  { label: '2 months', days: 60 },
  { label: '9 months', days: 270 },
]

/**
 * Illustrative CRA Shield checker. Gives general information from
 * src/content/craShield.ts — it is not legal advice and stores nothing.
 */
export default function CraChecker() {
  const [input, setInput] = useState<CraInput>({ days: 47, buyer: 'consumer', sale: 'premises', repairTried: false, finance: false })
  const set = <K extends keyof CraInput>(k: K, v: CraInput[K]) => setInput((i) => ({ ...i, [k]: v }))
  const r = assessCra(input)
  const daysId = useId()
  return (
    <div className="crac">
      <form className="crac-form" onSubmit={(e) => e.preventDefault()} aria-label="Case details">
        <div className="crac-days">
          <label htmlFor={daysId}>Days since the customer took the vehicle</label>
          <div className="crac-days__row">
            <input
              id={daysId}
              type="number"
              inputMode="numeric"
              min={0}
              max={3650}
              value={Number.isNaN(input.days) ? '' : input.days}
              onChange={(e) => set('days', Math.max(0, Math.min(3650, e.target.valueAsNumber || 0)))}
            />
            {presets.map((p) => (
              <button type="button" key={p.days} className={input.days === p.days ? 'is-on' : ''} onClick={() => set('days', p.days)}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <Toggle
          legend="Who bought the vehicle?"
          value={input.buyer}
          onChange={(v) => set('buyer', v)}
          options={[
            { value: 'consumer', label: 'A private customer' },
            { value: 'business', label: 'A business' },
          ]}
        />
        <Toggle
          legend="How was it sold?"
          value={input.sale}
          onChange={(v) => set('sale', v)}
          options={[
            { value: 'premises', label: 'At the dealership' },
            { value: 'distance', label: 'Online or by phone' },
          ]}
        />
        <Toggle
          legend="Has the dealer already repaired or replaced for this fault?"
          value={input.repairTried ? 'yes' : 'no'}
          onChange={(v) => set('repairTried', v === 'yes')}
          options={[
            { value: 'no', label: 'No' },
            { value: 'yes', label: 'Yes, and the fault remains' },
          ]}
        />
        <Toggle
          legend="Was it bought on finance (e.g. hire purchase)?"
          value={input.finance ? 'yes' : 'no'}
          onChange={(v) => set('finance', v === 'yes')}
          options={[
            { value: 'no', label: 'No' },
            { value: 'yes', label: 'Yes' },
          ]}
        />
      </form>

      <div className={`crac-result crac-result--${r.tone}`} aria-live="polite">
        <p className="crac-stage">{r.stage}</p>
        <h3>{r.summary}</h3>
        <div className="crac-cols">
          <div>
            <h4>The customer</h4>
            <ul>
              {r.customer.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>You, the dealer</h4>
            <ul>
              {r.dealer.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
        {r.notes.length > 0 && (
          <ul className="crac-notes">
            {r.notes.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}
        <p className="crac-disclaimer">
          <Info aria-hidden="true" />
          <span>
            <b>Illustrative example, not legal advice.</b> {craDisclaimer}
          </span>
        </p>
      </div>
    </div>
  )
}
