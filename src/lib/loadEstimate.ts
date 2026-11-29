/** Customer sizing. Not a design, and not a source write-up. */

export const PANEL_WATTS = 555
export const PERFORMANCE_RATIO = 0.75
export const INVERTER_EFFICIENCY = 0.9
export const BATTERY_ROUND_TRIP = 0.95
export const DEPTH_OF_DISCHARGE = 0.8
export const INVERTER_FACTOR = 1.25
export const INVERTER_SIZES_KW = [1, 2, 3, 5, 6, 8, 10, 12] as const
export const BMS_AMPS = [60, 100, 200] as const

export interface ApplianceDef {
  id: string
  label: string
  /** Only the ceiling fan has a starting wattage. */
  watts: number | null
  dutyRequired: boolean
  motor: boolean
}

export const APPLIANCES: ApplianceDef[] = [
  { id: 'fan', label: 'Inverter ceiling fan', watts: 50, dutyRequired: false, motor: true },
  { id: 'light', label: 'LED light', watts: null, dutyRequired: false, motor: false },
  { id: 'fridge', label: 'Fridge', watts: null, dutyRequired: true, motor: false },
  { id: 'freezer', label: 'Deep freezer', watts: null, dutyRequired: true, motor: false },
  { id: 'ac1', label: 'Split AC, 1 ton', watts: null, dutyRequired: false, motor: true },
  { id: 'ac15', label: 'Split AC, 1.5 ton', watts: null, dutyRequired: false, motor: true },
  { id: 'iron', label: 'Iron', watts: null, dutyRequired: false, motor: false },
  { id: 'geyser', label: 'Geyser', watts: null, dutyRequired: false, motor: false },
  { id: 'pump', label: 'Water pump', watts: null, dutyRequired: false, motor: true },
  { id: 'washer', label: 'Washing machine', watts: null, dutyRequired: false, motor: true },
  { id: 'kettle', label: 'Electric kettle', watts: null, dutyRequired: false, motor: false },
  { id: 'microwave', label: 'Microwave', watts: null, dutyRequired: false, motor: false },
  { id: 'tv', label: 'TV', watts: null, dutyRequired: false, motor: false },
  { id: 'computer', label: 'Computer', watts: null, dutyRequired: false, motor: false },
]

export interface CatalogPack {
  voltage: number
  ah: number
  name: string
  path: string
}

export const PACKS: CatalogPack[] = [
  { voltage: 12.8, ah: 100, name: 'B-RUQ 12.8V 100Ah LiFePO4', path: '/products/lithium-batteries/b-ruq/12v-100ah-lifepo4' },
  { voltage: 12.8, ah: 200, name: 'B-RUQ 12.8V 200Ah LiFePO4', path: '/products/lithium-batteries/b-ruq/12v-200ah-lifepo4' },
  { voltage: 25.6, ah: 100, name: 'B-RUQ 25.6V 100Ah LiFePO4', path: '/products/lithium-batteries/b-ruq/24v-100ah-lifepo4' },
  { voltage: 25.6, ah: 200, name: 'B-RUQ 25.6V 200Ah LiFePO4', path: '/products/lithium-batteries/b-ruq/24v-200ah-lifepo4' },
  { voltage: 51.2, ah: 100, name: 'B-RUQ 51.2V 100Ah LiFePO4', path: '/products/lithium-batteries/b-ruq/48v-100ah-lifepo4' },
  { voltage: 51.2, ah: 200, name: 'B-RUQ 51.2V 200Ah LiFePO4', path: '/products/lithium-batteries/b-ruq/48v-200ah-lifepo4' },
  { voltage: 51.2, ah: 280, name: 'B-RUQ 51.2V 280Ah LiFePO4', path: '/products/lithium-batteries/b-ruq/48v-280ah-lifepo4' },
]

export interface LoadRow {
  label: string
  qty: number
  watts: number
  wattsBlank: boolean
  dayHours: number
  nightHours: number
  duty: number
  dutyBlank: boolean
  dutyRequired: boolean
  motor: boolean
}

export interface EstimateInput {
  sunHours: number | null
  yieldOverride: number | null
  dayWindow: number
  rows: LoadRow[]
}

export interface PdfLine {
  label: string
  qty: number
  watts: number
  dayHours: number
  nightHours: number
}

export interface LoadIdea {
  incomplete: boolean
  sunHours: number
  dayWindow: number
  nightWindow: number
  yieldHours: number
  yieldOverridden: boolean
  dayKwh: number
  nightKwh: number
  dailyKwh: number
  peakDayW: number
  peakNightW: number
  peakW: number
  plateCount: number
  batteryRequired: boolean
  voltage: number
  ahNeeded: number
  pack: CatalogPack | null
  packCount: number
  inverterKw: number | null
  inverterAbove: boolean
  bmsAmps: number | null
  bmsAbove: boolean
  series: number
  warnings: string[]
  lines: PdfLine[]
}

export function round1(n: number): number {
  return Math.round(n * 10) / 10
}

export function kwh(n: number): string {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function plateLine(plateCount: number): string {
  return `${plateCount} × ${PANEL_WATTS} W`
}

export function plateUseLine(plateCount: number): string {
  if (plateCount === 1) return 'This 1 plate runs your daytime loads and recharges the battery for the night.'
  return `These ${plateCount} plates run your daytime loads and recharge the battery for the night.`
}

function rowCounts(row: LoadRow): boolean {
  return row.qty > 0
}

function rowKwh(row: LoadRow, hours: number): number {
  if (!rowCounts(row) || row.wattsBlank || hours <= 0) return 0
  const duty = row.dutyBlank ? 0 : row.duty
  return (row.qty * row.watts * hours * duty) / 100 / 1000
}

function packsForAh(voltage: number, ahNeeded: number): { pack: CatalogPack | null; packCount: number } {
  const atVoltage = PACKS.filter((pack) => pack.voltage === voltage)
  if (!atVoltage.length || ahNeeded <= 0) return { pack: null, packCount: 0 }
  let bestPack: CatalogPack | null = null
  let bestCount = 0
  let bestTotal = Number.POSITIVE_INFINITY
  atVoltage.forEach((pack) => {
    const packCount = Math.max(1, Math.ceil(ahNeeded / pack.ah - 1e-9))
    const totalAh = packCount * pack.ah
    if (bestCount === 0 || packCount < bestCount || (packCount === bestCount && totalAh < bestTotal)) {
      bestPack = pack
      bestCount = packCount
      bestTotal = totalAh
    }
  })
  return { pack: bestPack, packCount: bestCount }
}

export function batteryLine(idea: LoadIdea): string {
  if (!idea.batteryRequired) return 'Not required'
  if (!idea.pack || idea.packCount < 1) return `${round1(idea.ahNeeded)} Ah at ${idea.voltage} V`
  const noun = idea.packCount === 1 ? 'pack' : 'packs'
  return `${idea.packCount} × ${idea.pack.name} ${noun}`
}

export function inverterLine(idea: LoadIdea): string {
  if (idea.inverterAbove || idea.inverterKw == null) return 'Above 12 kW'
  return `${idea.inverterKw} kW`
}

export function bmsLine(idea: LoadIdea): string {
  const series = `${idea.series}-series`
  if (idea.bmsAbove || idea.bmsAmps == null) return `Outside standard sizes, ${series}`
  return `${idea.bmsAmps} A, ${series}`
}

export function buildEstimate(input: EstimateInput): LoadIdea | null {
  const sun = input.sunHours
  if (sun == null || sun < 2 || sun > 7) return null
  const dayWindow = input.dayWindow
  const nightWindow = 24 - dayWindow
  const incomplete =
    dayWindow < 6 ||
    dayWindow > 10 ||
    input.rows.some(
      (row) => rowCounts(row) && (row.wattsBlank || (row.dutyRequired && row.dutyBlank)),
    )

  const dayKwh = input.rows.reduce((sum, row) => sum + rowKwh(row, row.dayHours), 0)
  const nightKwh = input.rows.reduce((sum, row) => sum + rowKwh(row, row.nightHours), 0)
  const peakDayW = input.rows.reduce(
    (sum, row) =>
      sum + (rowCounts(row) && row.dayHours > 0 && !row.wattsBlank ? row.qty * row.watts : 0),
    0,
  )
  const peakNightW = input.rows.reduce(
    (sum, row) =>
      sum + (rowCounts(row) && row.nightHours > 0 && !row.wattsBlank ? row.qty * row.watts : 0),
    0,
  )
  const peakW = Math.max(peakDayW, peakNightW)
  const yieldOverridden = input.yieldOverride != null && input.yieldOverride > 0
  const yieldHours = yieldOverridden ? input.yieldOverride! : sun * PERFORMANCE_RATIO
  const pvKwh = dayKwh / INVERTER_EFFICIENCY + nightKwh / (INVERTER_EFFICIENCY * BATTERY_ROUND_TRIP)
  const panelKw = yieldHours > 0 ? pvKwh / yieldHours : 0
  const plateCount = panelKw <= 0 ? 0 : Math.ceil((panelKw * 1000) / PANEL_WATTS - 1e-9)

  const needKw = (peakW * INVERTER_FACTOR) / 1000
  const inverterKw = INVERTER_SIZES_KW.find((size) => size + 1e-9 >= needKw) ?? null
  const inverterAbove = inverterKw == null
  const voltageKw = inverterKw ?? needKw
  const voltage = voltageKw <= 2 ? 12.8 : voltageKw <= 4 ? 25.6 : 51.2
  const series = voltage <= 12.8 ? 4 : voltage <= 25.6 ? 8 : 16

  const batteryRequired = nightKwh > 0
  const nominalWh = batteryRequired ? (nightKwh / INVERTER_EFFICIENCY / DEPTH_OF_DISCHARGE) * 1000 : 0
  const ahNeeded = voltage > 0 ? nominalWh / voltage : 0
  const { pack, packCount } = batteryRequired ? packsForAh(voltage, ahNeeded) : { pack: null, packCount: 0 }

  const inverterW = (inverterKw ?? needKw) * 1000
  const dischargeA = voltage > 0 ? inverterW / (voltage * INVERTER_EFFICIENCY) : 0
  const chargeA = voltage > 0 ? (plateCount * PANEL_WATTS) / voltage : 0
  const largerA = Math.max(dischargeA, chargeA)
  const bmsAmps = BMS_AMPS.find((amps) => amps > largerA + 1e-6) ?? null

  const warnings: string[] = []
  const bankAh = pack ? pack.ah * packCount : 0
  if (batteryRequired && bankAh > 0 && chargeA > bankAh * 0.5) {
    warnings.push('Charge current is above 0.5C for this bank.')
  }
  if (plateCount * PANEL_WATTS * PERFORMANCE_RATIO < peakDayW) {
    warnings.push('These plates at 0.75 may sit under the daytime peak.')
  }
  if (input.rows.some((row) => row.motor && row.qty > 0 && !row.wattsBlank && row.watts > 0)) {
    warnings.push('Motors can surge above the watts you typed. Check the inverter can start them.')
  }

  return {
    incomplete,
    sunHours: sun,
    dayWindow,
    nightWindow,
    yieldHours,
    yieldOverridden,
    dayKwh,
    nightKwh,
    dailyKwh: dayKwh + nightKwh,
    peakDayW,
    peakNightW,
    peakW,
    plateCount,
    batteryRequired,
    voltage,
    ahNeeded,
    pack,
    packCount,
    inverterKw,
    inverterAbove,
    bmsAmps,
    bmsAbove: bmsAmps == null,
    series,
    warnings,
    lines: input.rows
      .filter((row) => row.qty > 0)
      .map((row) => ({
        label: row.label,
        qty: row.qty,
        watts: row.wattsBlank ? 0 : row.watts,
        dayHours: row.dayHours,
        nightHours: row.nightHours,
      })),
  }
}

export function quoteText(idea: LoadIdea): string {
  return [
    'Assalam o Alaikum B-RUQ,',
    idea.incomplete ? 'Incomplete estimate, not a final design.' : 'Preliminary estimate, not a final design.',
    `Daily ${kwh(idea.dailyKwh)} kWh (day ${kwh(idea.dayKwh)}, night ${kwh(idea.nightKwh)}).`,
    `Solar: ${plateLine(idea.plateCount)}.`,
    plateUseLine(idea.plateCount),
    `Battery: ${batteryLine(idea)}.`,
    `Inverter: ${inverterLine(idea)}.`,
    `BMS: ${bmsLine(idea)}.`,
  ].join('\n')
}
