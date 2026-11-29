import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { FaqBlock } from '../components/FaqBlock'
import { WhatsAppButton } from '../components/WhatsAppButton'
import {
  APPLIANCES,
  batteryLine,
  bmsLine,
  buildEstimate,
  inverterLine,
  kwh,
  plateLine,
  plateUseLine,
  quoteText,
  type LoadRow,
} from '../lib/loadEstimate'
import {
  DAY_WINDOW_MAX,
  DAY_WINDOW_MIN,
  SUN_MAX,
  SUN_MIN,
  fieldId,
  parseNumber,
  validate,
  type FieldIssue,
  type RowValues,
} from '../lib/loadValidation'
import { downloadLoadPdf } from '../lib/loadPdf'
import { absoluteUrl, breadcrumbJsonLd, BUSINESS_ID, faqJsonLd } from '../lib/seo'

const pageTitle = 'Solar Load Calculator Pakistan | Panels, Battery & BMS Size | B-RUQ'
const pageDescription =
  'Free solar load calculator for Pakistan. Enter your appliances to estimate solar panels, lithium battery kWh, inverter and BMS size, then download a PDF.'

const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Peshawar', 'Quetta', 'Other']

const faqs = [
  {
    question: 'Is this a final solar design?',
    answer: 'No. It is a preliminary estimate for one day and one night. It is not a final design.',
  },
  {
    question: 'Where do I find the watts of an appliance?',
    answer:
      'Look at the label or sticker on the back or bottom of the appliance, or in its manual. It is written like "220V 50Hz 1500W". Enter the number before W for one unit.',
  },
  {
    question: 'What is Running %?',
    answer:
      'How much of the time the appliance actually draws power while it is on. A fan or light is 100. A fridge or freezer compressor switches on and off, so 40 to 50 is typical.',
  },
]

const FIELD_HINTS = {
  sun: 'Peak sun hours: how many hours of full-strength sun your city gets per day in the month you design for. Most of Pakistan is between 5 and 6.5.',
  city: 'For your reference. The city does not change the sun hours you type.',
  yield: 'Optional. Leave empty to use sun hours × 0.75. Type a number only if your installer gave you a yield.',
  dayWindow: `The hours of the day when the panels supply your loads, from ${DAY_WINDOW_MIN} to ${DAY_WINDOW_MAX}. Most people keep 8.`,
  qty: 'How many of this appliance you have. Leave 0 to skip it.',
  watts: 'Watts for one unit, from the label on the appliance.',
  dayHours: 'Hours it runs during the daytime window.',
  nightHours: 'Hours it runs at night, on the battery.',
  duty: 'Percent of the time it actually draws power. 100 for fans and lights, about 40–50 for a fridge.',
} as const

type RowFields = RowValues

function initialFields(): Record<string, RowFields> {
  return Object.fromEntries(
    APPLIANCES.map((item) => [
      item.id,
      {
        qty: '0',
        watts: item.watts == null ? '' : String(item.watts),
        dayHours: '',
        nightHours: '',
        duty: item.dutyRequired ? '' : '100',
      },
    ]),
  )
}

const blankCustom = { name: '', qty: '0', watts: '', dayHours: '', nightHours: '', duty: '100' }

function FieldHint({ text }: { text: string }) {
  const [open, setOpen] = useState(false)
  const tipId = useId()
  const rootRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return
    function close(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  return (
    <span className={`field-hint${open ? ' is-open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="field-hint__btn"
        aria-label={`Help: ${text}`}
        aria-expanded={open}
        aria-describedby={tipId}
        onClick={() => setOpen((value) => !value)}
      >
        i
      </button>
      <span className="field-hint__tip" id={tipId} role="tooltip">
        {text}
      </span>
    </span>
  )
}

function NumericInput({
  id,
  label,
  hint,
  value,
  kind,
  placeholder,
  defaultValue,
  error,
  errorInline = true,
  onChange,
  onBlur,
}: {
  id: string
  label: string
  hint?: string
  value: string
  kind: 'count' | 'number'
  placeholder?: string
  defaultValue?: string
  error?: string
  /** Rows list their messages under the inputs; the field only gets the red border. */
  errorInline?: boolean
  onChange: (value: string) => void
  onBlur: () => void
}) {
  const clearedDefault = useRef(false)
  const errorId = `${id}-error`
  return (
    <div className={`calc-field${error ? ' has-error' : ''}`}>
      <span className="calc-label">
        <label htmlFor={id}>{label}</label>
        {hint ? <FieldHint text={hint} /> : null}
      </span>
      <input
        id={id}
        type="text"
        inputMode={kind === 'count' ? 'numeric' : 'decimal'}
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onFocus={(event) => {
          if (kind === 'count' && defaultValue != null && value === defaultValue) {
            clearedDefault.current = true
            onChange('')
            return
          }
          event.target.select()
        }}
        onBlur={() => {
          if (kind === 'count' && defaultValue != null && (value.trim() === '' || clearedDefault.current)) {
            onChange(defaultValue)
          }
          clearedDefault.current = false
          onBlur()
        }}
        onChange={(event) => {
          clearedDefault.current = false
          onChange(event.target.value)
        }}
      />
      {error && errorInline ? (
        <span className="calc-error" id={errorId}>
          {error}
        </span>
      ) : null}
    </div>
  )
}

/** Turn typed text into the numbers the estimate needs. Invalid entries count as 0. */
function toLoadRow(
  label: string,
  values: RowFields,
  dutyRequired: boolean,
  motor: boolean,
): LoadRow {
  const qty = /^\d+$/.test(values.qty.trim()) ? Number(values.qty.trim()) : 0
  const watts = parseNumber(values.watts)
  const duty = parseNumber(values.duty)
  return {
    label,
    qty,
    watts: watts ?? 0,
    wattsBlank: watts == null || watts <= 0,
    dayHours: parseNumber(values.dayHours) ?? 0,
    nightHours: parseNumber(values.nightHours) ?? 0,
    duty: duty == null ? (dutyRequired ? 0 : 100) : Math.min(duty, 100),
    dutyBlank: dutyRequired && duty == null,
    dutyRequired,
    motor,
  }
}

function rowDailyKwh(row: LoadRow): number {
  if (row.qty <= 0 || row.wattsBlank) return 0
  return (row.qty * row.watts * (row.dayHours + row.nightHours) * (row.dutyBlank ? 0 : row.duty)) / 100 / 1000
}

export function LoadCalculator() {
  const [city, setCity] = useState(CITIES[0])
  const [sunHours, setSunHours] = useState('')
  const [yieldOverride, setYieldOverride] = useState('')
  const [dayWindow, setDayWindow] = useState('8')
  const [fields, setFields] = useState<Record<string, RowFields>>(initialFields)
  const [custom, setCustom] = useState(blankCustom)
  const [touched, setTouched] = useState<Set<string>>(() => new Set())
  const [submitted, setSubmitted] = useState(false)
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [pdfState, setPdfState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const summaryRef = useRef<HTMLDivElement>(null)

  const validation = useMemo(
    () =>
      validate({
        sunHours,
        yieldOverride,
        dayWindow,
        rows: [
          ...APPLIANCES.map((item) => ({
            spec: { id: item.id, label: item.label, dutyRequired: item.dutyRequired },
            values: fields[item.id],
          })),
          {
            spec: { id: 'custom', label: 'Custom appliance', dutyRequired: false, name: custom.name },
            values: custom,
          },
        ],
      }),
    [sunHours, yieldOverride, dayWindow, fields, custom],
  )

  const rows = useMemo(
    () => [
      ...APPLIANCES.map((item) => toLoadRow(item.label, fields[item.id], item.dutyRequired, item.motor)),
      toLoadRow(custom.name.trim() || 'Custom appliance', custom, false, false),
    ],
    [fields, custom],
  )

  const sunValid = !validation.errors['sun-hours']
  const dayValid = !validation.errors['day-window']
  const yieldValid = !validation.errors['yield-override']
  const dayWindowNum = dayValid ? (parseNumber(dayWindow) ?? 8) : 8

  const idea = useMemo(() => {
    if (!sunValid) return null
    return buildEstimate({
      sunHours: parseNumber(sunHours),
      yieldOverride: yieldValid && yieldOverride.trim() !== '' ? parseNumber(yieldOverride) : null,
      dayWindow: dayWindowNum,
      rows,
    })
  }, [sunValid, sunHours, yieldValid, yieldOverride, dayWindowNum, rows])

  const issues = validation.issues
  const ready = issues.length === 0 && idea != null && !idea.incomplete

  // Errors appear once a field has been left, or after the reader tries to download.
  function errorFor(id: string): string | undefined {
    if (!submitted && !touched.has(id)) return undefined
    return validation.errors[id]
  }

  function touch(id: string) {
    setTouched((current) => {
      if (current.has(id)) return current
      const next = new Set(current)
      next.add(id)
      return next
    })
  }

  function setField(id: string, key: keyof RowFields, value: string) {
    setPdfState('idle')
    setFields((current) => ({ ...current, [id]: { ...current[id], [key]: value } }))
  }

  function focusField(issue: FieldIssue) {
    if (issue.fieldId === 'day-window' || issue.fieldId === 'yield-override') setAdvancedOpen(true)
    // Wait a frame so a just-opened section is in the layout.
    requestAnimationFrame(() => {
      const el = document.getElementById(issue.fieldId)
      if (!el) return
      el.scrollIntoView({ block: 'center' })
      el.focus({ preventScroll: true })
    })
  }

  async function handleDownload() {
    setSubmitted(true)
    if (!ready || !idea) {
      if (validation.errors['day-window'] || validation.errors['yield-override']) setAdvancedOpen(true)
      requestAnimationFrame(() => {
        summaryRef.current?.scrollIntoView({ block: 'center' })
        summaryRef.current?.focus({ preventScroll: true })
      })
      return
    }
    setPdfState('saving')
    try {
      await downloadLoadPdf(idea)
      setPdfState('saved')
    } catch {
      setPdfState('error')
    }
  }

  function resetForm() {
    setCity(CITIES[0])
    setSunHours('')
    setYieldOverride('')
    setDayWindow('8')
    setFields(initialFields())
    setCustom(blankCustom)
    setTouched(new Set())
    setSubmitted(false)
    setAdvancedOpen(false)
    setPdfState('idle')
    requestAnimationFrame(() => document.getElementById('sun-hours')?.focus())
  }

  const nightWindow = 24 - dayWindowNum
  const totalWatts = rows.reduce((sum, row) => sum + (row.qty > 0 && !row.wattsBlank ? row.qty * row.watts : 0), 0)
  const sunError = errorFor('sun-hours')

  function renderRow(
    rowId: string,
    label: string,
    values: RowFields,
    row: LoadRow,
    opts: { dutyRequired: boolean; wattsPlaceholder?: string; onChange: (key: keyof RowFields, value: string) => void },
  ) {
    const active = row.qty > 0
    const rowHasError = (['qty', 'watts', 'dayHours', 'nightHours', 'duty', 'name'] as const).some((key) =>
      errorFor(fieldId(rowId, key)),
    )
    const daily = rowDailyKwh(row)
    const fieldNames = { qty: 'Qty', watts: 'Watts', dayHours: 'Day hrs', nightHours: 'Night hrs', duty: 'Running %' } as const
    const rowErrors = (Object.keys(fieldNames) as (keyof typeof fieldNames)[])
      .map((key) => ({ key, id: fieldId(rowId, key), message: errorFor(fieldId(rowId, key)) }))
      .filter((item): item is { key: keyof typeof fieldNames; id: string; message: string } => Boolean(item.message))
    return (
      <>
        <div className="calc-fields">
          <NumericInput
            id={fieldId(rowId, 'qty')}
            label="Qty"
            hint={FIELD_HINTS.qty}
            kind="count"
            value={values.qty}
            defaultValue="0"
            error={errorFor(fieldId(rowId, 'qty'))}
            errorInline={false}
            onChange={(value) => opts.onChange('qty', value)}
            onBlur={() => touch(fieldId(rowId, 'qty'))}
          />
          <NumericInput
            id={fieldId(rowId, 'watts')}
            label="Watts"
            hint={FIELD_HINTS.watts}
            kind="number"
            value={values.watts}
            placeholder={opts.wattsPlaceholder ?? 'e.g. 100'}
            error={errorFor(fieldId(rowId, 'watts'))}
            errorInline={false}
            onChange={(value) => opts.onChange('watts', value)}
            onBlur={() => touch(fieldId(rowId, 'watts'))}
          />
          <NumericInput
            id={fieldId(rowId, 'dayHours')}
            label="Day hrs"
            hint={FIELD_HINTS.dayHours}
            kind="number"
            value={values.dayHours}
            placeholder="0"
            error={errorFor(fieldId(rowId, 'dayHours'))}
            errorInline={false}
            onChange={(value) => opts.onChange('dayHours', value)}
            onBlur={() => touch(fieldId(rowId, 'dayHours'))}
          />
          <NumericInput
            id={fieldId(rowId, 'nightHours')}
            label="Night hrs"
            hint={FIELD_HINTS.nightHours}
            kind="number"
            value={values.nightHours}
            placeholder="0"
            error={errorFor(fieldId(rowId, 'nightHours'))}
            errorInline={false}
            onChange={(value) => opts.onChange('nightHours', value)}
            onBlur={() => touch(fieldId(rowId, 'nightHours'))}
          />
          <NumericInput
            id={fieldId(rowId, 'duty')}
            label="Running %"
            hint={FIELD_HINTS.duty}
            kind="number"
            value={values.duty}
            placeholder={opts.dutyRequired ? 'e.g. 45' : '100'}
            error={errorFor(fieldId(rowId, 'duty'))}
            errorInline={false}
            onChange={(value) => opts.onChange('duty', value)}
            onBlur={() => touch(fieldId(rowId, 'duty'))}
          />
        </div>
        {rowErrors.length ? (
          <ul className="calc-row__errors">
            {rowErrors.map((item) => (
              <li key={item.id} id={`${item.id}-error`} className="calc-error">
                <strong>{fieldNames[item.key]}:</strong> {item.message}
              </li>
            ))}
          </ul>
        ) : null}
        {validation.notes[rowId] ? <p className="calc-row__note">{validation.notes[rowId]}</p> : null}
        {active && !rowHasError && daily > 0 ? (
          <p className="calc-row__sum">
            ≈ {kwh(daily)} kWh a day for {label.toLowerCase()}
          </p>
        ) : null}
      </>
    )
  }

  return (
    <>
      <Seo
        title={pageTitle}
        description={pageDescription}
        path="/load-calculator"
        jsonLd={[
          {
            id: 'ld-breadcrumb',
            data: breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Load calculator', path: '/load-calculator' },
            ]),
          },
          { id: 'ld-faq', data: faqJsonLd(faqs) },
          {
            id: 'ld-app',
            data: {
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'B-RUQ Pakistan solar load calculator',
              url: absoluteUrl('/load-calculator'),
              description: pageDescription,
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'Web',
              browserRequirements: 'Requires JavaScript',
              inLanguage: 'en',
              isAccessibleForFree: true,
              areaServed: { '@type': 'Country', name: 'Pakistan' },
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'PKR' },
              provider: { '@id': BUSINESS_ID },
            },
          },
        ]}
      />
      <div className="calc-page">
        <div className="page-hero">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Load calculator' },
            ]}
          />
          <h1>Solar load calculator for Pakistan</h1>
          <p>
            Three steps: your sun hours, your appliances, then your result. It is a preliminary
            estimate for one day and one night, not a final design.
          </p>
        </div>

        <form
          className="calc-layout"
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            void handleDownload()
          }}
        >
          <section className="section calc-step" aria-labelledby="step-sun">
            <h2 id="step-sun">
              <span className="calc-step__num">1</span> Your location
            </h2>
            <div className={`calc-sun${sunError ? ' has-error' : ''}`}>
              <span className="calc-label">
                <label htmlFor="sun-hours">How many peak sun hours does your city get?</label>
                <FieldHint text={FIELD_HINTS.sun} />
              </span>
              <input
                id="sun-hours"
                value={sunHours}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                required
                placeholder={`${SUN_MIN}–${SUN_MAX}, e.g. 5.5`}
                aria-invalid={sunError ? true : undefined}
                aria-describedby={sunError ? 'sun-hours-error' : 'sun-hours-help'}
                onChange={(event) => {
                  setPdfState('idle')
                  setSunHours(event.target.value)
                }}
                onBlur={() => touch('sun-hours')}
              />
              {sunError ? (
                <span className="calc-error" id="sun-hours-error">
                  {sunError}
                </span>
              ) : (
                <span className="calc-help" id="sun-hours-help">
                  Most of Pakistan gets 5 to 6.5. Required.
                </span>
              )}
            </div>
            <div className="calc-settings">
              <div className="calc-setting">
                <span className="calc-label">
                  <label htmlFor="calc-city">City</label>
                  <FieldHint text={FIELD_HINTS.city} />
                </span>
                <select id="calc-city" value={city} onChange={(event) => setCity(event.target.value)}>
                  {CITIES.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <details
              className="calc-advanced"
              open={advancedOpen}
              onToggle={(event) => setAdvancedOpen((event.target as HTMLDetailsElement).open)}
            >
              <summary>
                Advanced settings
                <span className="calc-advanced__now">
                  Day window {dayValid ? dayWindowNum : '—'} h
                  {yieldOverride.trim() && yieldValid ? `, yield ${yieldOverride.trim()}` : ''}
                </span>
              </summary>
              <div className="calc-settings">
                <div className={`calc-setting${errorFor('day-window') ? ' has-error' : ''}`}>
                  <span className="calc-label">
                    <label htmlFor="day-window">Day window (hours)</label>
                    <FieldHint text={FIELD_HINTS.dayWindow} />
                  </span>
                  <input
                    id="day-window"
                    value={dayWindow}
                    inputMode="decimal"
                    autoComplete="off"
                    aria-invalid={errorFor('day-window') ? true : undefined}
                    aria-describedby={errorFor('day-window') ? 'day-window-error' : undefined}
                    onChange={(event) => setDayWindow(event.target.value)}
                    onBlur={() => touch('day-window')}
                  />
                  {errorFor('day-window') ? (
                    <span className="calc-error" id="day-window-error">
                      {errorFor('day-window')}
                    </span>
                  ) : null}
                </div>
                <div className={`calc-setting${errorFor('yield-override') ? ' has-error' : ''}`}>
                  <span className="calc-label">
                    <label htmlFor="yield-override">Yield override</label>
                    <FieldHint text={FIELD_HINTS.yield} />
                  </span>
                  <input
                    id="yield-override"
                    value={yieldOverride}
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="Optional"
                    aria-invalid={errorFor('yield-override') ? true : undefined}
                    aria-describedby={errorFor('yield-override') ? 'yield-override-error' : undefined}
                    onChange={(event) => setYieldOverride(event.target.value)}
                    onBlur={() => touch('yield-override')}
                  />
                  {errorFor('yield-override') ? (
                    <span className="calc-error" id="yield-override-error">
                      {errorFor('yield-override')}
                    </span>
                  ) : null}
                </div>
                <p className="calc-note">
                  Night window {nightWindow} h. Day hours on each appliance must fit in {dayWindowNum} h, night
                  hours in {nightWindow} h.
                </p>
              </div>
            </details>
          </section>

          <section className="section calc-step" aria-labelledby="loads-heading">
            <h2 id="loads-heading">
              <span className="calc-step__num">2</span> Your appliances
            </h2>
            <p className="calc-step__intro">
              Set <strong>Qty</strong> above 0 for each appliance you use, then enter its watts and how many
              hours it runs. Rows left at 0 are skipped.
            </p>
            <p className="calc-tally" aria-live="polite">
              {validation.activeRows === 0
                ? 'No appliances added yet.'
                : `${validation.activeRows} appliance${validation.activeRows === 1 ? '' : 's'} added · ${Math.round(totalWatts).toLocaleString('en-US')} W connected`}
            </p>

            <div className="calc-grid">
              {APPLIANCES.map((item, index) => {
                const row = rows[index]
                const values = fields[item.id]
                return (
                  <div
                    className={`calc-row${row.qty > 0 ? ' is-active' : ''}`}
                    key={item.id}
                    role="group"
                    aria-label={item.label}
                  >
                    <strong>
                      {item.label}
                      {item.dutyRequired ? <span className="calc-row__tag">Running % needed</span> : null}
                    </strong>
                    <div className="calc-row__body">
                      {renderRow(item.id, item.label, values, row, {
                        dutyRequired: item.dutyRequired,
                        wattsPlaceholder: item.watts == null ? 'e.g. 100' : undefined,
                        onChange: (key, value) => setField(item.id, key, value),
                      })}
                    </div>
                  </div>
                )
              })}

              <div
                className={`calc-row calc-row--custom${rows[rows.length - 1].qty > 0 ? ' is-active' : ''}`}
                role="group"
                aria-label="Custom appliance"
              >
                <div className={`calc-field calc-field--name${errorFor(fieldId('custom', 'name')) ? ' has-error' : ''}`}>
                  <label htmlFor={fieldId('custom', 'name')}>Other appliance</label>
                  <input
                    id={fieldId('custom', 'name')}
                    value={custom.name}
                    placeholder="Name, e.g. Motor"
                    autoComplete="off"
                    aria-invalid={errorFor(fieldId('custom', 'name')) ? true : undefined}
                    aria-describedby={
                      errorFor(fieldId('custom', 'name')) ? `${fieldId('custom', 'name')}-error` : undefined
                    }
                    onChange={(event) => {
                      setPdfState('idle')
                      setCustom((current) => ({ ...current, name: event.target.value }))
                    }}
                    onBlur={() => touch(fieldId('custom', 'name'))}
                  />
                  {errorFor(fieldId('custom', 'name')) ? (
                    <span className="calc-error" id={`${fieldId('custom', 'name')}-error`}>
                      {errorFor(fieldId('custom', 'name'))}
                    </span>
                  ) : null}
                </div>
                <div className="calc-row__body">
                  {renderRow('custom', custom.name.trim() || 'this appliance', custom, rows[rows.length - 1], {
                    dutyRequired: false,
                    onChange: (key, value) => {
                      setPdfState('idle')
                      setCustom((current) => ({ ...current, [key]: value }))
                    },
                  })}
                </div>
              </div>
            </div>
          </section>

          <section className="calc-result" aria-labelledby="result-heading">
            <p className="eyebrow">
              <span className="calc-step__num">3</span> Suggestion
            </p>
            <h2 id="result-heading">Your result</h2>

            {submitted && issues.length > 0 ? (
              <div className="calc-summary" ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby="calc-summary-title">
                <p className="calc-summary__title" id="calc-summary-title">
                  Fix {issues.length === 1 ? 'this' : `these ${issues.length}`} before downloading the PDF:
                </p>
                <ul>
                  {issues.map((issue) => (
                    <li key={`${issue.fieldId}-${issue.message}`}>
                      <button type="button" className="calc-summary__link" onClick={() => focusField(issue)}>
                        <strong>{issue.where}:</strong> {issue.message}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {idea ? (
              <div className="calc-result__rows" aria-live="polite">
                <article>
                  <span>Status</span>
                  <strong>
                    {issues.length > 0
                      ? `${issues.length} thing${issues.length === 1 ? '' : 's'} to fix`
                      : 'Ready — preliminary estimate'}
                  </strong>
                </article>
                <article>
                  <span>Daily energy</span>
                  <strong>{kwh(idea.dailyKwh)} kWh</strong>
                  <p>
                    Day {kwh(idea.dayKwh)} kWh, night {kwh(idea.nightKwh)} kWh.
                  </p>
                </article>
                <article>
                  <span>Peak watts</span>
                  <strong>{Math.round(idea.peakW).toLocaleString('en-US')} W</strong>
                  <p>
                    Day {Math.round(idea.peakDayW).toLocaleString('en-US')} W, night{' '}
                    {Math.round(idea.peakNightW).toLocaleString('en-US')} W.
                  </p>
                </article>
                <article>
                  <span>Solar panels</span>
                  <strong>{plateLine(idea.plateCount)}</strong>
                  <p>{plateUseLine(idea.plateCount)}</p>
                </article>
                <article>
                  <span>Battery</span>
                  <strong>
                    {idea.pack ? <Link to={idea.pack.path}>{batteryLine(idea)}</Link> : batteryLine(idea)}
                  </strong>
                  {idea.batteryRequired ? <p>{idea.voltage} V</p> : null}
                </article>
                <article>
                  <span>Inverter</span>
                  <strong>{inverterLine(idea)}</strong>
                </article>
                <article>
                  <span>BMS</span>
                  <strong>
                    <Link to="/products/bms">{bmsLine(idea)}</Link>
                  </strong>
                </article>
                <article>
                  <span>Based on</span>
                  <p>
                    Sun hours {idea.sunHours}. Yield {kwh(idea.yieldHours)}
                    {idea.yieldOverridden ? ' from your override' : ' from sun hours × 0.75'}. Day window{' '}
                    {idea.dayWindow} h, night window {idea.nightWindow} h. One night of storage.
                  </p>
                </article>
              </div>
            ) : (
              <p className="calc-result__note">
                Start with step 1: enter your city's peak sun hours ({SUN_MIN}–{SUN_MAX}). Your result appears here
                as you type.
              </p>
            )}
            {issues.length === 0 && idea?.warnings.length ? (
              <ul className="calc-result__warns">
                {idea.warnings.map((warning) => (
                  <li className="calc-result__warn" key={warning}>
                    {warning}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="calc-actions">
              <button
                type="submit"
                className={`btn btn--gold${ready ? '' : ' is-blocked'}`}
                aria-describedby="calc-pdf-status"
                disabled={pdfState === 'saving'}
              >
                {pdfState === 'saving' ? 'Preparing PDF…' : 'Download PDF'}
              </button>
              <WhatsAppButton
                message={
                  idea && issues.length === 0
                    ? quoteText(idea)
                    : 'Assalam o Alaikum B-RUQ,\nI would like a quote for a solar load in Pakistan.'
                }
                label="Request quote"
              />
              <button type="button" className="btn btn--ghost calc-reset" onClick={resetForm}>
                Start over
              </button>
            </div>
            <p
              id="calc-pdf-status"
              className={`calc-status${pdfState === 'error' ? ' is-error' : ''}${pdfState === 'saved' ? ' is-ok' : ''}`}
              aria-live="polite"
            >
              {pdfState === 'saved'
                ? 'Saved b-ruq-solar-assessment.pdf to your downloads.'
                : pdfState === 'error'
                  ? 'The PDF did not download. Try again, or use Request quote to send the summary on WhatsApp.'
                  : ready
                    ? 'Everything looks good. Download the PDF or send it on WhatsApp.'
                    : issues.length > 0
                      ? `${issues.length} thing${issues.length === 1 ? '' : 's'} to fix first. Click Download PDF to see the list.`
                      : null}
            </p>
          </section>
        </form>
      </div>

      <div className="section">
        <FaqBlock title="Calculator questions" faqs={faqs} open />
      </div>
    </>
  )
}
