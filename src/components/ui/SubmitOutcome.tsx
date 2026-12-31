import { contact } from '../../config/site'
import { FormNotice } from './form'
import type { SubmitResult } from './formUtils'

/** Honest feedback after a submission attempt. Never claims delivery unless the endpoint accepted it. */
export default function SubmitOutcome({ result, sentText }: { result: SubmitResult | null; sentText: string }) {
  if (!result) return null
  if (result === 'sent')
    return (
      <FormNotice kind="success">
        <strong>Thank you — your details have been sent.</strong> {sentText}
      </FormNotice>
    )
  const direct = contact.email ? (
    <>
      {' '}
      Please email us at <a href={`mailto:${contact.email}`}>{contact.email}</a>
      {contact.phone && (
        <>
          {' '}
          or call <a href={contact.phoneHref || `tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
        </>
      )}{' '}
      instead.
    </>
  ) : (
    ' Please try again later.'
  )
  if (result === 'not-configured')
    return (
      <FormNotice kind="info">
        <strong>Your details have not been sent.</strong> Online submissions are not switched on for this website yet, so nothing has been delivered to
        DealerSuite. Your answers are still in the form.{direct}
      </FormNotice>
    )
  return (
    <FormNotice kind="error">
      <strong>Something went wrong and your details were not sent.</strong> Your answers are still in the form.{direct}
    </FormNotice>
  )
}
