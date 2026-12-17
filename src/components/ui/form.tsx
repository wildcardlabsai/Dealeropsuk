import type { ChangeEvent, ReactNode } from 'react'
import './form.css'

type FieldProps = {
  name: string
  label: string
  value: string
  onChange: (name: string, value: string) => void
  error?: string
  type?: string
  required?: boolean
  hint?: string
  autoComplete?: string
  options?: string[]
  multiline?: boolean
  placeholder?: string
  wide?: boolean
}

export function Field({
  name,
  label,
  value,
  onChange,
  error,
  type = 'text',
  required,
  hint,
  autoComplete,
  options,
  multiline,
  placeholder,
  wide,
}: FieldProps) {
  const id = `f-${name}`
  const describedBy = [error && `${id}-err`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined
  const common = {
    id,
    name,
    value,
    required,
    'aria-invalid': !!error,
    'aria-describedby': describedBy,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => onChange(name, e.target.value),
  }
  return (
    <div className={`field${wide ? ' field--wide' : ''}${error ? ' field--error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {required ? <span className="field__req" aria-hidden="true"> *</span> : <span className="field__opt"> (optional)</span>}
      </label>
      {options ? (
        <select {...common}>
          <option value="">Please select…</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : multiline ? (
        <textarea rows={5} placeholder={placeholder} {...common} />
      ) : (
        <input type={type} autoComplete={autoComplete} placeholder={placeholder} {...common} />
      )}
      {hint && (
        <small id={`${id}-hint`} className="field__hint">
          {hint}
        </small>
      )}
      {error && (
        <small id={`${id}-err`} className="field__error">
          {error}
        </small>
      )}
    </div>
  )
}

export function CheckboxGroup({
  legend,
  name,
  options,
  values,
  onToggle,
  error,
}: {
  legend: string
  name: string
  options: string[]
  values: string[]
  onToggle: (value: string) => void
  error?: string
}) {
  return (
    <fieldset className={`field field--wide checks${error ? ' field--error' : ''}`} aria-describedby={error ? `${name}-err` : undefined}>
      <legend>
        {legend}
        <span className="field__req" aria-hidden="true"> *</span>
      </legend>
      <div className="checks__grid">
        {options.map((o) => (
          <label key={o} className={`check${values.includes(o) ? ' is-on' : ''}`}>
            <input type="checkbox" name={name} value={o} checked={values.includes(o)} onChange={() => onToggle(o)} />
            <span className="check__box" aria-hidden="true" />
            {o}
          </label>
        ))}
      </div>
      {error && (
        <small id={`${name}-err`} className="field__error">
          {error}
        </small>
      )}
    </fieldset>
  )
}

export function FormNotice({ kind, children }: { kind: 'success' | 'info' | 'error'; children: ReactNode }) {
  return (
    <div className={`fnotice fnotice--${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  )
}
