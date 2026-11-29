/** Planning figures from pages opened for this calculator. Not a design. */

export const DISCLAIMER =
  'These estimates are not final, they are only an idea, contact us for a precise setup.'

/** NASA POWER ALLSKY_SFC_SW_DWN, Dec, 24.86°N 67.03°E, Jan 2001–Dec 2025. */
export const SUN_HOURS = 4.13
/** Same NASA response, annual average. Shown so December is clearly the darker month. */
export const SUN_HOURS_ANNUAL = 5.61
/** peaksunhours.app Karachi off-grid note: “0.77 system efficiency”. */
export const SYSTEM_YIELD = 0.77
/** peaksunhours.app Karachi calculator: depth of discharge 0.8. */
export const DEPTH_OF_DISCHARGE = 0.8
/** B-RUQ catalog plate class used for the count. */
export const PANEL_WATTS = 555

export interface ApplianceDef {
  id: string
  label: string
  /** Null when no opened source gave a wattage. */
  watts: number | null
  note: string
}

export const APPLIANCES: ApplianceDef[] = [
  {
    id: 'fan',
    label: 'Inverter ceiling fan',
    watts: 50,
    note: 'Change the watts if yours draws more.',
  },
  {
    id: 'light',
    label: 'LED light',
    watts: 15,
    note: '',
  },
  {
    id: 'fridge',
    label: 'Fridge',
    watts: 200,
    note: 'Type 90 if this is an inverter fridge.',
  },
  {
    id: 'freezer',
    label: 'Deep freezer',
    watts: 150,
    note: '',
  },
  {
    id: 'ac1',
    label: 'Split AC, 1 ton',
    watts: 1500,
    note: 'Type 900 for an inverter AC.',
  },
  {
    id: 'ac15',
    label: 'Split AC, 1.5 ton',
    watts: 2000,
    note: 'Type 1,200 for an inverter AC.',
  },
  {
    id: 'iron',
    label: 'Iron',
    watts: 1200,
    note: '',
  },
  {
    id: 'washer',
    label: 'Washing machine',
    watts: 900,
    note: '',
  },
  {
    id: 'pump',
    label: 'Water pump (1 HP)',
    watts: 750,
    note: '',
  },
  {
    id: 'tv',
    label: 'TV',
    watts: 120,
    note: '',
  },
  {
    id: 'microwave',
    label: 'Microwave',
    watts: 1200,
    note: '',
  },
  {
    id: 'kettle',
    label: 'Electric kettle',
    watts: 1500,
    note: '',
  },
  {
    id: 'computer',
    label: 'Computer',
    watts: 200,
    note: '',
  },
  {
    id: 'oven',
    label: 'Oven',
    watts: null,
    note: 'Type the watts on the label.',
  },
  {
    id: 'ups',
    label: 'UPS / inverter’s own draw',
    watts: null,
    note: 'Only the inverter’s own draw, not the appliances above.',
  },
]

export interface LoadLine {
  label: string
  count: number
  watts: number
  hours: number
}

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

export interface BmsClass {
  amps: number
  name: string
  path: string
}

export const BMS_CLASSES: BmsClass[] = [
  { amps: 60, name: 'Daly YH 4–8S 60A', path: '/products/bms/daly/yh-4-8s-60a' },
  { amps: 100, name: 'Daly YK 4–8S 100A', path: '/products/bms/daly/yk-4-8s-100a' },
  { amps: 200, name: 'Daly YM 4–8S 200A', path: '/products/bms/daly/ym-4-8s-200a' },
]

export interface LoadIdea {
  lines: LoadLine[]
  dailyWh: number
  runningW: number
  arrayW: number
  plateCount: number
  voltage: number
  ahNeeded: number
  pack: CatalogPack | null
  packCount: number
  packShortfallAh: number
  loadAmps: number
  bms: BmsClass | null
  bmsAbove: boolean
  sixteenS: boolean
  dailySentence: string
  panelSentence: string
  batterySentence: string
  bmsSentence: string
}

export function round1(n: number): number {
  return Math.round(n * 10) / 10
}

export function buildIdea(lines: LoadLine[], acCount: number): LoadIdea | null {
  const used = lines.filter((line) => line.count > 0 && line.watts > 0 && line.hours > 0)
  if (!used.length) return null

  const dailyWh = used.reduce((sum, line) => sum + line.watts * line.hours * line.count, 0)
  const runningW = used.reduce((sum, line) => sum + line.watts * line.count, 0)
  const arrayW = dailyWh / SUN_HOURS / SYSTEM_YIELD
  const plateCount = Math.max(1, Math.ceil(arrayW / PANEL_WATTS))

  const voltage = acCount > 0 || runningW >= 2000 ? 51.2 : runningW >= 700 ? 25.6 : 12.8
  const ahNeeded = dailyWh / voltage / DEPTH_OF_DISCHARGE
  const { pack, packCount } = packsForDay(voltage, ahNeeded)
  const coveredAh = pack ? pack.ah * packCount : 0
  const packShortfallAh = pack && coveredAh + 0.05 < ahNeeded ? ahNeeded - coveredAh : 0

  const loadAmps = voltage > 0 ? runningW / voltage : 0
  const bms = BMS_CLASSES.find((item) => item.amps > loadAmps + 0.05) ?? null
  const sixteenS = voltage >= 48

  const parts = used.map(
    (line) => `${line.count} × ${line.label} at ${line.watts} W for ${line.hours} h`,
  )
  const dailySentence = `${parts.join('; ')}. Daily watt-hours = watts × hours × count, added together: ${Math.round(dailyWh).toLocaleString('en-US')} Wh. Running watts, if every counted item is on at once, are ${Math.round(runningW).toLocaleString('en-US')} W.`
  const panelSentence = `${Math.round(dailyWh).toLocaleString('en-US')} Wh ÷ ${SUN_HOURS} December peak sun hours ÷ ${SYSTEM_YIELD} system yield = ${Math.round(arrayW).toLocaleString('en-US')} W of panels. ${Math.round(arrayW).toLocaleString('en-US')} ÷ ${PANEL_WATTS} W (the LONGi 555 W class in the catalog) = ${(arrayW / PANEL_WATTS).toFixed(1)}, so ${plateCount} plate${plateCount === 1 ? '' : 's'}, rounded up.`
  const batterySentence = pack
    ? `${packCount} × ${pack.name} covers this day.`
    : `No catalog pack at ${voltage} V.`
  const bmsSentence = sixteenS
    ? `Running current is about ${round1(loadAmps)} A (${Math.round(runningW).toLocaleString('en-US')} W ÷ ${voltage} V). The next Daly current class above that would be ${bms ? `${bms.name}` : 'above the 200 A YM class'}. YH, YK, and YM on this site are 4–8S only. A ${voltage} V pack is 16S, so this idea needs a 16S BMS rated above ${round1(loadAmps)} A, not a YH/YK/YM board.`
    : bms
      ? `Running current is about ${round1(loadAmps)} A (${Math.round(runningW).toLocaleString('en-US')} W ÷ ${voltage} V). The Daly class strictly above that load is ${bms.name}.`
      : `Running current is about ${round1(loadAmps)} A. That is not under the 200 A YM class, so none of the Daly boards on this site sit above the load.`

  return {
    lines: used,
    dailyWh,
    runningW,
    arrayW,
    plateCount,
    voltage,
    ahNeeded,
    pack,
    packCount,
    packShortfallAh,
    loadAmps,
    bms,
    bmsAbove: Boolean(bms),
    sixteenS,
    dailySentence,
    panelSentence,
    batterySentence,
    bmsSentence,
  }
}

export function inputLine(line: LoadLine): string {
  return `${line.count} × ${line.label}, ${line.watts} W, ${line.hours} h`
}

export function plateLine(idea: LoadIdea): string {
  return `${idea.plateCount} × ${PANEL_WATTS} W`
}

export function batteryLine(idea: LoadIdea): string {
  if (!idea.pack || idea.packCount < 1) return `${round1(idea.ahNeeded)} Ah at ${idea.voltage} V`
  return `${idea.packCount} × ${idea.pack.name}`
}

function packsForDay(voltage: number, ahNeeded: number): { pack: CatalogPack | null; packCount: number } {
  const atVoltage = PACKS.filter((pack) => pack.voltage === voltage)
  if (!atVoltage.length || ahNeeded <= 0) return { pack: null, packCount: 0 }
  let bestPack: CatalogPack | null = null
  let bestCount = 0
  let bestTotal = Number.POSITIVE_INFINITY
  atVoltage.forEach((pack) => {
    const packCount = Math.max(1, Math.ceil(ahNeeded / pack.ah - 1e-9))
    const totalAh = packCount * pack.ah
    if (packCount < bestCount || bestCount === 0 || (packCount === bestCount && totalAh < bestTotal)) {
      bestPack = pack
      bestCount = packCount
      bestTotal = totalAh
    }
  })
  return { pack: bestPack, packCount: bestCount }
}

export function bmsLine(idea: LoadIdea): string {
  if (idea.sixteenS) return '16S BMS'
  if (idea.bms) return idea.bms.name
  return 'Above 200 A'
}

export function quoteText(idea: LoadIdea): string {
  return [
    'Assalam o Alaikum B-RUQ,',
    'Load idea, not a final design.',
    ...idea.lines.map(inputLine),
    `Solar plates: ${plateLine(idea)}`,
    `Battery pack: ${batteryLine(idea)}`,
    `BMS: ${bmsLine(idea)}`,
  ].join('\n')
}
