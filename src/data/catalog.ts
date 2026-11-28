/**
 * Static product catalog shaped for a future DB.
 * Prices intentionally omitted — WhatsApp quote flow only.
 */

export type ProductCategoryId =
  | 'lithium-batteries'
  | 'bms'
  | 'solar-panels'
  | 'solar-systems'

export interface Brand {
  id: string
  name: string
  slug: string
  categoryId: ProductCategoryId
  origin?: string
  summary: string
  image: string
  /** Catalog placeholders pending stock confirmation */
  placeholder?: boolean
}

export interface ProductVariant {
  id: string
  sku: string
  slug: string
  name: string
  brandId: string
  categoryId: ProductCategoryId
  shortDescription: string
  description: string
  image: string
  specs: Record<string, string>
  tags: string[]
  featured?: boolean
  /** Confirmed from supplier invoices vs market placeholders */
  source?: 'invoice' | 'catalog'
  placeholder?: boolean
}

export interface ProductCategory {
  id: ProductCategoryId
  slug: string
  name: string
  shortName: string
  headline: string
  summary: string
  image: string
  seoTitle: string
  seoDescription: string
}

/**
 * All four lines are equal commerce offerings.
 * Order: batteries → BMS → panels → systems (balanced homepage grid).
 * SEO titles/descriptions for BMS stay keyword-strong for search capture.
 */
export const categories: ProductCategory[] = [
  {
    id: 'lithium-batteries',
    slug: 'lithium-batteries',
    name: 'Lithium Batteries',
    shortName: 'Batteries',
    headline: 'B-RUQ LiFePO4 for Karachi homes & businesses',
    summary:
      'Own-brand B-RUQ LiFePO4 packs — 12V, 24V, and 48V/51.2V — for UPS, residential hybrid, and commercial storage across Pakistan.',
    image: '/images/products/lithium-battery.jpg',
    seoTitle: 'B-RUQ Lithium Batteries Karachi | LiFePO4 12V 24V 48V Pakistan',
    seoDescription:
      'B-RUQ LiFePO4 lithium batteries. 12V, 24V, and 48V/51.2V packs for solar and UPS. Showroom in Saddar, Karachi. WhatsApp quotes and delivery across Pakistan.',
  },
  {
    id: 'bms',
    slug: 'bms',
    name: 'Battery Management Systems',
    shortName: 'BMS',
    headline: 'Daly YH · YK · YM and Chinese BMS boards',
    summary:
      'Daly smart BMS (4–8S 60A / 100A / 200A) and LCD displays, plus JBD, JK, and Seplos-style options for pack builders in Karachi and Pakistan.',
    image: '/images/products/circuit-board.jpg',
    seoTitle: 'Daly BMS Karachi | YH YK YM Battery Management System Pakistan | B-RUQ',
    seoDescription:
      'Daly YH, YK, and YM BMS and LCD displays. Showroom in Saddar, Karachi. WhatsApp quotes and delivery across Pakistan.',
  },
  {
    id: 'solar-panels',
    slug: 'solar-panels',
    name: 'Solar Panels',
    shortName: 'Panels',
    headline: 'Mono PERC & N-type panels for Pakistan roofs',
    summary:
      'Residential and commercial module wattages common in the Pakistan market — quote by brand, wattage, and install scope.',
    image: '/images/products/solar-panel.jpg',
    seoTitle: 'Solar Panels Karachi | Mono PERC Modules Pakistan | B-RUQ',
    seoDescription:
      'Solar panels for homes and businesses. Common 550W–700W mono modules. Showroom in Saddar, Karachi. WhatsApp quotes and delivery across Pakistan.',
  },
  {
    id: 'solar-systems',
    slug: 'solar-systems',
    name: 'Full Solar Setups',
    shortName: 'Systems',
    headline: 'Packaged solar kits with lithium storage',
    summary:
      '3kW, 5kW, 10kW-style residential and commercial setups combining panels, inverter, B-RUQ lithium, and BMS — sized for Pakistan loads.',
    image: '/images/products/solar-roof.jpg',
    seoTitle: 'Solar System Setup Karachi | 3kW 5kW 10kW Lithium Kits Pakistan',
    seoDescription:
      'Complete solar system setups with lithium batteries and BMS. 3kW to 10kW packages. Showroom in Saddar, Karachi. WhatsApp quotes and delivery across Pakistan.',
  },
]

export const brands: Brand[] = [
  {
    id: 'b-ruq',
    name: 'B-RUQ',
    slug: 'b-ruq',
    categoryId: 'lithium-batteries',
    origin: 'Pakistan / China import',
    summary:
      'Our own LiFePO4 brand — prismatic cell packs built for Karachi heat, hybrid inverters, and long cycle life.',
    image: '/images/b-ruq-logo.png',
  },
  {
    id: 'daly',
    name: 'Daly',
    slug: 'daly',
    categoryId: 'bms',
    origin: 'Dongguan Daly Electronics, China',
    summary:
      'Confirmed supplier line: YH / YK / YM smart BMS and LCD displays for 4–8S LiFePO4 packs.',
    image: '/images/products/circuit-board.jpg',
  },
  {
    id: 'jbd',
    name: 'JBD',
    slug: 'jbd',
    categoryId: 'bms',
    origin: 'China',
    summary:
      'Popular Bluetooth-capable BMS often used in DIY and commercial LiFePO4 packs across Pakistan.',
    image: '/images/products/bms-board.jpg',
    placeholder: true,
  },
  {
    id: 'jk',
    name: 'JK BMS',
    slug: 'jk',
    categoryId: 'bms',
    origin: 'China',
    summary:
      'Active-balancing JK boards favored for high-current residential and rack packs.',
    image: '/images/products/bms-board.jpg',
    placeholder: true,
  },
  {
    id: 'seplos-style',
    name: 'Seplos-style',
    slug: 'seplos-style',
    categoryId: 'bms',
    origin: 'China',
    summary:
      'Rack/server-style BMS options commonly paired with 48V/51.2V energy cabinets.',
    image: '/images/products/energy-storage.jpg',
    placeholder: true,
  },
  {
    id: 'longi',
    name: 'LONGi',
    slug: 'longi',
    categoryId: 'solar-panels',
    origin: 'China',
    summary: 'High-efficiency mono modules widely installed on Pakistani rooftops.',
    image: '/images/products/solar-panels-blue.jpg',
    placeholder: true,
  },
  {
    id: 'ja-solar',
    name: 'JA Solar',
    slug: 'ja-solar',
    categoryId: 'solar-panels',
    origin: 'China',
    summary: 'Reliable PERC / N-type modules for residential and C&I projects.',
    image: '/images/products/solar-panel.jpg',
    placeholder: true,
  },
  {
    id: 'jinko',
    name: 'JinkoSolar',
    slug: 'jinko',
    categoryId: 'solar-panels',
    origin: 'China',
    summary: 'Tiger Neo-class wattages popular for Karachi commercial roofs.',
    image: '/images/products/solar-farm.jpg',
    placeholder: true,
  },
  {
    id: 'canadian-solar',
    name: 'Canadian Solar',
    slug: 'canadian-solar',
    categoryId: 'solar-panels',
    origin: 'China / Global',
    summary: 'Durable modules for banks, factories, and large residential installs.',
    image: '/images/products/solar-roof.jpg',
    placeholder: true,
  },
  {
    id: 'b-ruq-systems',
    name: 'B-RUQ Systems',
    slug: 'b-ruq-systems',
    categoryId: 'solar-systems',
    origin: 'Karachi engineered',
    summary:
      'Packaged solar + lithium setups designed around Pakistan load profiles and hybrid inverters.',
    image: '/images/products/inverter.jpg',
  },
]

export const variants: ProductVariant[] = [
  // ——— B-RUQ Lithium ———
  {
    id: 'bruq-12v-100',
    sku: 'BRUQ-LFP-12.8-100',
    slug: '12v-100ah-lifepo4',
    name: 'B-RUQ 12.8V 100Ah LiFePO4',
    brandId: 'b-ruq',
    categoryId: 'lithium-batteries',
    shortDescription: 'Compact 1.28 kWh pack for UPS, lights, fans, and small DC kits.',
    description:
      'B-RUQ 12.8V 100Ah LiFePO4 prismatic pack sized for Karachi UPS and small backup loads. Long cycle life versus lead-acid with deep usable capacity. Pair with a matching BMS and charge controller.',
    image: '/images/products/lithium-battery.jpg',
    specs: {
      Voltage: '12.8V nominal',
      Capacity: '100Ah',
      Energy: '~1.28 kWh',
      Chemistry: 'LiFePO4',
      Form: 'Prismatic pack',
      Use: 'UPS / small solar',
    },
    tags: ['12V', '100Ah', 'LiFePO4', 'UPS', 'Karachi'],
    featured: true,
    source: 'catalog',
  },
  {
    id: 'bruq-12v-200',
    sku: 'BRUQ-LFP-12.8-200',
    slug: '12v-200ah-lifepo4',
    name: 'B-RUQ 12.8V 200Ah LiFePO4',
    brandId: 'b-ruq',
    categoryId: 'lithium-batteries',
    shortDescription: '2.56 kWh 12V bank for longer backup on low-voltage inverters.',
    description:
      'Doubled capacity for shops and homes still on 12V inverters. Ideal when you need more runtime without migrating voltage.',
    image: '/images/products/battery-pack.jpg',
    specs: {
      Voltage: '12.8V nominal',
      Capacity: '200Ah',
      Energy: '~2.56 kWh',
      Chemistry: 'LiFePO4',
      Form: 'Prismatic pack',
      Use: 'Extended 12V backup',
    },
    tags: ['12V', '200Ah', 'LiFePO4'],
    source: 'catalog',
  },
  {
    id: 'bruq-24v-100',
    sku: 'BRUQ-LFP-25.6-100',
    slug: '24v-100ah-lifepo4',
    name: 'B-RUQ 25.6V 100Ah LiFePO4',
    brandId: 'b-ruq',
    categoryId: 'lithium-batteries',
    shortDescription: '2.56 kWh match for popular 2.5–3.5 kW 24V inverters.',
    description:
      'Standard 24V LiFePO4 pack for residential hybrid and off-grid inverters common in Pakistan. Lower cable losses than 12V for the same power.',
    image: '/images/products/lithium-battery.jpg',
    specs: {
      Voltage: '25.6V nominal',
      Capacity: '100Ah',
      Energy: '~2.56 kWh',
      Chemistry: 'LiFePO4',
      Form: 'Prismatic / wall pack',
      Use: '3kW-class inverters',
    },
    tags: ['24V', '100Ah', 'LiFePO4', '3kW'],
    featured: true,
    source: 'catalog',
  },
  {
    id: 'bruq-24v-200',
    sku: 'BRUQ-LFP-25.6-200',
    slug: '24v-200ah-lifepo4',
    name: 'B-RUQ 25.6V 200Ah LiFePO4',
    brandId: 'b-ruq',
    categoryId: 'lithium-batteries',
    shortDescription: '~5.12 kWh for larger 24V residential banks.',
    description:
      'Higher-capacity 24V option when one AC and essentials need longer autonomy without jumping to 48V.',
    image: '/images/products/energy-storage.jpg',
    specs: {
      Voltage: '25.6V nominal',
      Capacity: '200Ah',
      Energy: '~5.12 kWh',
      Chemistry: 'LiFePO4',
      Form: 'Prismatic / rack',
      Use: 'Extended 24V backup',
    },
    tags: ['24V', '200Ah', 'LiFePO4'],
    source: 'catalog',
  },
  {
    id: 'bruq-48v-100',
    sku: 'BRUQ-LFP-51.2-100',
    slug: '48v-100ah-lifepo4',
    name: 'B-RUQ 51.2V 100Ah LiFePO4',
    brandId: 'b-ruq',
    categoryId: 'lithium-batteries',
    shortDescription: 'Pakistan’s go-to ~5.12 kWh home solar storage size.',
    description:
      '51.2V (16S) LiFePO4 pack for 5–8 kW hybrid inverters. The most requested residential lithium size in Karachi — efficient cabling and strong inverter compatibility.',
    image: '/images/products/lithium-battery.jpg',
    specs: {
      Voltage: '51.2V nominal (16S)',
      Capacity: '100Ah',
      Energy: '~5.12 kWh',
      Chemistry: 'LiFePO4',
      Form: 'Wall / rack pack',
      Use: '5–8 kW hybrid homes',
    },
    tags: ['48V', '51.2V', '100Ah', 'LiFePO4', 'hybrid'],
    featured: true,
    source: 'catalog',
  },
  {
    id: 'bruq-48v-200',
    sku: 'BRUQ-LFP-51.2-200',
    slug: '48v-200ah-lifepo4',
    name: 'B-RUQ 51.2V 200Ah LiFePO4',
    brandId: 'b-ruq',
    categoryId: 'lithium-batteries',
    shortDescription: '~10.24 kWh for whole-home backup and light commercial.',
    description:
      'Double the energy of our 100Ah 51.2V pack. Built for longer load-shedding autonomy, one-inverter AC loads, and small commercial sites in Pakistan.',
    image: '/images/products/energy-storage.jpg',
    specs: {
      Voltage: '51.2V nominal (16S)',
      Capacity: '200Ah',
      Energy: '~10.24 kWh',
      Chemistry: 'LiFePO4',
      Form: 'Wall / rack pack',
      Use: 'Large homes / shops',
    },
    tags: ['48V', '51.2V', '200Ah', 'LiFePO4', 'commercial'],
    featured: true,
    source: 'catalog',
  },
  {
    id: 'bruq-48v-280',
    sku: 'BRUQ-LFP-51.2-280',
    slug: '48v-280ah-lifepo4',
    name: 'B-RUQ 51.2V 280Ah LiFePO4',
    brandId: 'b-ruq',
    categoryId: 'lithium-batteries',
    shortDescription: '~14.3 kWh commercial-leaning storage bank.',
    description:
      'High-capacity prismatic pack for clinics, offices, and multi-load residential properties needing extended autonomy.',
    image: '/images/products/battery-pack.jpg',
    specs: {
      Voltage: '51.2V nominal (16S)',
      Capacity: '280Ah',
      Energy: '~14.3 kWh',
      Chemistry: 'LiFePO4',
      Form: 'Rack / cabinet',
      Use: 'Light commercial',
    },
    tags: ['48V', '280Ah', 'LiFePO4', 'commercial'],
    source: 'catalog',
  },

  // ——— Daly BMS (invoice-confirmed) ———
  {
    id: 'daly-yh-60a',
    sku: 'DALY-YH-4-8S-60A',
    slug: 'yh-4-8s-60a',
    name: 'Daly YH 4–8S 60A BMS',
    brandId: 'daly',
    categoryId: 'bms',
    shortDescription: 'Smart YH series BMS for mid-current LiFePO4 packs.',
    description:
      'Dongguan Daly Electronics YH smart BMS, 4–8 series, 60A continuous. Confirmed from B-RUQ supplier documentation for pack builders and service work in Pakistan.',
    image: '/images/products/circuit-board.jpg',
    specs: {
      Series: '4–8S',
      Current: '60A',
      SeriesLine: 'YH',
      Brand: 'Daly',
      Chemistry: 'Li-ion / LiFePO4 compatible',
    },
    tags: ['Daly', 'YH', '60A', 'BMS'],
    featured: true,
    source: 'invoice',
  },
  {
    id: 'daly-yk-100a',
    sku: 'DALY-YK-4-8S-100A',
    slug: 'yk-4-8s-100a',
    name: 'Daly YK 4–8S 100A BMS',
    brandId: 'daly',
    categoryId: 'bms',
    shortDescription: 'YK series 100A board for higher residential discharge.',
    description:
      'Daly YK smart BMS, 4–8S, 100A. Confirmed SKU for packs that need more continuous current than the YH 60A line.',
    image: '/images/products/bms-board.jpg',
    specs: {
      Series: '4–8S',
      Current: '100A',
      SeriesLine: 'YK',
      Brand: 'Daly',
    },
    tags: ['Daly', 'YK', '100A', 'BMS'],
    featured: true,
    source: 'invoice',
  },
  {
    id: 'daly-ym-200a',
    sku: 'DALY-YM-4-8S-200A',
    slug: 'ym-4-8s-200a',
    name: 'Daly YM 4–8S 200A BMS',
    brandId: 'daly',
    categoryId: 'bms',
    shortDescription: 'High-current YM series for large LiFePO4 banks.',
    description:
      'Daly YM smart BMS, 4–8S, 200A continuous. Confirmed for high-load residential and light commercial pack builds.',
    image: '/images/products/circuit-board.jpg',
    specs: {
      Series: '4–8S',
      Current: '200A',
      SeriesLine: 'YM',
      Brand: 'Daly',
    },
    tags: ['Daly', 'YM', '200A', 'BMS'],
    featured: true,
    source: 'invoice',
  },
  {
    id: 'daly-lcd-3',
    sku: 'DALY-LCD-3IN',
    slug: '3-inch-lcd',
    name: 'Daly 3-inch LCD Display',
    brandId: 'daly',
    categoryId: 'bms',
    shortDescription: 'Compact LCD for Daly smart BMS monitoring.',
    description:
      '3-inch Daly LCD display module for on-pack status — voltage, current, and protection readouts. Confirmed accessory SKU.',
    image: '/images/products/bms-board.jpg',
    specs: {
      Size: '3 inch',
      Type: 'LCD display',
      Brand: 'Daly',
      Compatibility: 'Daly smart BMS',
    },
    tags: ['Daly', 'LCD', 'display'],
    source: 'invoice',
  },
  {
    id: 'daly-lcd-43',
    sku: 'DALY-LCD-4.3IN',
    slug: '4-3-inch-lcd',
    name: 'Daly 4.3-inch LCD Display',
    brandId: 'daly',
    categoryId: 'bms',
    shortDescription: 'Larger Daly LCD for clearer pack telemetry.',
    description:
      '4.3-inch Daly LCD display for installer-friendly pack monitoring. Confirmed accessory SKU from supplier docs.',
    image: '/images/products/bms-board.jpg',
    specs: {
      Size: '4.3 inch',
      Type: 'LCD display',
      Brand: 'Daly',
      Compatibility: 'Daly smart BMS',
    },
    tags: ['Daly', 'LCD', 'display'],
    source: 'invoice',
  },

  // ——— Other BMS placeholders ———
  {
    id: 'jbd-100a',
    sku: 'JBD-4-16S-100A',
    slug: '4-16s-100a-bluetooth',
    name: 'JBD 4–16S 100A Bluetooth BMS',
    brandId: 'jbd',
    categoryId: 'bms',
    shortDescription: 'App-capable JBD board for DIY and service packs.',
    description:
      'Catalog placeholder for JBD Bluetooth BMS commonly requested in Pakistan. Confirm series count and firmware with our team before order.',
    image: '/images/products/bms-board.jpg',
    specs: {
      Series: '4–16S (typical)',
      Current: '100A',
      Features: 'Bluetooth app',
      Brand: 'JBD',
    },
    tags: ['JBD', 'Bluetooth', '100A'],
    placeholder: true,
    source: 'catalog',
  },
  {
    id: 'jk-200a',
    sku: 'JK-8-24S-200A',
    slug: '8-24s-200a-active',
    name: 'JK 8–24S 200A Active Balance BMS',
    brandId: 'jk',
    categoryId: 'bms',
    shortDescription: 'Active balancing for high-current rack packs.',
    description:
      'Catalog placeholder for JK active-balance BMS. Popular for large 48V banks — stock and exact rating confirmed on WhatsApp.',
    image: '/images/products/circuit-board.jpg',
    specs: {
      Series: '8–24S (typical)',
      Current: '200A',
      Features: 'Active balance',
      Brand: 'JK',
    },
    tags: ['JK', 'active balance', '200A'],
    placeholder: true,
    source: 'catalog',
  },
  {
    id: 'seplos-16s',
    sku: 'SEPLOS-STYLE-16S',
    slug: '16s-rack-bms',
    name: 'Seplos-style 16S Rack BMS',
    brandId: 'seplos-style',
    categoryId: 'bms',
    shortDescription: 'Cabinet-style BMS for 51.2V energy racks.',
    description:
      'Catalog placeholder for Seplos-style rack BMS used with 16S LiFePO4 cabinets. Ask for current stock and protocol compatibility.',
    image: '/images/products/energy-storage.jpg',
    specs: {
      Series: '16S',
      Form: 'Rack / cabinet',
      Brand: 'Seplos-style',
    },
    tags: ['Seplos', '16S', 'rack'],
    placeholder: true,
    source: 'catalog',
  },

  // ——— Solar panels ———
  {
    id: 'longi-555',
    sku: 'LONGI-555M',
    slug: '555w-mono',
    name: 'LONGi 555W Mono PERC',
    brandId: 'longi',
    categoryId: 'solar-panels',
    shortDescription: 'Residential rooftop workhorse wattage for Karachi.',
    description:
      'Catalog placeholder for LONGi ~555W mono modules widely used on Pakistan homes. Exact flash data and bifacial options confirmed at quote time.',
    image: '/images/products/solar-panels-blue.jpg',
    specs: {
      Power: '555W class',
      Cell: 'Mono PERC',
      Use: 'Residential roof',
      Brand: 'LONGi',
    },
    tags: ['LONGi', '555W', 'mono', 'Karachi'],
    featured: true,
    placeholder: true,
    source: 'catalog',
  },
  {
    id: 'longi-580',
    sku: 'LONGI-580M',
    slug: '580w-mono',
    name: 'LONGi 580W Mono',
    brandId: 'longi',
    categoryId: 'solar-panels',
    shortDescription: 'Higher wattage mono for denser roof layouts.',
    description:
      'Catalog placeholder for LONGi 580W-class modules when roof space is limited.',
    image: '/images/products/solar-panel.jpg',
    specs: {
      Power: '580W class',
      Cell: 'Mono',
      Brand: 'LONGi',
    },
    tags: ['LONGi', '580W'],
    placeholder: true,
    source: 'catalog',
  },
  {
    id: 'ja-560',
    sku: 'JA-560M',
    slug: '560w-perc',
    name: 'JA Solar 560W PERC',
    brandId: 'ja-solar',
    categoryId: 'solar-panels',
    shortDescription: 'Trusted PERC modules for homes and small C&I.',
    description:
      'Catalog placeholder for JA Solar ~560W modules. Confirm series and warranty terms on WhatsApp.',
    image: '/images/products/solar-panel.jpg',
    specs: {
      Power: '560W class',
      Cell: 'PERC',
      Brand: 'JA Solar',
    },
    tags: ['JA Solar', '560W'],
    featured: true,
    placeholder: true,
    source: 'catalog',
  },
  {
    id: 'ja-610',
    sku: 'JA-610N',
    slug: '610w-n-type',
    name: 'JA Solar 610W N-type',
    brandId: 'ja-solar',
    categoryId: 'solar-panels',
    shortDescription: 'N-type efficiency for commercial roofs.',
    description:
      'Catalog placeholder for JA Solar N-type ~610W modules aimed at commercial Karachi installs.',
    image: '/images/products/solar-farm.jpg',
    specs: {
      Power: '610W class',
      Cell: 'N-type',
      Brand: 'JA Solar',
    },
    tags: ['JA Solar', '610W', 'N-type'],
    placeholder: true,
    source: 'catalog',
  },
  {
    id: 'jinko-575',
    sku: 'JINKO-575',
    slug: '575w-tiger',
    name: 'JinkoSolar 575W',
    brandId: 'jinko',
    categoryId: 'solar-panels',
    shortDescription: 'Tiger-class wattage for residential arrays.',
    description:
      'Catalog placeholder for JinkoSolar ~575W modules popular with installers across Pakistan.',
    image: '/images/products/solar-panels-blue.jpg',
    specs: {
      Power: '575W class',
      Brand: 'JinkoSolar',
    },
    tags: ['Jinko', '575W'],
    featured: true,
    placeholder: true,
    source: 'catalog',
  },
  {
    id: 'jinko-620',
    sku: 'JINKO-620',
    slug: '620w-neo',
    name: 'JinkoSolar 620W Neo',
    brandId: 'jinko',
    categoryId: 'solar-panels',
    shortDescription: 'High-power Neo-class modules for C&I.',
    description:
      'Catalog placeholder for JinkoSolar ~620W Neo modules for factories and large roofs.',
    image: '/images/products/solar-farm.jpg',
    specs: {
      Power: '620W class',
      Brand: 'JinkoSolar',
    },
    tags: ['Jinko', '620W', 'commercial'],
    placeholder: true,
    source: 'catalog',
  },
  {
    id: 'csi-550',
    sku: 'CSI-550',
    slug: '550w-mono',
    name: 'Canadian Solar 550W',
    brandId: 'canadian-solar',
    categoryId: 'solar-panels',
    shortDescription: 'Durable 550W mono for banks and homes.',
    description:
      'Catalog placeholder for Canadian Solar ~550W modules. Ask for available stock batches.',
    image: '/images/products/solar-roof.jpg',
    specs: {
      Power: '550W class',
      Brand: 'Canadian Solar',
    },
    tags: ['Canadian Solar', '550W'],
    placeholder: true,
    source: 'catalog',
  },
  {
    id: 'csi-670',
    sku: 'CSI-670',
    slug: '670w-bifacial',
    name: 'Canadian Solar 670W Bifacial',
    brandId: 'canadian-solar',
    categoryId: 'solar-panels',
    shortDescription: 'Bifacial high-watt modules for commercial yards.',
    description:
      'Catalog placeholder for Canadian Solar bifacial ~670W modules where rear-side gain is available.',
    image: '/images/products/solar-farm.jpg',
    specs: {
      Power: '670W class',
      Type: 'Bifacial',
      Brand: 'Canadian Solar',
    },
    tags: ['Canadian Solar', '670W', 'bifacial'],
    placeholder: true,
    source: 'catalog',
  },

  // ——— Full systems ———
  {
    id: 'sys-3kw',
    sku: 'BRUQ-SYS-3KW',
    slug: '3kw-residential',
    name: '3kW Residential Solar Setup',
    brandId: 'b-ruq-systems',
    categoryId: 'solar-systems',
    shortDescription: 'Entry hybrid kit: panels + 24V lithium + BMS narrative.',
    description:
      'Packaged ~3kW residential setup sized for essential loads in Karachi homes. Typical bill of materials includes mono panels, hybrid inverter, B-RUQ 24V LiFePO4, and matched BMS. Final sizing on WhatsApp after load survey.',
    image: '/images/products/solar-roof.jpg',
    specs: {
      Class: '3kW',
      Battery: 'B-RUQ 24V LiFePO4',
      Scope: 'Panels + inverter + lithium + BMS',
      Market: 'Residential Karachi',
    },
    tags: ['3kW', 'residential', 'hybrid', 'Karachi'],
    featured: true,
    source: 'catalog',
  },
  {
    id: 'sys-5kw',
    sku: 'BRUQ-SYS-5KW',
    slug: '5kw-hybrid-home',
    name: '5kW Hybrid Home Setup',
    brandId: 'b-ruq-systems',
    categoryId: 'solar-systems',
    shortDescription: 'Pakistan’s most requested home hybrid + 51.2V lithium.',
    description:
      'Complete ~5kW hybrid package with B-RUQ 51.2V 100Ah-class storage, panels, inverter, and BMS. Built for typical Karachi load-shedding and AC essentials.',
    image: '/images/products/inverter.jpg',
    specs: {
      Class: '5kW',
      Battery: 'B-RUQ 51.2V ~5 kWh',
      Scope: 'Full hybrid kit',
      Market: 'Residential Pakistan',
    },
    tags: ['5kW', 'hybrid', '51.2V', 'home'],
    featured: true,
    source: 'catalog',
  },
  {
    id: 'sys-10kw',
    sku: 'BRUQ-SYS-10KW',
    slug: '10kw-commercial',
    name: '10kW Commercial / Large Home Setup',
    brandId: 'b-ruq-systems',
    categoryId: 'solar-systems',
    shortDescription: 'Larger array + ~10 kWh lithium for shops and big homes.',
    description:
      '~10kW-class setup with expanded panel count and B-RUQ 51.2V 200Ah-class storage. Suited to shops, clinics, and large residences across Pakistan.',
    image: '/images/products/solar-farm.jpg',
    specs: {
      Class: '10kW',
      Battery: 'B-RUQ 51.2V ~10 kWh',
      Scope: 'Commercial / large home',
      Market: 'Karachi & Pakistan',
    },
    tags: ['10kW', 'commercial', 'lithium'],
    featured: true,
    source: 'catalog',
  },
  {
    id: 'sys-custom',
    sku: 'BRUQ-SYS-CUSTOM',
    slug: 'custom-quote',
    name: 'Custom Solar + Lithium Design',
    brandId: 'b-ruq-systems',
    categoryId: 'solar-systems',
    shortDescription: 'Engineered quote from load list to bill of materials.',
    description:
      'Tell us your loads, backup hours, and roof space. We design a custom panel + inverter + B-RUQ lithium + BMS package for Karachi or anywhere in Pakistan.',
    image: '/images/products/energy-storage.jpg',
    specs: {
      Class: 'Custom',
      Process: 'Load survey → BOM → WhatsApp quote',
      Market: 'Pakistan-wide',
    },
    tags: ['custom', 'design', 'quote'],
    source: 'catalog',
  },
]

/** Lookup helpers — keep API-shaped for future DB swap */

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug)
}

export function getBrandsByCategory(categoryId: ProductCategoryId) {
  return brands.filter((b) => b.categoryId === categoryId)
}

export function getBrand(categorySlug: string, brandSlug: string) {
  const category = getCategory(categorySlug)
  if (!category) return undefined
  return brands.find((b) => b.categoryId === category.id && b.slug === brandSlug)
}

export function getVariantsByBrand(brandId: string) {
  return variants.filter((v) => v.brandId === brandId)
}

export function getVariant(
  categorySlug: string,
  brandSlug: string,
  variantSlug: string,
) {
  const brand = getBrand(categorySlug, brandSlug)
  if (!brand) return undefined
  return variants.find((v) => v.brandId === brand.id && v.slug === variantSlug)
}

export function getFeaturedVariants(limit = 6) {
  return variants.filter((v) => v.featured).slice(0, limit)
}

export function getBrandById(id: string) {
  return brands.find((b) => b.id === id)
}
