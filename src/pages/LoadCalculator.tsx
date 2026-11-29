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
import { downloadLoadPdf } from '../lib/loadPdf'
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from '../lib/seo'

const pageTitle = 'Solar Load Calculator Pakistan | Panels, Battery & BMS Size | B-RUQ'
const pageDescription =
  'Free solar load calculator for Pakistan. Enter your appliances to estimate solar panels, lithium battery kWh, inverter and BMS size, then download a PDF.'

const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Peshawar', 'Quetta']

const faqs = [
  {
    question: 'Is this a final solar design?',
    answer: 'No. It is a preliminary estimate for one day and one night. It is not a final design.',
  },
]

interface RowFields {
  qty: string
  watts: string
  dayHours: string
  nightHours: string
  duty: string
}

function blankRow(duty: string): RowFields {
  return { qty: '0', watts: '', dayHours: '', nightHours: '', duty }
}

function num(value: string): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

const FIELD_HINTS = {
  sun: 'Peak sun hours that city gets in the design month, from 2 to 7. The city does not set this number.',
  city: 'The city does not set the sun hours.',
  yield: 'Optional. A number here skips the 0.75 factor.',
  dayWindow: 'The sun hours of the day. Default is 8.',
  qty: 'How many of this appliance.',
  watts: 'Watts for one of this appliance.',
  dayHours: 'Hours it runs during the day window.',
  nightHours: 'Hours it runs outside the day window.',
  duty: 'Percent of the time the appliance actually runs. A fridge starts blank.',
} as const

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
        aria-label={text}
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
  label,
  hint,
  value,
  kind,
  placeholder,
  defaultValue,
  onChange,
}: {
  label: string
  hint: string
  value: string
  kind: 'count' | 'number'
  placeholder?: string
  defaultValue?: string
  onChange: (value: string) => void
}) {
  const clearedDefault = useRef(false)
  const inputId = useId()
  return (
    <div className="calc-field">
      <span className="calc-label">
        <label htmlFor={inputId}>{label}</label>
        <FieldHint text={hint} />
      </span>
      <input
        id={inputId}
        type={kind === 'count' ? 'number' : 'text'}
        min={kind === 'count' ? 0 : undefined}
        step={kind === 'count' ? 1 : undefined}
        inputMode={kind === 'count' ? 'numeric' : 'decimal'}
        value={value}
        placeholder={placeholder}
        onFocus={() => {
          if (kind !== 'count' || defaultValue == null || value !== defaultValue) return
          clearedDefault.current = true
          onChange('')
        }}
        onBlur={() => {
          if (kind !== 'count' || defaultValue == null) return
          if (value.trim() === '' || clearedDefault.current) onChange(defaultValue)
          clearedDefault.current = false
        }}
        onChange={(event) => {
          clearedDefault.current = false
          onChange(event.target.value)
        }}
      />
    </div>
  )
}

export function LoadCalculator() {
  const [city, setCity] = useState(CITIES[0])
  const [sunHours, setSunHours] = useState('')
  const [yieldOverride, setYieldOverride] = useState('')
  const [dayWindow, setDayWindow] = useState('8')
  const [fields, setFields] = useState<Record<string, RowFields>>(() =>
    Object.fromEntries(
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
    ),
  )
  const [custom, setCustom] = useState<RowFields & { name: string }>({
    name: '',
    ...blankRow('100'),
  })
  const [pdfError, setPdfError] = useState('')

  const idea = useMemo(() => {
    const sun = sunHours.trim() === '' ? null : num(sunHours)
    const override = yieldOverride.trim() === '' ? null : num(yieldOverride)
    const rows: LoadRow[] = [
      ...APPLIANCES.map((item) => {
        const row = fields[item.id]
        return {
          label: item.label,
          qty: Math.max(0, Math.floor(num(row.qty))),
          watts: num(row.watts),
          wattsBlank: row.watts.trim() === '',
          dayHours: Math.max(0, num(row.dayHours)),
          nightHours: Math.max(0, num(row.nightHours)),
          duty: row.duty.trim() === '' ? 0 : num(row.duty),
          dutyBlank: row.duty.trim() === '',
          dutyRequired: item.dutyRequired,
          motor: item.motor,
        }
      }),
      {
        label: custom.name.trim() || 'Custom',
        qty: Math.max(0, Math.floor(num(custom.qty))),
        watts: num(custom.watts),
        wattsBlank: custom.watts.trim() === '',
        dayHours: Math.max(0, num(custom.dayHours)),
        nightHours: Math.max(0, num(custom.nightHours)),
        duty: custom.duty.trim() === '' ? 100 : num(custom.duty),
        dutyBlank: false,
        dutyRequired: false,
        motor: false,
      },
    ]
    return buildEstimate({
      sunHours: sun,
      yieldOverride: override,
      dayWindow: dayWindow.trim() === '' ? 8 : num(dayWindow),
      rows,
    })
  }, [sunHours, yieldOverride, dayWindow, fields, custom])

  function setField(id: string, key: keyof RowFields, value: string) {
    setFields((current) => ({ ...current, [id]: { ...current[id], [key]: value } }))
  }

  const nightWindow = 24 - (dayWindow.trim() === '' ? 8 : num(dayWindow))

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
              provider: { '@id': 'https://b-ruq.com/#business' },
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
            A preliminary estimate for one day and one night. It is not a final design.
          </p>
        </div>

        <div className="calc-layout">
          <section className="section" aria-labelledby="loads-heading">
            <div className="calc-sun">
              <span className="calc-label">
                <label htmlFor="sun-hours">How many hours of sun does your city get?</label>
                <FieldHint text={FIELD_HINTS.sun} />
              </span>
              <input
                id="sun-hours"
                value={sunHours}
                type="number"
                inputMode="decimal"
                min={2}
                max={7}
                step={0.1}
                required
                placeholder="2.0–7.0"
                onChange={(event) => setSunHours(event.target.value)}
              />
            </div>
            <h2 id="loads-heading">Your loads</h2>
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
              <div className="calc-setting">
                <span className="calc-label">
                  <label htmlFor="yield-override">Yield override</label>
                  <FieldHint text={FIELD_HINTS.yield} />
                </span>
                <input
                  id="yield-override"
                  value={yieldOverride}
                  inputMode="decimal"
                  placeholder="Optional"
                  onChange={(event) => setYieldOverride(event.target.value)}
                />
              </div>
              <div className="calc-setting">
                <span className="calc-label">
                  <label htmlFor="day-window">Day window</label>
                  <FieldHint text={FIELD_HINTS.dayWindow} />
                </span>
                <input
                  id="day-window"
                  value={dayWindow}
                  inputMode="decimal"
                  onChange={(event) => setDayWindow(event.target.value)}
                />
              </div>
              <p className="calc-note">Night window {nightWindow} h. The city does not set the sun hours.</p>
            </div>

            <div className="calc-grid">
              {APPLIANCES.map((item) => (
                <div className="calc-row" key={item.id}>
                  <strong>{item.label}</strong>
                  <div className="calc-fields">
                    <NumericInput
                      label="Qty"
                      hint={FIELD_HINTS.qty}
                      kind="count"
                      value={fields[item.id].qty}
                      defaultValue="0"
                      onChange={(value) => setField(item.id, 'qty', value)}
                    />
                    <NumericInput
                      label="Watts"
                      hint={FIELD_HINTS.watts}
                      kind="number"
                      value={fields[item.id].watts}
                      placeholder={item.watts == null ? 'Type watts' : undefined}
                      onChange={(value) => setField(item.id, 'watts', value)}
                    />
                    <NumericInput
                      label="Day h"
                      hint={FIELD_HINTS.dayHours}
                      kind="number"
                      value={fields[item.id].dayHours}
                      onChange={(value) => setField(item.id, 'dayHours', value)}
                    />
                    <NumericInput
                      label="Night h"
                      hint={FIELD_HINTS.nightHours}
                      kind="number"
                      value={fields[item.id].nightHours}
                      onChange={(value) => setField(item.id, 'nightHours', value)}
                    />
                    <NumericInput
                      label="Duty %"
                      hint={FIELD_HINTS.duty}
                      kind="number"
                      value={fields[item.id].duty}
                      placeholder={item.dutyRequired ? 'Required' : undefined}
                      onChange={(value) => setField(item.id, 'duty', value)}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="calc-machine">
              <strong>Custom</strong>
              <div className="calc-fields">
                <label>
                  Name
                  <input
                    value={custom.name}
                    onChange={(event) => setCustom((row) => ({ ...row, name: event.target.value }))}
                  />
                </label>
                <NumericInput
                  label="Qty"
                  hint={FIELD_HINTS.qty}
                  kind="count"
                  value={custom.qty}
                  defaultValue="0"
                  onChange={(value) => setCustom((row) => ({ ...row, qty: value }))}
                />
                <NumericInput
                  label="Watts"
                  hint={FIELD_HINTS.watts}
                  kind="number"
                  value={custom.watts}
                  placeholder="Type watts"
                  onChange={(value) => setCustom((row) => ({ ...row, watts: value }))}
                />
                <NumericInput
                  label="Day h"
                  hint={FIELD_HINTS.dayHours}
                  kind="number"
                  value={custom.dayHours}
                  onChange={(value) => setCustom((row) => ({ ...row, dayHours: value }))}
                />
                <NumericInput
                  label="Night h"
                  hint={FIELD_HINTS.nightHours}
                  kind="number"
                  value={custom.nightHours}
                  onChange={(value) => setCustom((row) => ({ ...row, nightHours: value }))}
                />
                <NumericInput
                  label="Duty %"
                  hint={FIELD_HINTS.duty}
                  kind="number"
                  value={custom.duty}
                  onChange={(value) => setCustom((row) => ({ ...row, duty: value }))}
                />
              </div>
            </div>
          </section>
        </div>

        <section className="calc-result" aria-live="polite" aria-labelledby="result-heading">
          <p className="eyebrow">Suggestion</p>
          <h2 id="result-heading">Your result</h2>
          {idea ? (
            <div className="calc-result__rows">
              <article>
                <span>Status</span>
                <strong>{idea.incomplete ? 'Incomplete' : 'Preliminary estimate'}</strong>
              </article>
              <article>
                <span>Daily energy</span>
                <strong>
                  {kwh(idea.dailyKwh)} kWh
                </strong>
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
                <span>Confirm</span>
                <p>
                  Sun hours {idea.sunHours}. Yield {kwh(idea.yieldHours)}
                  {idea.yieldOverridden ? ' from your override' : ' from sun hours × 0.75'}. Day window{' '}
                  {idea.dayWindow} h, night window {idea.nightWindow} h. One night of storage.
                </p>
              </article>
            </div>
          ) : (
            <p className="calc-result__note">Answer how many hours of sun your city gets, from 2.0 to 7.0.</p>
          )}
          {idea?.warnings.map((warning) => (
            <p className="calc-result__warn" key={warning}>
              {warning}
            </p>
          ))}
          <div className="calc-actions">
            <button
              type="button"
              className="btn btn--gold"
              disabled={!idea || idea.incomplete}
              onClick={() => {
                if (!idea || idea.incomplete) return
                setPdfError('')
                downloadLoadPdf(idea).catch(() =>
                  setPdfError('The PDF did not download. Try again, or WhatsApp the summary.'),
                )
              }}
            >
              Download PDF
            </button>
            <WhatsAppButton
              message={
                idea
                  ? quoteText(idea)
                  : 'Assalam o Alaikum B-RUQ,\nI would like a quote for a solar load in Pakistan.'
              }
              label="Request quote"
            />
          </div>
          {pdfError ? <p className="calc-result__warn">{pdfError}</p> : null}
        </section>
      </div>

      <div className="section">
        <FaqBlock title="Calculator questions" faqs={faqs} open />
      </div>
    </>
  )
}
