/**
 * Buyer guides. Do not invent citations. Sources stay empty unless a real page is named in the article.
 */

export interface BlogSource {
  label: string
  url: string
}

export interface BlogSection {
  heading: string
  paragraphs: string[]
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  datePublished: string
  dateModified: string
  author: string
  category: 'BMS' | 'Lithium' | 'Solar' | 'Systems'
  /** Primary keyword focus for SEO */
  focusKeyword: string
  seoTitle: string
  seoDescription: string
  image: string
  imageAlt: string
  sections: BlogSection[]
  faq?: { question: string; answer: string }[]
  sources: BlogSource[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-choose-bms-lifepo4-pakistan',
    title: 'How to Choose a BMS for LiFePO4 Packs in Pakistan',
    excerpt:
      'Match the series count and the continuous current before you pick Daly, JBD, or JK.',
    datePublished: '2026-11-20',
    dateModified: '2026-11-28',
    author: 'B-RUQ Team',
    category: 'BMS',
    focusKeyword: 'BMS LiFePO4 Pakistan',
    seoTitle: 'How to Choose a BMS for LiFePO4 in Pakistan | Daly JBD JK | B-RUQ',
    seoDescription:
      'Pick a BMS for 12V, 24V, or 48V LiFePO4 in Pakistan. Match the series count and the continuous current, then choose Daly, JBD, or JK.',
    image: '/images/products/bms-board.jpg',
    imageAlt: 'Circuit board representing a lithium battery management system BMS',
    sections: [
      {
        heading: 'What people actually ask',
        paragraphs: [
          'The first BMS question is which board matches the series count and the continuous current. Daly, JBD, and JK are the brands we quote for that job.',
          'In Pakistan and the wider South Asian solar market, BMS choice matters because load-shedding packs see daily deep cycles. A board that trips on fridge surge, mis-reads cell voltage, or cannot balance will strand a whole LiFePO4 bank.',
        ],
      },
      {
        heading: 'Match series count before brand',
        paragraphs: [
          'LiFePO4 cells are nominally ~3.2 V each. Common pack maths: 4S ≈ 12.8 V, 8S ≈ 25.6 V, 16S ≈ 51.2 V. Your BMS series range must include that count — a 4–8S board will not run a 16S home hybrid pack.',
          'Count the cells in series first, then size the continuous current above the inverter or load, with margin.',
        ],
      },
      {
        heading: 'Size continuous current with surge in mind',
        paragraphs: [
          'Size the continuous amps from the highest steady inverter draw, then leave headroom. A board that is too small trips when a fridge compressor or pump starts.',
          'B-RUQ stocks Daly YH (60A), YK (100A), and YM (200A) on 4–8S ranges for mid to high discharge packs, plus LCD displays for on-pack monitoring — alongside our lithium, panel, and full-setup lines. Higher series / active-balance options (JBD, JK, Seplos-style) are quoted from catalog when your pack needs them.',
        ],
      },
      {
        heading: 'Practical checklist for Karachi buyers',
        paragraphs: [
          '1) Confirm chemistry (LiFePO4) and series count. 2) Confirm continuous and peak current vs inverter. 3) Decide if you need Bluetooth/app, UART, or a wired LCD. 4) Ask about balance type (passive vs active). 5) WhatsApp B-RUQ with your pack photo or cell count — we quote Daly YH/YK/YM and other Chinese BMS brands from live stock.',
        ],
      },
    ],
    faq: [
      {
        question: 'What Daly BMS models does B-RUQ focus on?',
        answer:
          'Confirmed Daly SKUs we stock include YH 4–8S 60A, YK 4–8S 100A, YM 4–8S 200A, plus 3-inch and 4.3-inch LCD displays. Ask on WhatsApp for current stock.',
      },
      {
        question: 'Do I need a different BMS for 48V / 51.2V?',
        answer:
          'Yes. A 51.2V LiFePO4 pack is typically 16S. Use a BMS whose series range includes 16S (or a dedicated 16S rack BMS), not a 4–8S board meant for 12V/24V packs.',
      },
    ],
    sources: [],
  },
  {
    slug: 'daly-yh-yk-ym-bms-explained',
    title: 'Daly YH, YK, and YM BMS Explained for Pack Builders',
    excerpt:
      'What the YH 60A, YK 100A, and YM 200A lines mean in practice — plus why LCD displays show up on the same invoices.',
    datePublished: '2026-11-22',
    dateModified: '2026-11-28',
    author: 'B-RUQ Team',
    category: 'BMS',
    focusKeyword: 'Daly YH YK YM BMS',
    seoTitle: 'Daly YH YK YM BMS Explained | 60A 100A 200A Karachi | B-RUQ',
    seoDescription:
      'Understand Daly YH 4–8S 60A, YK 100A, and YM 200A BMS lines sold in Karachi, plus Daly LCD displays. Practical sizing tips from B-RUQ’s core BMS catalog.',
    image: '/images/products/bms-board.jpg',
    imageAlt: 'Electronic BMS board used for lithium battery pack protection',
    sections: [
      {
        heading: 'Why Daly naming matters on a quote',
        paragraphs: [
          'When Pakistani importers and pack shops talk “Daly BMS,” they usually mean a smart board with a series range and a continuous current class. On B-RUQ’s supplier documents, the core SKUs are YH 4–8S 60A, YK 4–8S 100A, and YM 4–8S 200A — plus 3-inch and 4.3-inch LCD modules.',
          'Those letter codes are a convenient way to talk current class without dumping the full model string into a WhatsApp chat. Always confirm the exact series range printed on the board against your cell count. B-RUQ also sells lithium packs, panels, and full setups — this guide focuses on BMS because that is where many Pakistan buyers still lack clear local content.',
        ],
      },
      {
        heading: 'YH 60A — mid-current packs',
        paragraphs: [
          'YH 4–8S 60A suits smaller 12V/24V LiFePO4 packs where continuous discharge stays well under 60A. Think compact UPS-style banks and light inverter loads — not a multi-AC 48V hybrid.',
        ],
      },
      {
        heading: 'YK 100A — the residential workhorse class',
        paragraphs: [
          'YK 4–8S 100A is the step up when the inverter draws harder. Size the continuous current above the steady load. 100A is a common class for mid-size 24V packs.',
        ],
      },
      {
        heading: 'YM 200A — high discharge',
        paragraphs: [
          'YM 4–8S 200A targets packs that must push higher continuous current. Undersizing here is how builders get nuisance protection trips under surge. If your design is 16S / 51.2V, ask us for a compatible high-series Daly or alternate brand rather than forcing a 4–8S board.',
        ],
      },
      {
        heading: 'LCD displays are not optional fluff',
        paragraphs: [
          'Daly 3-inch and 4.3-inch LCDs sit beside the BMS boards so you can read voltage, current, and protection status on the pack.',
        ],
      },
      {
        heading: 'How to request a B-RUQ quote',
        paragraphs: [
          'Message us on WhatsApp with: cell count (S), chemistry, continuous inverter amps, and whether you need an LCD. We stock Daly YH/YK/YM and will say clearly if another brand fits better — or if you need a finished B-RUQ lithium pack or full solar kit instead.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is YH better than YK?',
        answer:
          'Neither is universally better — YH is the 60A class and YK is the 100A class on the 4–8S Daly smart lines we stock. Choose by continuous current need.',
      },
    ],
    sources: [],
  },
  {
    slug: 'lithium-vs-tubular-battery-pakistan',
    title: 'Lithium vs Tubular Batteries for Pakistan Inverters',
    excerpt:
      'Lithium handles daily backup with less maintenance. Tubular still fits a rare outage and a smaller upfront budget.',
    datePublished: '2026-11-18',
    dateModified: '2026-11-28',
    author: 'B-RUQ Team',
    category: 'Lithium',
    focusKeyword: 'lithium vs tubular battery Pakistan',
    seoTitle: 'Lithium vs Tubular Battery Pakistan | LiFePO4 for Solar | B-RUQ',
    seoDescription:
      'Lithium or tubular for a Pakistan home inverter. LiFePO4 gives more usable capacity per cycle, and the pack still needs a BMS that matches the series count.',
    image: '/images/products/bruq-lithium-battery.jpg',
    imageAlt: 'Black B-RUQ lithium battery with the gold eagle logo',
    sections: [
      {
        heading: 'What changes with daily backup',
        paragraphs: [
          'For a home inverter that runs every outage, lithium needs less maintenance and gives more usable energy from the same nominal size. Match the pack to the inverter voltage.',
          'Tubular lead-acid can still suit a rare outage when the upfront budget is tight. Expect more maintenance and less usable depth of discharge.',
        ],
      },
      {
        heading: 'Why LiFePO4 suits frequent outages',
        paragraphs: [
          'LiFePO4 handles deep discharge and many cycles better than lead-acid. Lead-acid, including tubular, is usually planned near half its rated capacity. A LiFePO4 bank is often planned near 80 percent usable, so the same runtime needs less nominal capacity.',
        ],
      },
      {
        heading: 'The pack still needs a BMS',
        paragraphs: [
          'Every LiFePO4 pack needs a BMS. Series count and continuous amps come first. See the Daly YH, YK, and YM guide. On a finished B-RUQ pack, ask which BMS protects it and whether it talks to the hybrid inverter.',
          'Cycle-life numbers on a brochure vary. Warranty and how the pack handles a Pakistani summer matter more than a printed cycle count.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is tubular ever the right call?',
        answer:
          'Tubular can still make sense for rare outages and a tight upfront budget. For frequent backup, lithium needs less maintenance and gives more usable capacity. Expect more upkeep if you stay with tubular.',
      },
    ],
    sources: [],
  },
  {
    slug: 'size-solar-system-load-shedding-pakistan',
    title: 'How to Size a Hybrid Solar System for Pakistan Load Shedding',
    excerpt:
      'Inverter kilowatts, battery kilowatt-hours, and panel kilowatts answer three different questions.',
    datePublished: '2026-11-24',
    dateModified: '2026-11-28',
    author: 'B-RUQ Team',
    category: 'Systems',
    focusKeyword: 'solar system size load shedding Pakistan',
    seoTitle: 'Size a Solar System for Pakistan Load Shedding | Karachi Guide | B-RUQ',
    seoDescription:
      'Size the inverter, the lithium bank, and the panels as three separate numbers for load-shedding in Pakistan. The BMS current still belongs on the quote.',
    image: '/images/products/solar-roof.jpg',
    imageAlt: 'Rooftop solar panels on a residential building',
    sections: [
      {
        heading: 'Write the load list first',
        paragraphs: [
          'List the appliances, including air conditioners, fans, lights, a fridge, a pump, and anything else that must run in an outage. The inverter has to cover what is on at the same time. The panels and the battery depend on whether that use is in the day or at night.',
          'A home with one 1.5-ton AC is not the same quote as a home with three. Check the units you already use before you decide.',
        ],
      },
      {
        heading: 'What a full setup includes',
        paragraphs: [
          'A full setup quote includes panels, an inverter, B-RUQ lithium, and a BMS. Daly YH, YK, and YM are 4–8S. A 51.2V pack needs a 16S board.',
        ],
      },
      {
        heading: 'Where BMS fits on a “full setup” quote',
        paragraphs: [
          'Finished lithium cabinets hide the BMS; DIY or service packs put it on the line item. Either way, continuous BMS current must clear inverter discharge, and series count must match the pack. B-RUQ quotes Daly YH/YK/YM for 4–8S builds, with other Chinese BMS brands for 16S racks and active-balance needs — as part of the same catalog that covers batteries, panels, and full setups.',
          'When you WhatsApp us for a 3 kW, 5 kW, or 10 kW setup, send the load list and the outage hours. The quote includes a BMS. Prices stay off this page.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is a 5kW hybrid enough for one 1.5-ton AC plus essentials?',
        answer:
          'Often yes for one 1.5-ton AC plus lights and a fridge, if they are not all starting together. More air conditioners need a larger inverter. Measure the running load before you buy.',
      },
    ],
    sources: [],
  },
  {
    slug: '48v-vs-24v-lithium-battery-pakistan',
    title: '48V vs 24V Lithium Batteries for Pakistani Solar Homes',
    excerpt:
      'Why 51.2V packs dominate hybrid homes — and when a 24V 100Ah bank (plus the right BMS) still makes sense.',
    datePublished: '2026-11-21',
    dateModified: '2026-11-28',
    author: 'B-RUQ Team',
    category: 'Lithium',
    focusKeyword: '48V vs 24V lithium battery Pakistan',
    seoTitle: '48V vs 24V Lithium Battery Pakistan | 51.2V LiFePO4 | B-RUQ',
    seoDescription:
      'Compare 24V and 48V/51.2V LiFePO4 for Pakistan solar homes. When 24V 100Ah still fits, when to move to 16S, and which BMS series range you need.',
    image: '/images/products/bruq-lithium-battery.jpg',
    imageAlt: 'Black B-RUQ lithium battery for 24V and 48V home banks',
    sections: [
      {
        heading: 'What local buyers compare',
        paragraphs: [
          'A 24V 100Ah LiFePO4 bank is about 2.5 kWh. It can cover a workstation, fans, and a fridge for a short outage. Check peak discharge, the enclosure rating, how many packs you can parallel, and the warranty.',
          '12V packs suit small UPS loads. 24V suits many inverters around 3 kW. 48V, which is 51.2V and 16S, is the usual bank for larger hybrid homes.',
        ],
      },
      {
        heading: 'Cable current and inverter pairing',
        paragraphs: [
          'Higher voltage moves the same power at lower current, so the cables are thinner and the losses are lower. That is why 51.2V is the usual choice for a larger hybrid inverter. Keep 24V when the inverter is 24V only.',
        ],
      },
      {
        heading: 'BMS series range changes with voltage',
        paragraphs: [
          '4S ≈ 12.8V, 8S ≈ 25.6V, 16S ≈ 51.2V. B-RUQ’s Daly YH/YK/YM boards cover 4–8S classes; 16S home packs need a 16S-capable BMS (Daly high-series, JBD, JK, or rack/Seplos-style). Always state your inverter battery voltage in the WhatsApp quote.',
        ],
      },
    ],
    sources: [],
  },
  {
    slug: 'solar-panel-wattage-karachi-rooftops',
    title: 'Solar Panel Wattages Common on Karachi Rooftops',
    excerpt:
      'What wattage classes show up in local quotes — and how panel kW relates to battery and BMS sizing.',
    datePublished: '2026-11-25',
    dateModified: '2026-11-28',
    author: 'B-RUQ Team',
    category: 'Solar',
    focusKeyword: 'solar panels Karachi wattage',
    seoTitle: 'Solar Panel Wattages for Karachi Rooftops | B-RUQ',
    seoDescription:
      'Mono panel classes used on Karachi roofs, and how those plates connect to a lithium bank and a BMS on a B-RUQ quote.',
    image: '/images/products/solar-panels-blue.jpg',
    imageAlt: 'Blue solar panels installed in an array',
    sections: [
      {
        heading: 'Wattage classes on a quote',
        paragraphs: [
          'Large roofs are sometimes quoted with high-watt N-type modules. A summer planning figure of about 4 to 6 units per kilowatt of panels is only a sketch, not a guarantee.',
          'Most home quotes sit in the mid-500W to low-600W mono and N-type classes. Confirm the datasheet on your quote. Brands and flash data change with the container.',
        ],
      },
      {
        heading: 'Panels do not replace battery maths',
        paragraphs: [
          'If the outage is mostly in the day, the plates do more of the work and the battery can be smaller. If the load runs at night, you need more storage even with a large roof.',
        ],
      },
      {
        heading: 'Panels, lithium, and a BMS',
        paragraphs: [
          'We sell lithium batteries, BMS boards, panels, and full setups as equal lines. Every lithium bank still needs a BMS with the right series count and current. Daly YH, YK, and YM cover 4–8S. WhatsApp roof photos, your units, and whether you already have an inverter.',
        ],
      },
    ],
    sources: [],
  },
  {
    slug: 'how-to-size-solar-system-from-appliance-loads',
    title: 'How to Size a Solar System from Appliance Loads',
    excerpt:
      'Daytime loads run from the plates. The battery covers the night. Add a BMS. The result is only an idea.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    author: 'B-RUQ Team',
    category: 'Systems',
    focusKeyword: 'size solar system from appliance loads Pakistan',
    seoTitle: 'Size a Solar System from Appliance Loads in Pakistan | B-RUQ',
    seoDescription:
      'List each appliance, its watts, and its hours. Daytime use runs from the solar plates. The lithium battery covers the night. Pair the bank with a BMS. This is only an idea, not a final design.',
    image: '/images/products/solar-roof.jpg',
    imageAlt: 'Rooftop solar panels on a residential building',
    sections: [
      {
        heading: 'Start with the appliances',
        paragraphs: [
          'Write down each appliance, how many you have, the watts on the label, and how many hours it runs in a day. Add those up. That list is the load. A fan that runs all day is not the same load as an iron that runs for twenty minutes.',
        ],
      },
      {
        heading: 'Day loads run from the plates',
        paragraphs: [
          'While the sun is up, the solar plates carry the appliances that are on. The load calculator counts plates from a 555 W panel and shows the total kilowatts of that array. That count is a starting size for the roof, not a string layout or a final drawing.',
        ],
      },
      {
        heading: 'The battery covers the night',
        paragraphs: [
          'After sunset the plates stop producing. The lithium bank has to cover the hours the appliances still run. The result names how many B-RUQ packs, at a voltage and amp-hour size, cover that day. One pack is not always enough.',
        ],
      },
      {
        heading: 'Plates and a BMS',
        paragraphs: [
          'The quote still needs both the plates and a BMS. A 12.8 V pack is 4S, 25.6 V is 8S, and 51.2 V is 16S. Daly YH, YK, and YM boards are 4–8S, at 60 A, 100 A, and 200 A. A 16S bank needs a 16S board, such as JBD, JK, or a rack BMS. The continuous current has to sit above the inverter draw.',
        ],
      },
      {
        heading: 'This is only an idea',
        paragraphs: [
          'These numbers are an initial sizing concept, not a final engineering design. Before you buy, check the real appliance demand, inverter surge, battery discharge, BMS current, cables, earthing, and the site. WhatsApp the load list and we will quote panels, lithium, and a BMS. Prices are not on this page.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is this a final solar design?',
        answer:
          'No. It is an idea for a day in Pakistan. Ask us to check the load, the inverter, and the site before you purchase.',
      },
      {
        question: 'Do the panels run the house at night?',
        answer:
          'No. The plates cover use while the sun is up. The battery covers the night.',
      },
    ],
    sources: [],
  },
]

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug)
}

export function getPostsByCategory(category: BlogPost['category']) {
  return blogPosts.filter((p) => p.category === category)
}
