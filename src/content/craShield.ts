/**
 * CRA Shield — guidance content used by the illustrative checker on the website.
 *
 * IMPORTANT: this is general information about the Consumer Rights Act 2015 for
 * used vehicles sold by a trader to a consumer in the UK. It is not legal advice
 * and must be reviewed by a qualified adviser before CRA Shield is launched.
 * Keep all wording here so it can be checked and updated in one place.
 */

export const craLastReviewed = '' // e.g. 'March 2026' once a legal review has taken place

export const craDisclaimer =
  'CRA Shield gives general information about the Consumer Rights Act 2015 to help dealers understand where they and their customers are likely to stand. It is not legal advice and does not replace advice from a qualified professional. Every case depends on its own facts.'

export type CraInput = {
  /** Days since the customer took possession of the vehicle. */
  days: number
  buyer: 'consumer' | 'business'
  sale: 'premises' | 'distance'
  /** Has the dealer already had a repair or replacement attempt for this fault? */
  repairTried: boolean
  finance: boolean
}

export type CraResult = {
  tone: 'blue' | 'amber' | 'red' | 'grey'
  stage: string
  summary: string
  customer: string[]
  dealer: string[]
  notes: string[]
}

const SIX_MONTHS = 183
const SIX_YEARS = 365 * 6

const alwaysNotes = [
  'The Act covers faults that make the vehicle not of satisfactory quality, not fit for purpose or not as described. Normal wear and tear, damage after sale and faults pointed out to the customer before purchase are generally not covered.',
  'What counts as satisfactory quality for a used vehicle takes into account its age, mileage, price and how it was described.',
]

export function assessCra(i: CraInput): CraResult {
  if (i.buyer === 'business')
    return {
      tone: 'grey',
      stage: 'Business purchase',
      summary: 'Consumer Rights Act remedies apply to sales to consumers, not to businesses.',
      customer: [
        'A business buyer does not have Consumer Rights Act remedies such as the 30-day right to reject.',
        'Other legislation and the terms of the sale contract may still give the buyer rights.',
      ],
      dealer: [
        'Check the terms agreed at the point of sale.',
        'Take advice if you are unsure whether the buyer was acting as a consumer or a business.',
      ],
      notes: [],
    }

  const notes: string[] = []
  if (i.sale === 'distance')
    notes.push(
      i.days <= 14
        ? 'Sold at a distance (for example online or by phone): the customer may also have a separate 14-day right to cancel under the Consumer Contracts Regulations, whether or not there is a fault.'
        : 'Sold at a distance: any separate 14-day right to cancel under the Consumer Contracts Regulations has normally passed, but Consumer Rights Act remedies still apply.',
    )
  if (i.finance)
    notes.push(
      'Bought on finance such as hire purchase: the finance company is usually the supplier in law, so the customer’s claim is normally made to the finance company, which will often involve the dealer.',
    )

  if (i.days > SIX_YEARS)
    return {
      tone: 'grey',
      stage: 'Beyond six years',
      summary: 'Claims are normally time-limited to six years from delivery (five years in Scotland).',
      customer: ['A claim brought more than six years after delivery is likely to be out of time in England, Wales and Northern Ireland.'],
      dealer: ['Take advice before responding to a claim this old.'],
      notes: [...notes, ...alwaysNotes],
    }

  if (i.days <= 30) {
    const customer = [
      'Short-term right to reject: if the vehicle has a qualifying fault, the customer can reject it and receive a full refund.',
      'The customer can choose a repair or replacement instead if they prefer.',
    ]
    const dealer = [
      'You cannot insist on a repair if the customer chooses to reject within this period.',
      'No deduction for use can be made from a short-term rejection refund.',
      'You can ask to inspect the vehicle to confirm the fault.',
      'A refund is due without undue delay and within 14 days of agreeing the customer is entitled to one.',
    ]
    if (i.repairTried)
      notes.unshift(
        'If the customer chose a repair, the 30 days pause while they wait for it. If the fault persists, they keep the right to reject for the rest of the period, or at least seven days after getting the vehicle back.',
      )
    return {
      tone: 'red',
      stage: 'Within 30 days',
      summary: 'The customer’s strongest position: the short-term right to reject.',
      customer,
      dealer,
      notes: [...notes, ...alwaysNotes],
    }
  }

  const presumed = i.days <= SIX_MONTHS
  const burden = presumed
    ? 'A fault that appears within six months is presumed to have been present at delivery unless you can show otherwise.'
    : 'After six months it is generally for the customer to show the fault was present at delivery, for example with an independent inspection report.'

  if (!i.repairTried)
    return {
      tone: 'amber',
      stage: presumed ? '30 days to 6 months' : 'After 6 months',
      summary: 'The customer is entitled to a repair or replacement first.',
      customer: ['The customer can ask for a repair or a replacement vehicle, at no cost to them.', burden],
      dealer: [
        'You are entitled to one opportunity to repair or replace, within a reasonable time and without significant inconvenience to the customer.',
        'You can refuse a remedy that is impossible or disproportionate compared with the other.',
        presumed
          ? 'To dispute the claim you would need to show the fault was not present when the vehicle was delivered.'
          : 'You can ask for evidence that the fault was present at delivery.',
      ],
      notes: [...notes, ...alwaysNotes],
    }

  return {
    tone: 'amber',
    stage: presumed ? '30 days to 6 months · after one repair attempt' : 'After 6 months · after one repair attempt',
    summary: 'The repair or replacement has not resolved the fault, so the customer can move to the final remedies.',
    customer: [
      'Final right to reject: return the vehicle for a refund, which may be reduced for the use they have had.',
      'Or keep the vehicle and ask for an appropriate price reduction.',
      burden,
    ],
    dealer: [
      'For motor vehicles a deduction for use can be made from a final-rejection refund. It should be fair and reflect the use the customer has had.',
      'A refund is due without undue delay and within 14 days of agreeing the customer is entitled to one.',
      'Keep records of the fault, the repair attempt and all communication.',
    ],
    notes: [...notes, ...alwaysNotes],
  }
}
