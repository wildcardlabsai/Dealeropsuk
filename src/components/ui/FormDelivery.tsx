import { useState } from 'react'
import { FormNotice } from './form'
import { HONEYPOT } from './formUtils'

/** Shown above a form when its endpoint is not configured, so visitors know before they start. */
export function NotConnectedNotice({ endpoint }: { endpoint: string }) {
  if (endpoint) return null
  return (
    <FormNotice kind="info">
      <strong>Online submissions are not switched on yet.</strong> You can fill in the form, but it will not be sent to
      DealerSuite until form delivery has been set up. We’ll tell you clearly when you submit.
    </FormNotice>
  )
}

/** Hidden anti-spam field. Kept out of view and out of the tab order. */
export function Honeypot({ onChange }: { onChange: (v: string) => void }) {
  const [v, setV] = useState('')
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Leave this field empty
        <input
          type="text"
          name={HONEYPOT}
          tabIndex={-1}
          autoComplete="off"
          value={v}
          onChange={(e) => {
            setV(e.target.value)
            onChange(e.target.value)
          }}
        />
      </label>
    </div>
  )
}
