import type { jsPDF } from 'jspdf'
import { SITE } from '../data/site'
import { PANEL_WATTS, batteryLine, bmsLine, inverterLine, plateUseLine, round1, type LoadIdea } from './loadEstimate'

async function logoDataUrl(): Promise<string | null> {
  try {
    const response = await fetch('/images/b-ruq-logo-512.png')
    if (!response.ok) return null
    const blob = await response.blob()
    return await new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null)
      reader.onerror = () => resolve(null)
      reader.readAsDataURL(blob)
    })
  } catch {
    return null
  }
}

/** Helvetica is WinAnsi. Keep the sample's punctuation when the font can draw it. */
function pdfText(value: string): string {
  return value
    .replace(/\u00d7/g, 'x')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
}

type RGB = readonly [number, number, number]

const NAVY: RGB = [15, 29, 51]
const FOOTER: RGB = [15, 31, 56]
const TABLE: RGB = [31, 59, 91]
const GOLD: RGB = [214, 165, 45]
const INK: RGB = [20, 32, 51]
const MUTED: RGB = [90, 104, 122]
const SILVER: RGB = [206, 214, 224]
const BOX: RGB = [242, 246, 249]
const CREAM: RGB = [255, 248, 232]
const LINE: RGB = [214, 221, 229]
const WHITE: RGB = [255, 255, 255]

function fill(doc: jsPDF, color: RGB) {
  doc.setFillColor(color[0], color[1], color[2])
}

function ink(doc: jsPDF, color: RGB) {
  doc.setTextColor(color[0], color[1], color[2])
}

function stroke(doc: jsPDF, color: RGB) {
  doc.setDrawColor(color[0], color[1], color[2])
}

function group(value: number): string {
  return Math.round(value).toLocaleString('en-US')
}

function wattsLabel(watts: number): string {
  if (Number.isInteger(watts)) return `${group(watts)} W`
  return `${round1(watts).toLocaleString('en-US')} W`
}

function hoursLabel(hours: number): string {
  if (Number.isInteger(hours)) return String(hours)
  return String(round1(hours))
}

function quantityLabel(count: number): string {
  return Math.round(count).toLocaleString('en-US')
}

function solarLines(idea: LoadIdea): [string, string] {
  return [
    `${quantityLabel(idea.plateCount)} x ${PANEL_WATTS} W`,
    plateUseLine(idea.plateCount),
  ]
}

const NOTE_TITLE = 'DESIGN VALIDATION REQUIRED'
const NOTE_BODY =
  'This is an initial sizing concept, not a final engineering design. Before purchase or installation, verify the actual appliance demand and operating schedule, inverter output and surge capability, battery discharge limits, BMS current rating, PV string configuration, protection devices, cable sizing, earthing and site conditions.'

const INPUT_INTRO =
  'The table below reflects the appliance quantities, rated wattages and daily operating hours supplied for this assessment.'
const EQUIP_INTRO =
  'These recommendations are reproduced from the supplied assessment and should be validated against the actual load profile and equipment datasheets.'

type Column = { label: string; width: number; align: 'left' | 'center' | 'right' }

function splitWidths(total: number, weights: number[]): number[] {
  const sum = weights.reduce((width, weight) => width + weight, 0)
  const widths = weights.map((weight) => Math.round(((total * weight) / sum) * 10) / 10)
  const used = widths.slice(0, -1).reduce((a, b) => a + b, 0)
  widths[widths.length - 1] = Math.round((total - used) * 10) / 10
  return widths
}

function cellX(x: number, width: number, align: Column['align'], pad: number): number {
  if (align === 'right') return x + width - pad
  if (align === 'center') return x + width / 2
  return x + pad
}

export function drawLoadQuote(doc: jsPDF, idea: LoadIdea, logo: string | null) {
  const pageW = doc.internal.pageSize.getWidth()
  const pageH = doc.internal.pageSize.getHeight()
  const margin = 16.7
  const contentW = pageW - margin * 2
  const headerH = 29.4
  const goldH = 1.45
  const footerH = 40
  const footerTop = pageH - footerH

  fill(doc, WHITE)
  doc.rect(0, 0, pageW, pageH, 'F')

  drawHeader(doc, pageW, headerH, goldH, margin, contentW, logo)

  const inputWidths = splitWidths(contentW, [32, 14, 18, 18, 18])
  const inputCols: Column[] = [
    { label: 'APPLIANCE', width: inputWidths[0], align: 'left' },
    { label: 'QTY', width: inputWidths[1], align: 'center' },
    { label: 'WATTS', width: inputWidths[2], align: 'center' },
    { label: 'DAY H', width: inputWidths[3], align: 'center' },
    { label: 'NIGHT H', width: inputWidths[4], align: 'center' },
  ]
  const resultWidths = splitWidths(contentW, [36, 64])
  const resultCols: Column[] = [
    { label: 'EQUIPMENT', width: resultWidths[0], align: 'left' },
    { label: 'PRELIMINARY RECOMMENDATION', width: resultWidths[1], align: 'left' },
  ]

  const valueAlign: Column['align'][] = ['left', 'center', 'center', 'center', 'center']
  const inputRows = idea.lines.map((line) => [
    pdfText(line.label),
    quantityLabel(line.qty),
    wattsLabel(line.watts),
    hoursLabel(line.dayHours),
    hoursLabel(line.nightHours),
  ])
  const [panelMain, panelNote] = solarLines(idea)
  const batteryText = pdfText(batteryLine(idea))
  const inverterText = pdfText(inverterLine(idea))
  const bmsText = pdfText(bmsLine(idea))

  const chrome = 108
  const noteH = 26
  const equipChrome = 8.6 + 13.2 + 9.6 * 3
  let rowH = 9.8
  const available = footerTop - (headerH + goldH) - chrome - noteH - equipChrome - 8
  if (inputRows.length * rowH > available) {
    rowH = Math.max(6.2, available / Math.max(inputRows.length, 1))
  }

  let y = headerH + goldH + 10.2
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8)
  ink(doc, MUTED)
  doc.setCharSpace(0.6)
  doc.text('CUSTOMER LOAD PROFILE', margin, y)
  doc.setCharSpace(0)

  y += 8.2
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(18)
  ink(doc, NAVY)
  doc.text('Solar System Assessment', margin, y)

  y += 5.6
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  ink(doc, MUTED)
  doc.text('Appliance inputs and preliminary equipment recommendations', margin, y)

  y += 6.4
  drawInfoBoxes(doc, margin, y, contentW)
  y += 13.6 + 7.2

  y = drawSection(
    doc,
    margin,
    contentW,
    y,
    '01 Appliance load inputs',
    INPUT_INTRO,
  )
  y = drawGrid(doc, margin, y, inputCols, inputRows, rowH, valueAlign)
  y += 8

  y = drawSection(
    doc,
    margin,
    contentW,
    y,
    '02 Recommended equipment',
    EQUIP_INTRO,
  )
  y = drawEquipment(doc, margin, y, resultCols, panelMain, panelNote, batteryText, inverterText, bmsText)
  y += 6.5
  drawNote(doc, margin, y, contentW, Math.min(28, footerTop - y - 4))
  drawFooter(doc, pageW, footerTop, footerH, margin, contentW)
}

function drawHeader(
  doc: jsPDF,
  pageW: number,
  headerH: number,
  goldH: number,
  margin: number,
  contentW: number,
  logo: string | null,
) {
  fill(doc, NAVY)
  doc.rect(0, 0, pageW, headerH, 'F')
  fill(doc, GOLD)
  doc.rect(0, headerH, pageW, goldH, 'F')

  const cardX = margin
  const cardY = 6.1
  const cardW = 26.2
  const cardH = 17.4
  fill(doc, WHITE)
  doc.roundedRect(cardX, cardY, cardW, cardH, 1.3, 1.3, 'F')
  if (logo) {
    try {
      const pad = 0.7
      doc.addImage(logo, 'PNG', cardX + pad, cardY + pad, cardW - pad * 2, cardH - pad * 2)
    } catch {
      /* header still names the company */
    }
  }

  const nameX = cardX + cardW + 4.2
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12.5)
  ink(doc, WHITE)
  doc.text('B-RUQ LITHIUM BATTERIES', nameX, 14.2)
  doc.setFont('helvetica', 'italic')
  doc.setFontSize(9)
  ink(doc, SILVER)
  doc.text('Power Today... Better Tomorrow', nameX, 19.6)

  const right = margin + contentW
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8)
  ink(doc, GOLD)
  doc.setCharSpace(0.35)
  doc.text('SOLAR SYSTEM ASSESSMENT', right, 13.2, { align: 'right' })
  doc.setCharSpace(0.2)
  ink(doc, WHITE)
  doc.text('PRELIMINARY CUSTOMER REPORT', right, 18.2, { align: 'right' })
  doc.setCharSpace(0)
}

function drawInfoBoxes(doc: jsPDF, x: number, y: number, width: number) {
  const height = 13.6
  fill(doc, BOX)
  doc.rect(x, y, width, height, 'F')
  stroke(doc, LINE)
  doc.setLineWidth(0.2)
  const col = width / 3
  doc.line(x + col, y + 2.2, x + col, y + height - 2.2)
  doc.line(x + col * 2, y + 2.2, x + col * 2, y + height - 2.2)

  const boxes: [string, string][] = [
    ['REPORT STATUS', 'Preliminary estimate'],
    ['SYSTEM MARKET', 'Pakistan'],
    ['PANEL MODEL BASIS', '555 W per panel'],
  ]
  boxes.forEach(([label, value], index) => {
    const left = x + index * col + 3.2
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(7)
    ink(doc, MUTED)
    doc.setCharSpace(0.35)
    doc.text(label, left, y + 5)
    doc.setCharSpace(0)
    doc.setFontSize(11)
    ink(doc, NAVY)
    doc.text(value, left, y + 10.2)
  })
}

function drawSection(doc: jsPDF, x: number, width: number, y: number, title: string, intro: string): number {
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  ink(doc, NAVY)
  doc.text(title, x, y)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  ink(doc, MUTED)
  const lines = doc.splitTextToSize(intro, width)
  doc.text(lines, x, y + 4.6)
  return y + 4.6 + lines.length * 3.5 + 2.2
}

function drawGrid(
  doc: jsPDF,
  x: number,
  y: number,
  cols: Column[],
  rows: string[][],
  rowH: number,
  valueAlign: Column['align'][],
): number {
  const tableW = cols.reduce((sum, col) => sum + col.width, 0)
  const headerH = Math.max(8.2, rowH * 0.86)
  const pad = 2.6

  fill(doc, TABLE)
  doc.rect(x, y, tableW, headerH, 'F')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(7.4)
  ink(doc, WHITE)
  let cursor = x
  cols.forEach((col) => {
    doc.text(col.label, cellX(cursor, col.width, col.align, pad), y + headerH * 0.64, { align: col.align })
    cursor += col.width
  })

  rows.forEach((row, index) => {
    const top = y + headerH + index * rowH
    fill(doc, index % 2 === 0 ? WHITE : BOX)
    doc.rect(x, top, tableW, rowH, 'F')
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    ink(doc, INK)
    let cell = x
    row.forEach((value, column) => {
      const align = valueAlign[column] ?? 'left'
      doc.text(value, cellX(cell, cols[column].width, align, pad), top + rowH * 0.64, { align })
      cell += cols[column].width
    })
  })

  const tableH = headerH + rows.length * rowH
  stroke(doc, LINE)
  doc.setLineWidth(0.25)
  doc.rect(x, y, tableW, tableH)
  let lineX = x
  cols.forEach((col, index) => {
    if (index > 0) doc.line(lineX, y, lineX, y + tableH)
    lineX += col.width
  })
  for (let row = 1; row <= rows.length; row += 1) {
    const lineY = y + headerH + (row - 1) * rowH
    doc.line(x, lineY, x + tableW, lineY)
  }
  return y + tableH
}

function drawEquipment(
  doc: jsPDF,
  x: number,
  y: number,
  cols: Column[],
  panelMain: string,
  panelNote: string,
  battery: string,
  inverter: string,
  bms: string,
): number {
  const tableW = cols[0].width + cols[1].width
  const headerH = 8.6
  const solarH = 13.2
  const rowH = 9.6
  const pad = 2.6
  const rows = [
    { label: 'Solar panels', height: solarH },
    { label: 'Battery storage', height: rowH },
    { label: 'Inverter', height: rowH },
    { label: 'Battery management', height: rowH },
  ]

  fill(doc, TABLE)
  doc.rect(x, y, tableW, headerH, 'F')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(7.4)
  ink(doc, WHITE)
  doc.text(cols[0].label, x + pad, y + headerH * 0.64)
  doc.text(cols[1].label, x + cols[0].width + pad, y + headerH * 0.64)

  let top = y + headerH
  rows.forEach((row, index) => {
    fill(doc, index % 2 === 0 ? WHITE : BOX)
    doc.rect(x, top, tableW, row.height, 'F')
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9.5)
    ink(doc, INK)
    doc.text(row.label, x + pad, top + row.height * 0.58)
    const valueX = x + cols[0].width + pad
    if (index === 0) {
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(9.5)
      doc.text(panelMain, valueX, top + 5)
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(7.4)
      ink(doc, MUTED)
      doc.text(panelNote, valueX, top + 9.2)
      ink(doc, INK)
    } else {
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(9.5)
      const text = index === 1 ? battery : index === 2 ? inverter : bms
      doc.text(text, valueX, top + row.height * 0.62)
    }
    top += row.height
  })

  const tableH = top - y
  stroke(doc, LINE)
  doc.setLineWidth(0.25)
  doc.rect(x, y, tableW, tableH)
  doc.line(x + cols[0].width, y, x + cols[0].width, y + tableH)
  let lineY = y + headerH
  rows.forEach((row) => {
    doc.line(x, lineY, x + tableW, lineY)
    lineY += row.height
  })
  return top
}

function drawNote(doc: jsPDF, x: number, y: number, width: number, height: number) {
  const boxH = Math.max(22, height)
  stroke(doc, GOLD)
  doc.setLineWidth(1.15)
  fill(doc, CREAM)
  doc.rect(x, y, width, boxH, 'FD')
  const inner = 3.4
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8.5)
  ink(doc, NAVY)
  doc.text(NOTE_TITLE, x + inner, y + 6)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  const lines = doc.splitTextToSize(NOTE_BODY, width - inner * 2)
  doc.text(lines.slice(0, 4), x + inner, y + 10.6)
}

function drawFooter(doc: jsPDF, pageW: number, top: number, height: number, margin: number, contentW: number) {
  fill(doc, GOLD)
  doc.rect(0, top, pageW, 1.15, 'F')
  fill(doc, FOOTER)
  doc.rect(0, top + 1.15, pageW, height - 1.15, 'F')

  const left = margin
  const right = margin + contentW * 0.5
  let y = top + 6.4
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8)
  ink(doc, GOLD)
  doc.setCharSpace(0.4)
  doc.text('VISIT OUR OFFICE', left, y)
  doc.text('CONTACT & BUSINESS HOURS', right, y)
  doc.setCharSpace(0)

  y += 4.6
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  ink(doc, WHITE)
  doc.text('M-18, 1st Floor, Odean Center,', left, y)
  doc.setFont('helvetica', 'bold')
  doc.text('Hours:', right, y)
  doc.setFont('helvetica', 'normal')
  doc.text('Mon-Sat, 11:00-21:00 PKT', right + 14.5, y)

  y += 3.8
  doc.text('Regal Chowk, Saddar, Karachi, Pakistan', left, y)
  y += 3.8
  doc.setFont('helvetica', 'bold')
  doc.text('WhatsApp:', left, y)
  doc.setFont('helvetica', 'normal')
  doc.text(SITE.whatsappDisplay, left + 20.5, y)
  SITE.phones.forEach((phone) => {
    y += 3.8
    doc.setFont('helvetica', 'bold')
    doc.text('Phone:', left, y)
    doc.setFont('helvetica', 'normal')
    doc.text(phone, left + 14.5, y)
  })

  y += 5
  ink(doc, SILVER)
  doc.text('Quotes and delivery across Pakistan.', right, y)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8)
  ink(doc, WHITE)
  doc.text('PAGE 1', margin + contentW, y, { align: 'right' })
}

export async function downloadLoadPdf(idea: LoadIdea): Promise<void> {
  // Loaded on click so the PDF library is not part of every page's download.
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  doc.setProperties({ title: 'B-RUQ Solar System Assessment', subject: 'Preliminary customer report' })
  drawLoadQuote(doc, idea, await logoDataUrl())
  doc.save('b-ruq-solar-assessment.pdf')
}
