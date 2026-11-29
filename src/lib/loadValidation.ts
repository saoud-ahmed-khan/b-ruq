/**
 * Field checks for the load calculator. Every rule returns a sentence the
 * reader can act on. Nothing is silently clamped or rounded away.
 */

export const SUN_MIN = 2
export const SUN_MAX = 7
export const DAY_WINDOW_MIN = 6
export const DAY_WINDOW_MAX = 10
export const YIELD_MAX = 7
export const QTY_MAX = 200
export const WATTS_MAX = 20000

export interface RowValues {
  qty: string
  watts: string
  dayHours: string
  nightHours: string
  duty: string
}

export interface RowSpec {
  id: string
  label: string
  dutyRequired: boolean
  /** The custom row also needs a name. */
  name?: string
}

export interface FormValues {
  sunHours: string
  yieldOverride: string
  dayWindow: string
  rows: { spec: RowSpec; values: RowValues }[]
}

export interface FieldIssue {
  /** DOM id of the input, so the summary can link and focus it. */
  fieldId: string
  /** Where the problem is, e.g. "Fridge · Watts". */
  where: string
  message: string
}

export interface Validation {
  /** Keyed by fieldId. */
  errors: Record<string, string>
  /** Non-blocking notes, keyed by row id. */
  notes: Record<string, string>
  /** Ordered as on the page, for the summary. */
  issues: FieldIssue[]
  activeRows: number
}

const NUMBER = /^\d+(\.\d+)?$|^\.\d+$/
const WHOLE = /^\d+$/

export function fieldId(rowId: string, key: keyof RowValues | 'name'): string {
  return `calc-${rowId}-${key}`
}

/** A typed value parsed only if it is a plain non-negative number. */
export function parseNumber(value: string): number | null {
  const v = value.trim().replace(/,/g, '')
  if (v === '' || !NUMBER.test(v)) return null
  return Number(v)
}

function isBlank(value: string): boolean {
  return value.trim() === ''
}

export function validate(form: FormValues): Validation {
  const errors: Record<string, string> = {}
  const notes: Record<string, string> = {}
  const issues: FieldIssue[] = []

  function fail(id: string, where: string, message: string) {
    if (errors[id]) return
    errors[id] = message
    issues.push({ fieldId: id, where, message })
  }

  // Sun hours: required, 2–7.
  const sun = parseNumber(form.sunHours)
  if (isBlank(form.sunHours)) {
    fail('sun-hours', 'Sun hours', `Enter the peak sun hours for your city, between ${SUN_MIN} and ${SUN_MAX}.`)
  } else if (sun == null) {
    fail('sun-hours', 'Sun hours', 'Use a number only, for example 5.5.')
  } else if (sun < SUN_MIN || sun > SUN_MAX) {
    fail('sun-hours', 'Sun hours', `Sun hours must be between ${SUN_MIN} and ${SUN_MAX}. You entered ${sun}.`)
  }

  // Day window: required, 6–10.
  const day = parseNumber(form.dayWindow)
  if (isBlank(form.dayWindow)) {
    fail('day-window', 'Day window', `Enter the daytime hours, between ${DAY_WINDOW_MIN} and ${DAY_WINDOW_MAX}. Most people use 8.`)
  } else if (day == null) {
    fail('day-window', 'Day window', 'Use a number only, for example 8.')
  } else if (day < DAY_WINDOW_MIN || day > DAY_WINDOW_MAX) {
    fail('day-window', 'Day window', `Day window must be between ${DAY_WINDOW_MIN} and ${DAY_WINDOW_MAX} hours.`)
  }
  const dayWindow = day != null && day >= DAY_WINDOW_MIN && day <= DAY_WINDOW_MAX ? day : 8
  const nightWindow = 24 - dayWindow

  // Yield override: optional, > 0 and ≤ 7.
  if (!isBlank(form.yieldOverride)) {
    const y = parseNumber(form.yieldOverride)
    if (y == null) {
      fail('yield-override', 'Yield override', 'Use a number only, or leave it empty.')
    } else if (y <= 0 || y > YIELD_MAX) {
      fail('yield-override', 'Yield override', `Yield must be above 0 and at most ${YIELD_MAX}, or leave it empty.`)
    } else if (sun != null && y > sun) {
      fail('yield-override', 'Yield override', `Yield cannot be more than your sun hours (${sun}).`)
    }
  }

  let activeRows = 0
  for (const { spec, values } of form.rows) {
    const label = spec.name !== undefined ? spec.name.trim() || 'Custom appliance' : spec.label
    const at = (field: string) => `${label} · ${field}`

    // Quantity first: it decides whether the row counts.
    const qtyText = values.qty.trim()
    let qty = 0
    if (qtyText !== '') {
      if (!WHOLE.test(qtyText)) {
        fail(fieldId(spec.id, 'qty'), at('Qty'), 'Quantity must be a whole number, like 2.')
        continue
      }
      qty = Number(qtyText)
      if (qty > QTY_MAX) {
        fail(fieldId(spec.id, 'qty'), at('Qty'), `Quantity must be ${QTY_MAX} or less.`)
        continue
      }
    }

    const typedSomething =
      !isBlank(values.dayHours) || !isBlank(values.nightHours) || (spec.name !== undefined && !isBlank(values.watts))
    if (qty === 0) {
      if (typedSomething) notes[spec.id] = 'Qty is 0, so this row is not counted. Set Qty to include it.'
      continue
    }
    activeRows += 1

    if (spec.name !== undefined && isBlank(spec.name)) {
      fail(fieldId(spec.id, 'name'), 'Custom appliance · Name', 'Give this appliance a name, for example "Motor".')
    }

    // Watts: required, above 0.
    const watts = parseNumber(values.watts)
    if (isBlank(values.watts)) {
      fail(fieldId(spec.id, 'watts'), at('Watts'), 'Enter the watts from the label on the appliance.')
    } else if (watts == null) {
      fail(fieldId(spec.id, 'watts'), at('Watts'), 'Use a number only, without "W".')
    } else if (watts <= 0) {
      fail(fieldId(spec.id, 'watts'), at('Watts'), 'Watts must be more than 0.')
    } else if (watts > WATTS_MAX) {
      fail(fieldId(spec.id, 'watts'), at('Watts'), `That is very high. Enter watts for one unit, up to ${WATTS_MAX.toLocaleString('en-US')}.`)
    }

    // Hours: blank means 0, but each must fit its window and one must be above 0.
    const dayH = isBlank(values.dayHours) ? 0 : parseNumber(values.dayHours)
    const nightH = isBlank(values.nightHours) ? 0 : parseNumber(values.nightHours)
    let hoursOk = true
    if (dayH == null) {
      fail(fieldId(spec.id, 'dayHours'), at('Day hours'), 'Use a number only, for example 4.')
      hoursOk = false
    } else if (dayH > dayWindow) {
      fail(fieldId(spec.id, 'dayHours'), at('Day hours'), `Day hours cannot be more than the ${dayWindow}-hour day window.`)
      hoursOk = false
    }
    if (nightH == null) {
      fail(fieldId(spec.id, 'nightHours'), at('Night hours'), 'Use a number only, for example 6.')
      hoursOk = false
    } else if (nightH > nightWindow) {
      fail(fieldId(spec.id, 'nightHours'), at('Night hours'), `Night hours cannot be more than the ${nightWindow}-hour night window.`)
      hoursOk = false
    }
    if (hoursOk && dayH === 0 && nightH === 0) {
      fail(fieldId(spec.id, 'dayHours'), at('Hours'), 'Enter how many hours it runs in the day, the night, or both.')
    }

    // Running %: 1–100, required for fridges and freezers.
    const duty = parseNumber(values.duty)
    if (isBlank(values.duty)) {
      if (spec.dutyRequired) {
        fail(fieldId(spec.id, 'duty'), at('Running %'), 'Enter how much of the time the compressor runs. 40 to 50 is typical.')
      }
    } else if (duty == null) {
      fail(fieldId(spec.id, 'duty'), at('Running %'), 'Use a number only, without "%".')
    } else if (duty <= 0 || duty > 100) {
      fail(fieldId(spec.id, 'duty'), at('Running %'), 'Running % must be between 1 and 100.')
    }
  }

  if (activeRows === 0) {
    issues.push({
      fieldId: fieldId('fan', 'qty'),
      where: 'Appliances',
      message: 'Add at least one appliance: set its Qty above 0 and fill in watts and hours.',
    })
  }

  return { errors, notes, issues, activeRows }
}
