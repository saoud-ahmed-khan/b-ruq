/** Site-wide FAQs — BMS questions weighted for AEO capture; all lines covered. */

export const homeFaqs = [
  {
    question: 'What does B-RUQ sell in Karachi?',
    answer:
      'B-RUQ sells four equal product lines: B-RUQ LiFePO4 lithium batteries, Daly and Chinese BMS boards, solar panels, and full solar system setups. WhatsApp for a quote. Quotes and delivery cover all of Pakistan.',
  },
  {
    question: 'Which Daly BMS models are available?',
    answer:
      'We stock Daly YH 4–8S 60A, YK 4–8S 100A, and YM 4–8S 200A smart BMS, plus 3-inch and 4.3-inch Daly LCD displays. JBD, JK, and Seplos-style boards are quoted on WhatsApp.',
  },
  {
    question: 'How do I get a price?',
    answer:
      'We do not publish prices online. Use Request quote — the WhatsApp message includes the product you were viewing.',
  },
  {
    question: 'Do you only sell BMS?',
    answer:
      'No. Lithium batteries, BMS, solar panels, and complete solar setups are all first-class lines.',
  },
]

/** Visible short answers. No third-party citations — these restate the catalog. */
export const buyerAnswers = [
  {
    question: 'How do I choose a Daly BMS in Pakistan?',
    answer:
      'Count the series cells first. A 12.8V LiFePO4 pack is 4S, 25.6V is 8S, and a 51.2V home bank is 16S. The Daly YH, YK, and YM boards we stock are 4–8S, so they do not run a 16S pack. Then match continuous current: YH 60A, YK 100A, YM 200A. If the inverter draws more than that, ask for a JBD, JK, or rack BMS. Prices are on WhatsApp, not on this page.',
    linkLabel: 'See Daly BMS boards',
    href: '/products/bms/daly',
    image: '/images/bms-home.webp',
    imageAlt: 'Green BMS board with a silver cover on a white stand',
  },
  {
    question: 'Should I buy 24V or 48V lithium in Pakistan?',
    answer:
      'Use the voltage your inverter accepts. Most hybrid home inverters here use a 51.2V LiFePO4 bank, sold as 48V. A 25.6V bank still suits smaller inverters and some UPS loads. Size amp-hours from the backup hours you need, and pair the bank with a BMS that matches the series count.',
    href: '/blog/48v-vs-24v-lithium-battery-pakistan',
    linkLabel: 'Compare 24V and 48V',
    image: '/images/products/bruq-lithium-battery.jpg',
    imageAlt: 'Black B-RUQ lithium battery',
  },
  {
    question: 'How big a solar setup do I need for load-shedding?',
    answer:
      'We quote panels, an inverter, B-RUQ lithium, and a BMS together. A 3kW essentials quote is not a 10kW quote.',
    href: '/products/solar-systems',
    linkLabel: 'See full solar setups',
    image: '/images/products/solar-roof.jpg',
    imageAlt: 'Solar panels on a roof',
  },
  {
    question: 'Can I get an EV bike or car lithium battery?',
    answer:
      'WhatsApp the pack voltage, amp-hours, and whether the bike or car needs a matching BMS. EV lithium packs are quoted with the home LiFePO4 batteries.',
    href: '/products/lithium-batteries',
    linkLabel: 'See LiFePO4 packs',
  },
]

export const lithiumFaqs = [
  {
    question: 'Is 24V or 48V lithium the right bank in Pakistan?',
    answer:
      'Match the inverter. A 51.2V LiFePO4 bank (called 48V) is the usual choice for a hybrid home inverter. A 25.6V bank fits smaller inverters and some UPS loads. The BMS series count has to match that voltage: 8S for 24V-class packs and 16S for 51.2V.',
  },
  {
    question: 'Do you quote EV bike and car lithium batteries?',
    answer:
      'Yes. WhatsApp the voltage, amp-hours, and whether the bike or car needs a BMS.',
  },
]

export const systemFaqs = [
  {
    question: 'How do I size a solar setup for load-shedding?',
    answer:
      'A full setup quote includes panels, an inverter, B-RUQ lithium, and a BMS. A 3kW essentials quote is not a 10kW quote.',
  },
]

export const bmsFaqs = [
  {
    question: 'How do I choose between Daly YH, YK, and YM?',
    answer:
      'Match continuous current: YH is 60A, YK is 100A, YM is 200A on the 4–8S Daly smart lines we stock. Confirm your cell series count (4S–8S) before ordering.',
  },
  {
    question: 'Can a 4–8S BMS run a 48V / 51.2V pack?',
    answer:
      'No. A 51.2V LiFePO4 pack is typically 16S. You need a BMS whose series range includes 16S — ask us for Daly high-series, JBD, JK, or rack-style options.',
  },
  {
    question: 'Do you sell JBD and JK BMS as well as Daly?',
    answer:
      'Yes. Daly YH, YK, and YM are in stock. JBD, JK, and Seplos-style boards are quoted on WhatsApp.',
  },
]
