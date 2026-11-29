import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { FaqBlock } from '../components/FaqBlock'
import { WhatsAppButton } from '../components/WhatsAppButton'
import {
  APPLIANCES,
  batteryLine,
  bmsLine,
  buildIdea,
  plateLine,
  quoteText,
  type LoadLine,
} from '../lib/loadEstimate'
import { downloadLoadPdf } from '../lib/loadPdf'
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from '../lib/seo'

const pageTitle = 'Pakistan Solar Load Sizing | Panels, Lithium Battery & BMS | B-RUQ'
const pageDescription =
  'Size solar panels, a lithium battery, and BMS current for a day in Pakistan. It is not a final design.'

const faqs = [
  {
    question: 'Is this a final solar design?',
    answer: 'An idea for a full off-grid day in Pakistan. It is not a final design.',
  },
]

interface Fields {
  count: string
  watts: string
  hours: string
}

interface Machine {
  id: string
  name: string
  count: string
  watts: string
  hours: string
}

function num(value: string): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
}

function numberError(value: string, kind: 'count' | 'watts' | 'hours'): string {
  const text = value.trim()
  if (text === '') return ''
  if (kind === 'count') {
    if (!/^\d+$/.test(text)) return 'Use a whole number, 0 or more.'
    return ''
  }
  if (!/^\d+(\.\d+)?$/.test(text)) return 'Enter a number.'
  if (Number(text) < 0) return 'Use 0 or more.'
  if (kind === 'hours' && Number(text) > 24) return 'Use 24 hours or less.'
  return ''
}

function NumericInput({
  label,
  value,
  kind,
  placeholder,
  onChange,
}: {
  label: string
  value: string
  kind: 'count' | 'watts' | 'hours'
  placeholder?: string
  onChange: (value: string) => void
}) {
  const error = numberError(value, kind)
  return (
    <label>
      {label}
      <input
        type={kind === 'count' ? 'number' : 'text'}
        min={kind === 'count' ? 0 : undefined}
        step={kind === 'count' ? 1 : undefined}
        inputMode={kind === 'count' ? 'numeric' : 'decimal'}
        value={value}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? <span className="calc-error">{error}</span> : null}
    </label>
  )
}

export function LoadCalculator() {
  const [fields, setFields] = useState<Record<string, Fields>>(() =>
    Object.fromEntries(
      APPLIANCES.map((item) => [
        item.id,
        { count: '0', watts: item.watts == null ? '' : String(item.watts), hours: '' },
      ]),
    ),
  )
  const [machines, setMachines] = useState<Machine[]>([
    { id: 'machine-1', name: '', count: '1', watts: '', hours: '' },
  ])
  const [pdfError, setPdfError] = useState('')

  const draft = useMemo(() => {
    const lines: LoadLine[] = []
    const skipped: string[] = []
    let acCount = 0
    APPLIANCES.forEach((item) => {
      const row = fields[item.id]
      if (
        numberError(row.count, 'count') ||
        numberError(row.watts, 'watts') ||
        numberError(row.hours, 'hours')
      ) {
        return
      }
      const count = num(row.count)
      const watts = num(row.watts)
      const hours = num(row.hours)
      if (item.id === 'ac1' || item.id === 'ac15') acCount += count
      if (count <= 0) return
      if (watts <= 0 || hours <= 0) {
        skipped.push(item.label)
        return
      }
      lines.push({ label: item.label, count, watts, hours })
    })
    machines.forEach((machine, index) => {
      if (
        numberError(machine.count, 'count') ||
        numberError(machine.watts, 'watts') ||
        numberError(machine.hours, 'hours')
      ) {
        return
      }
      const count = num(machine.count)
      const watts = num(machine.watts)
      const hours = num(machine.hours)
      const label = machine.name.trim() || `Other machine ${index + 1}`
      if (!machine.name.trim() && watts <= 0 && hours <= 0) return
      if (count <= 0 || watts <= 0 || hours <= 0) {
        skipped.push(label)
        return
      }
      lines.push({ label, count, watts, hours })
    })
    return { idea: buildIdea(lines, acCount), skipped }
  }, [fields, machines])

  const idea = draft.idea

  function setField(id: string, key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [id]: { ...current[id], [key]: value } }))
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
        <h1>Pakistan load calculator</h1>
        <p>
          An idea for a full off-grid day in Pakistan. It is not a final design.
          See <Link to="/products/lithium-batteries">LiFePO4 packs</Link>,{' '}
          <Link to="/products/bms">BMS boards</Link>,{' '}
          <Link to="/products/solar-panels">solar panels</Link>, and{' '}
          <Link to="/blog/how-to-size-solar-system-from-appliance-loads">how sizing works</Link>.
          EV bike and car packs are quoted upon contact.
        </p>
      </div>

      <div className="calc-layout">
      <section className="section" aria-labelledby="loads-heading">
        <h2 id="loads-heading">Your loads</h2>
        <div className="calc-grid">
          {APPLIANCES.map((item) => (
            <div className="calc-row" key={item.id}>
              <strong>{item.label}</strong>
              <div className="calc-fields">
                <NumericInput
                  label="Count"
                  kind="count"
                  value={fields[item.id].count}
                  onChange={(value) => setField(item.id, 'count', value)}
                />
                <NumericInput
                  label="Watts"
                  kind="watts"
                  value={fields[item.id].watts}
                  placeholder={item.watts == null ? 'Type watts' : undefined}
                  onChange={(value) => setField(item.id, 'watts', value)}
                />
                <NumericInput
                  label="Hours"
                  kind="hours"
                  value={fields[item.id].hours}
                  placeholder="0–24"
                  onChange={(value) => setField(item.id, 'hours', value)}
                />
              </div>
              {item.note ? <p className="calc-note">{item.note}</p> : null}
            </div>
          ))}
        </div>

        <div className="calc-machine">
          <strong>Other machine</strong>
          <p className="calc-note">Type the name and the watts yourself.</p>
          {machines.map((machine) => (
            <div className="calc-fields" key={machine.id}>
              <label>
                Name
                <input
                  value={machine.name}
                  onChange={(event) =>
                    setMachines((current) =>
                      current.map((item) =>
                        item.id === machine.id ? { ...item, name: event.target.value } : item,
                      ),
                    )
                  }
                />
              </label>
              <NumericInput
                label="Count"
                kind="count"
                value={machine.count}
                onChange={(value) =>
                  setMachines((current) =>
                    current.map((item) => (item.id === machine.id ? { ...item, count: value } : item)),
                  )
                }
              />
              <NumericInput
                label="Watts"
                kind="watts"
                value={machine.watts}
                placeholder="Type watts"
                onChange={(value) =>
                  setMachines((current) =>
                    current.map((item) => (item.id === machine.id ? { ...item, watts: value } : item)),
                  )
                }
              />
              <NumericInput
                label="Hours"
                kind="hours"
                value={machine.hours}
                placeholder="0–24"
                onChange={(value) =>
                  setMachines((current) =>
                    current.map((item) => (item.id === machine.id ? { ...item, hours: value } : item)),
                  )
                }
              />
            </div>
          ))}
          <button
            type="button"
            className="btn btn--gold"
            onClick={() =>
              setMachines((current) => [
                ...current,
                { id: `machine-${current.length + 1}`, name: '', count: '1', watts: '', hours: '' },
              ])
            }
          >
            Add another machine
          </button>
        </div>
      </section>
      </div>

      <section className="calc-result" aria-live="polite" aria-labelledby="result-heading">
        <p className="eyebrow">Suggestion</p>
        <h2 id="result-heading">Your result</h2>
        <div className="calc-result__rows">
          <article>
            <span>Solar plates</span>
            <strong>{idea ? plateLine(idea) : '—'}</strong>
          </article>
          <article>
            <span>Battery pack</span>
            <strong>
              {idea?.pack ? <Link to={idea.pack.path}>{batteryLine(idea)}</Link> : idea ? batteryLine(idea) : '—'}
            </strong>
          </article>
          <article>
            <span>BMS</span>
            <strong>
              {idea?.sixteenS ? (
                <Link to="/products/bms">{bmsLine(idea)}</Link>
              ) : idea?.bms ? (
                <Link to={idea.bms.path}>{bmsLine(idea)}</Link>
              ) : idea ? (
                bmsLine(idea)
              ) : (
                '—'
              )}
            </strong>
          </article>
        </div>
        {draft.skipped.length > 0 ? (
          <p className="calc-result__warn">Still need watts and hours before these count: {draft.skipped.join(', ')}.</p>
        ) : null}
        <div className="calc-actions">
          <button
            type="button"
            className="btn btn--gold"
            disabled={!idea}
            onClick={() => {
              if (!idea) return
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
