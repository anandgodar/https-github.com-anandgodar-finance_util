import type { StateTaxSpec } from './types';

const RETRIEVED = '2026-12-24';

const WI_RATES = {
  source: 'Wisconsin Department of Revenue, Tax Rates FAQ: 2026 individual income tax rate schedules (3.50% / 4.40% / 5.30% / 7.65%)',
  sourceUrl: 'https://www.revenue.wi.gov/Pages/FAQS/pcs-taxrates.aspx',
  retrievedAt: RETRIEVED,
};

const WI_FORM1 = {
  source: 'Wisconsin Department of Revenue, 2026 Form 1-ES Instructions: 2026 standard deduction schedule and $700 exemptions',
  sourceUrl: 'https://www.revenue.wi.gov/TaxForms2026/2026-Form1-ES-Inst.pdf',
  retrievedAt: RETRIEVED,
};

const WI_PUB121 = {
  source: 'Wisconsin Department of Revenue, Publication 121 (01/26), Reciprocity — agreements with Illinois, Indiana, Kentucky and Michigan; Form W-220',
  sourceUrl: 'https://www.revenue.wi.gov/DOR%20Publications/pb121.pdf',
  retrievedAt: RETRIEVED,
};

// Rates and brackets as printed for 2026 (head of household uses the single schedule).
const WI_SINGLE = [
  { upTo: 15110, rate: 0.035 },
  { upTo: 51950, rate: 0.044 },
  { upTo: 332720, rate: 0.053 },
  { upTo: null, rate: 0.0765 },
];
const WI_JOINT = [
  { upTo: 20150, rate: 0.035 },
  { upTo: 69260, rate: 0.044 },
  { upTo: 443630, rate: 0.053 },
  { upTo: null, rate: 0.0765 },
];

/*
 * Sliding-scale standard deduction, as printed in the 2026 Form 1-ES instructions:
 *   single  $13,960 − 12%     × (income − $20,120)   → $0 at $136,453
 *   joint   $25,840 − 19.778% × (income − $29,040)   → $0 at $159,690
 *   HoH     $18,030 − 22.515% × (income − $20,120), then the single amount from $58,827
 */
export const WISCONSIN: StateTaxSpec = {
  code: 'WI',
  slug: 'wisconsin',
  name: 'Wisconsin',
  taxYear: 2026,
  rateLead: '3.5%–7.65% state tax',
  summary:
    'Wisconsin taxes wages at 3.5% to 7.65% after a sliding-scale standard deduction that shrinks as income rises — $13,960 for a single filer at low incomes, about $9,170 at $60,000 and nothing above $136,453 — plus a $700 personal exemption.',
  wageTax: { kind: 'brackets', single: WI_SINGLE, married: WI_JOINT, hoh: WI_SINGLE, ...WI_RATES },
  deduction: {
    kind: 'standard',
    single: 14660,
    married: 27240,
    hoh: 18730,
    phaseout: {
      single: [{ amount: 13960, start: 20120, rate: 0.12 }],
      married: [{ amount: 25840, start: 29040, rate: 0.19778 }],
      hoh: [
        { amount: 18030, start: 20120, rate: 0.22515 },
        { amount: 13960, start: 20120, rate: 0.12 },
      ],
    },
    additional: { single: 700, married: 1400, hoh: 700 },
    ...WI_FORM1,
  },
  payrollDeductions: [],
  lines: [
    {
      label: 'Wisconsin state income tax',
      rateText: '3.50% / 4.40% / 5.30% / 7.65%',
      computed: true,
      detail:
        'Single and head of household: 3.5% to $15,110, 4.4% to $51,950, 5.3% to $332,720, 7.65% above. Married filing jointly: $20,150 / $69,260 / $443,630. Wisconsin adjusts the brackets each year.',
      ...WI_RATES,
    },
    {
      label: 'Sliding-scale standard deduction',
      rateText: '$13,960 single / $25,840 joint / $18,030 head of household, phasing out',
      computed: true,
      detail:
        'The deduction falls by 12% of income above $20,120 for a single filer (19.778% above $29,040 jointly) and reaches zero at $136,453 single or $159,690 joint. At $60,000 a single filer gets about $9,170. The calculator uses this formula; the table in the Form 1 booklet works in $500 bands, so the form can differ by a few dollars.',
      ...WI_FORM1,
    },
    {
      label: 'Personal exemption',
      rateText: '$700 per person',
      computed: true,
      detail: 'One exemption for a single or head-of-household filer and two for a joint return. Dependents ($700 each) and the extra $250 for age 65 or older are not counted.',
      ...WI_FORM1,
    },
  ],
  notes: [
    {
      title: 'Reciprocity with Illinois, Indiana, Kentucky and Michigan',
      body:
        'Wisconsin has reciprocity agreements with four states: Illinois, Indiana, Kentucky and Michigan. Residents of those states working in Wisconsin file Form W-220 with their employer to stop Wisconsin withholding on the covered wages and pay tax to their home state instead.',
      ...WI_PUB121,
    },
    {
      title: 'The deduction does most of the work at low incomes',
      body:
        'Because the standard deduction phases out, a Wisconsin raise is taxed at more than the bracket rate: each extra dollar of a single filer\'s income in the phase-out range also removes 12 cents of deduction. At the 4.4% bracket that adds about 0.5 percentage points to the effective marginal rate.',
      ...WI_FORM1,
    },
    {
      title: 'What a $60,000 salary owes',
      body:
        'A single filer on $60,000 subtracts a $9,174 standard deduction and the $700 exemption, which leaves about $50,126 of taxable income. The tax is $528.85 on the first $15,110 plus 4.4% of the rest, about $2,070.',
      ...WI_FORM1,
    },
  ],
  neighbors: [
    { slug: 'minnesota', name: 'Minnesota', why: 'borders Wisconsin; 5.35%–9.85%' },
    { slug: 'illinois', name: 'Illinois', why: 'borders Wisconsin; reciprocal state' },
    { slug: 'michigan', name: 'Michigan', why: 'borders Wisconsin; reciprocal state' },
    { slug: 'iowa', name: 'Iowa', why: 'borders Wisconsin; flat 3.8%' },
  ],
  _meta: {
    taxYear: 2026,
    retrievedAt: RETRIEVED,
    description:
      'Wisconsin 2026 rate schedules (DOR Tax Rates FAQ), and the 2026 sliding-scale standard deduction and $700 exemption from the Form 1-ES instructions. Reciprocity from DOR Publication 121 (01/26).',
  },
};
