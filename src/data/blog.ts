/**
 * Blog / guides — written from real public forum questions.
 * Every post lists visible source URLs; do not invent citations.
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
      'Series count, continuous amps, balancing, and why Daly / JBD / JK show up in every pack-builder conversation — answered from real forum threads.',
    datePublished: '2026-11-20',
    dateModified: '2026-11-28',
    author: 'B-RUQ Team',
    category: 'BMS',
    focusKeyword: 'BMS LiFePO4 Pakistan',
    seoTitle: 'How to Choose a BMS for LiFePO4 in Pakistan | Daly JBD JK | B-RUQ',
    seoDescription:
      'Pick the right battery management system for 12V/24V/48V LiFePO4 in Karachi: series (4S–16S), current rating, and Daly vs JBD vs JK trade-offs with sourced forum discussion.',
    image: '/images/products/circuit-board.jpg',
    imageAlt: 'Circuit board representing a lithium battery management system BMS',
    sections: [
      {
        heading: 'What people actually ask',
        paragraphs: [
          'On pack-builder forums, the first BMS question is almost never “which logo looks nicest.” It is: which board for my series count and continuous current — and which Chinese brand (Daly, JBD, JK, and others) people trust after real installs.',
          'In Pakistan and the wider South Asian solar market, BMS choice matters because load-shedding packs see daily deep cycles. A board that trips on fridge surge, mis-reads cell voltage, or cannot balance will strand a whole LiFePO4 bank.',
        ],
      },
      {
        heading: 'Match series count before brand',
        paragraphs: [
          'LiFePO4 cells are nominally ~3.2 V each. Common pack maths: 4S ≈ 12.8 V, 8S ≈ 25.6 V, 16S ≈ 51.2 V. Your BMS series range must include that count — a 4–8S board will not run a 16S home hybrid pack.',
          'Retailers that stock JK, JBD, and Daly boards in the region document the same rule: count cells in series first, then size continuous current above your inverter or load peak with margin.',
        ],
      },
      {
        heading: 'Size continuous current with surge in mind',
        paragraphs: [
          'Forum builders repeatedly size BMS continuous amps from the highest steady inverter/load draw, then leave headroom. Undersizing shows up as nuisance trips when a fridge compressor or pump starts.',
          'B-RUQ stocks Daly YH (60A), YK (100A), and YM (200A) on 4–8S ranges for mid to high discharge packs, plus LCD displays for on-pack monitoring — alongside our lithium, panel, and full-setup lines. Higher series / active-balance options (JBD, JK, Seplos-style) are quoted from catalog when your pack needs them.',
        ],
      },
      {
        heading: 'What Reddit builders say about Daly, JBD, and JK',
        paragraphs: [
          'In a November 2025 r/18650masterrace thread comparing JK, Daly, JBD, and XiaoXiang, multiple builders preferred JK for larger builds and JBD for compact packs; Daly was often ranked lower for reliability and app quality.',
          'A separate r/SolarDIY thread on Daly BMS for a 48V 16S pack echoed mixed field results: some boards run for years; others switched to JK citing build quality, sensors, and app setup. An r/batteries thread called Daly “low tier,” JBD “mid,” and JK “high tier” among the ubiquitous Chinese options.',
          'Those are community opinions, not lab certifications. For Karachi buyers, treat them as due-diligence signals: confirm series/current, ask about balance current and temperature sensing, and buy from a local supplier who can replace a dead board.',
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
    sources: [
      {
        label: 'r/18650masterrace — JK BMS vs Daly vs JBD vs XiaoXiang',
        url: 'https://www.reddit.com/r/18650masterrace/comments/1oszawq/jk_bms_vs_daly_vs_jbd_vs_xiaoxiang/',
      },
      {
        label: 'r/SolarDIY — Daly BMS Experience (48V 16S)',
        url: 'https://www.reddit.com/r/SolarDIY/comments/1paf0m5/daly_bms_experience/',
      },
      {
        label: 'r/batteries — Daly BMS - Absolute Trash?',
        url: 'https://www.reddit.com/r/batteries/comments/1t88w1f/daly_bms_absolute_trash/',
      },
      {
        label: 'PowerRun — How to choose JK / JBD / Daly BMS (series & current)',
        url: 'https://powerrun.in/bms-balancers/',
      },
    ],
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
          'YK 4–8S 100A is the step-up when your inverter draws harder. Forum and retail guides alike stress sizing continuous BMS current with margin above steady load; 100A is a common class for mid-size 24V packs.',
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
          'Daly 3-inch and 4.3-inch LCDs appear alongside the BMS SKUs because installers want voltage, current, and protection status without opening an app. Community threads often criticize Daly’s Wi‑Fi/app experience; a wired LCD is a practical workaround for workshop and field use.',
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
    sources: [
      {
        label: 'r/SolarDIY — Daly BMS Experience (app / Wi‑Fi notes)',
        url: 'https://www.reddit.com/r/SolarDIY/comments/1paf0m5/daly_bms_experience/',
      },
      {
        label: 'PowerRun — Daly Smart BMS series & current listings',
        url: 'https://powerrun.in/bms-balancers/',
      },
      {
        label: 'AmpereX Pakistan — Daly / JK / JBD product catalog context',
        url: 'https://amperex.pk/products',
      },
    ],
  },
  {
    slug: 'lithium-vs-tubular-battery-pakistan',
    title: 'Lithium vs Tubular Batteries for Pakistan Inverters',
    excerpt:
      'r/SolarPakistan buyers keep asking the same question for 3kW Nitrox-style systems — here is a clear, sourced answer without prices.',
    datePublished: '2026-11-18',
    dateModified: '2026-11-28',
    author: 'B-RUQ Team',
    category: 'Lithium',
    focusKeyword: 'lithium vs tubular battery Pakistan',
    seoTitle: 'Lithium vs Tubular Battery Pakistan | LiFePO4 for Solar | B-RUQ',
    seoDescription:
      'Should you buy lithium or tubular for a Pakistan home inverter? Summary of r/SolarPakistan advice plus LiFePO4 depth-of-discharge basics — and why BMS compatibility still matters.',
    image: '/images/products/lithium-battery.jpg',
    imageAlt: 'Lithium battery pack for solar and inverter backup',
    sections: [
      {
        heading: 'The question from r/SolarPakistan',
        paragraphs: [
          'In September 2025, a homeowner on r/SolarPakistan asked whether to pair a 3kW Nitrox system with lithium or tubular batteries for home backup. Replies were blunt: lithium is better on nearly every technical axis; brand/inverter compatibility still matters.',
          'Commenters highlighted less maintenance, longer life, better energy density, and that lithium pricing had fallen versus prior years. Several pointed buyers toward inverter-matched lithium packs or locally assembled LiFePO4 with clear warranty terms.',
        ],
      },
      {
        heading: 'Why LiFePO4 wins for frequent outages',
        paragraphs: [
          'A related r/batteries discussion from South Asia framed the same choice for frequent outages: LiFePO4 handles deep discharge and many cycles better than lead-acid; lead-acid remains mainly an upfront-budget option for occasional backup.',
          'Lead-acid (including tubular) typically dislikes deep discharge; usable capacity is often planned near ~50% depth of discharge. LiFePO4 guides for Pakistan load-shedding commonly plan ~80% usable — so the same runtime needs less nominal kWh.',
        ],
      },
      {
        heading: 'Do not skip the BMS conversation',
        paragraphs: [
          'Every sealed LiFePO4 pack ships with (or requires) a BMS. If you build or service packs, series count and continuous amps come first — see our Daly YH/YK/YM guide. If you buy a finished B-RUQ pack, ask which BMS class protects it and whether it talks to your hybrid inverter.',
          'r/SolarPakistan comparison threads also warn that cycle-life marketing numbers vary by datasheet; warranty years and heat management in Pakistani summers may matter more than a brochure cycle count.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is tubular ever the right call?',
        answer:
          'Community consensus on r/SolarPakistan leans lithium for frequent backup. Tubular can still make sense for rare outages and a tight upfront budget — but expect more maintenance and less usable depth of discharge.',
      },
    ],
    sources: [
      {
        label: 'r/SolarPakistan — Lithium vs Tubular Battery',
        url: 'https://www.reddit.com/r/SolarPakistan/comments/1ncg26b/lithium_vs_tubular_battery/',
      },
      {
        label: 'r/batteries — Lead acid or Li-ion with inverter',
        url: 'https://www.reddit.com/r/batteries/comments/1kdmi92/which_battery_is_better_to_use_with_inverter_lead/',
      },
      {
        label: 'r/SolarPakistan — 24V LiFePO4 local market comparison',
        url: 'https://www.reddit.com/r/SolarPakistan/comments/1t0s0dl/deep_dive_sidebyside_comparison_of_24v_lithium/',
      },
      {
        label: 'LoadAndWatt — LiFePO4 vs tubular usable DoD for load shedding',
        url: 'https://loadandwatt.com/pakistan-solar-load-shedding-calculator/',
      },
    ],
  },
  {
    slug: 'size-solar-system-load-shedding-pakistan',
    title: 'How to Size a Hybrid Solar System for Pakistan Load Shedding',
    excerpt:
      'Inverter kW, battery kWh, and panel kW are three different maths problems — pulled from real Karachi / Pakistan threads.',
    datePublished: '2026-11-24',
    dateModified: '2026-11-28',
    author: 'B-RUQ Team',
    category: 'Systems',
    focusKeyword: 'solar system size load shedding Pakistan',
    seoTitle: 'Size a Solar System for Pakistan Load Shedding | Karachi Guide | B-RUQ',
    seoDescription:
      'How r/SolarPakistan users size hybrid inverters, LiFePO4 banks, and panels for load shedding. Practical rules for Karachi homes — plus why BMS current rating still belongs on the BOM.',
    image: '/images/products/solar-roof.jpg',
    imageAlt: 'Rooftop solar panels on a residential building',
    sections: [
      {
        heading: 'Real loads people post',
        paragraphs: [
          'An August 2026 r/SolarPakistan post asked for a full hybrid design under ~12-hour intermittent load shedding with a 1.5-ton AC, DC fans, LEDs, laptops, fridge, pump, iron, and washing machine. Experienced commenters suggested roughly a 6–8 kW inverter (oversizing for expansion), with panel and battery capacity debated based on daytime vs nighttime outages.',
          'A Karachi first-floor thread with three 1.5-ton ACs pushed suggestions toward much larger arrays (around 15 kW class) — and reminded posters to measure actual KE meter units before locking a BOM.',
        ],
      },
      {
        heading: 'Three sizes, three formulas',
        paragraphs: [
          'Pakistan-oriented calculators separate: (1) inverter from running watts + largest motor surge, (2) battery kWh from running kW × outage hours ÷ usable DoD, (3) panels from daily kWh ÷ (sun hours × system efficiency). Getting one right does not automatically fix the others.',
          'Example planning rule published for a 1 kW continuous load: at 80% LiFePO4 usable DoD you need about 15 kWh nominal for 12 hours — scale linearly with your real running kW. Tubular at ~50% DoD needs more nominal kWh for the same runtime.',
        ],
      },
      {
        heading: 'Where BMS fits on a “full setup” quote',
        paragraphs: [
          'Finished lithium cabinets hide the BMS; DIY or service packs put it on the line item. Either way, continuous BMS current must clear inverter discharge, and series count must match the pack. B-RUQ quotes Daly YH/YK/YM for 4–8S builds, with other Chinese BMS brands for 16S racks and active-balance needs — as part of the same catalog that covers batteries, panels, and full setups.',
          'When you WhatsApp us for a 3kW / 5kW / 10kW-style setup, lead with your load list and outage hours — we will return a BMS-aware bill of materials without publishing prices online.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is a 5kW hybrid enough for one 1.5-ton AC plus essentials?',
        answer:
          'Often yes for many Karachi homes, but surge and simultaneous loads matter. Forum advice for heavier AC counts jumps to 8–15 kW class inverters — measure your running load before buying.',
      },
    ],
    sources: [
      {
        label: 'r/SolarPakistan — Hybrid setup for 12-hr load shedding',
        url: 'https://www.reddit.com/r/SolarPakistan/comments/1vg7t1d/need_help_in_installing_the_hybrid_solar_setup/',
      },
      {
        label: 'r/SolarPakistan — Installing solar for first floor (Karachi)',
        url: 'https://www.reddit.com/r/SolarPakistan/comments/1rmf7r1/installing_solar_for_first_floor_karachi/',
      },
      {
        label: 'r/SolarPakistan — 20kW solar + battery advice (Karachi)',
        url: 'https://www.reddit.com/r/SolarPakistan/comments/1wxhmrh/need_advice_on_a_20kw_solar_battery_setup_in/',
      },
      {
        label: 'LoadAndWatt — Pakistan solar load-shedding calculator',
        url: 'https://loadandwatt.com/pakistan-solar-load-shedding-calculator/',
      },
      {
        label: 'Zarkaar Power — 12-hour solar backup LFP sizing',
        url: 'https://zarkaarpower.com/12-hour-solar-backup',
      },
    ],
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
    image: '/images/products/energy-storage.jpg',
    imageAlt: 'Energy storage batteries for residential solar systems',
    sections: [
      {
        heading: 'What local buyers compare',
        paragraphs: [
          'An r/SolarPakistan deep-dive compared popular 24V 100Ah (~2.5–2.7 kWh) LiFePO4 options for workstation, fans, and fridge backup during short load-shedding windows — focusing on peak discharge, IP rating, parallel count, and warranty rather than brochure hype alone.',
          'Broader Pakistan buyer guides describe 12V packs for small UPS loads, 24V for ~3 kW-class inverters, and 48V/51.2V (16S) as the standard for 5–8 kW+ hybrid homes.',
        ],
      },
      {
        heading: 'Cable current and inverter pairing',
        paragraphs: [
          'Higher voltage moves the same power at lower current — thinner cables and lower losses. That is why 51.2V wins for larger hybrid inverters. A 24V bank can still be correct if your inverter is 24V-only (common on some 3kW Nitrox-class systems discussed on r/SolarPakistan).',
        ],
      },
      {
        heading: 'BMS series range changes with voltage',
        paragraphs: [
          '4S ≈ 12.8V, 8S ≈ 25.6V, 16S ≈ 51.2V. B-RUQ’s Daly YH/YK/YM boards cover 4–8S classes; 16S home packs need a 16S-capable BMS (Daly high-series, JBD, JK, or rack/Seplos-style). Always state your inverter battery voltage in the WhatsApp quote.',
        ],
      },
    ],
    sources: [
      {
        label: 'r/SolarPakistan — 24V LiFePO4 side-by-side comparison',
        url: 'https://www.reddit.com/r/SolarPakistan/comments/1t0s0dl/deep_dive_sidebyside_comparison_of_24v_lithium/',
      },
      {
        label: 'r/SolarPakistan — Lithium vs tubular (3kW Nitrox context)',
        url: 'https://www.reddit.com/r/SolarPakistan/comments/1ncg26b/lithium_vs_tubular_battery/',
      },
      {
        label: 'Alladin Store — LiFePO4 sizes guide Pakistan (12V/24V/48V)',
        url: 'https://alladin.pk/blogs/news/lithium-ion-battery-guide-pakistan-lifepo4-sizes-prices',
      },
      {
        label: 'PowerRun — LiFePO4 series count (4S/8S/16S) for BMS selection',
        url: 'https://powerrun.in/bms-balancers/',
      },
    ],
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
      'Common mono panel wattage classes for Karachi solar installs, how forum users estimate daily units, and how panels connect to lithium + BMS quotes at B-RUQ.',
    image: '/images/products/solar-panels-blue.jpg',
    imageAlt: 'Blue solar panels installed in an array',
    sections: [
      {
        heading: 'What Karachi threads mention',
        paragraphs: [
          'A Karachi r/SolarPakistan discussion of a ~20 kW proposal referenced high-watt N-type bifacial modules (645W-class Jinko in that post) paired with a large hybrid inverter and expandable lithium. Commenters estimated summer daily generation with a rough “panel kW × 4–6 units” rule of thumb for planning — not a guarantee.',
          'Smaller residential quotes in Pakistan retail catalogs commonly sit in the mid-500W to low-600W mono / N-type classes. Exact flash data and available brands change by container — always confirm the datasheet on your quote.',
        ],
      },
      {
        heading: 'Panels do not replace battery maths',
        paragraphs: [
          'Daytime-heavy load shedding can lean on panels + a modest battery; nighttime-heavy loads need more kWh storage even with a large roof. That split appears repeatedly in Pakistan sizing threads.',
        ],
      },
      {
        heading: 'Tie-back to B-RUQ’s BMS-first catalog',
        paragraphs: [
          'We sell lithium batteries, BMS boards, panels, and full setups as equal product lines. Every lithium bank on that roof still needs correct BMS protection — which is why our guides dig deep on Daly YH/YK/YM and related boards. WhatsApp us with roof photos, KE units, and whether you already have an inverter.',
        ],
      },
    ],
    sources: [
      {
        label: 'r/SolarPakistan — 20kW solar + battery setup in Karachi',
        url: 'https://www.reddit.com/r/SolarPakistan/comments/1wxhmrh/need_advice_on_a_20kw_solar_battery_setup_in/',
      },
      {
        label: 'r/SolarPakistan — Installing solar for first floor (Karachi)',
        url: 'https://www.reddit.com/r/SolarPakistan/comments/1rmf7r1/installing_solar_for_first_floor_karachi/',
      },
      {
        label: 'LoadAndWatt — panel array sizing from daily kWh & sun hours',
        url: 'https://loadandwatt.com/pakistan-solar-load-shedding-calculator/',
      },
    ],
  },
]

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug)
}

export function getPostsByCategory(category: BlogPost['category']) {
  return blogPosts.filter((p) => p.category === category)
}
