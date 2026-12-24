import type { StateTaxSpec } from './types';

const RETRIEVED = '2026-12-24';

const AR_FORMULA = {
  source: 'Arkansas Department of Finance and Administration, Withholding Tax Formula (effective January 1, 2026, revised after the May 2026 rate cut): standard deduction $2,470; rates 0%–3.7%; $29 personal tax credit per exemption',
  sourceUrl: 'https://www.dfa.arkansas.gov/wp-content/uploads/Withholding-Tax-Formula.pdf',
  retrievedAt: '2026-12-24',
};

const AR_ES = {
  source: 'Arkansas Department of Finance and Administration, 2026 Form AR1000ES: standard deduction $2,470 per taxpayer; tax credit $29 single, $58 married filing joint or head of household',
  sourceUrl: 'https://www.dfa.arkansas.gov/wp-content/uploads/2026_Final_AR1000ES_2.pdf',
  retrievedAt: '2026-12-24',
};

const AR_CUT = {
  source: 'EY Tax News 2026-1239 (June 9, 2026): H.B. 1001 lowers the top individual rate from 3.9% to 3.7%, retroactive to January 1, 2026',
  sourceUrl: 'https://taxnews.ey.com/news/2026-1239-arkansas-law-lowers-top-individual-income-tax-rate-retroactive-to-january-1-2026',
  retrievedAt: '2026-12-24',
};

/**
 * Above $94,700 of net taxable income the formula's subtraction moves from
 * $367.16 to $369.90, then shrinks by $10 for each $100 of income until it is
 * $79.90 from $97,601 up, which claws back the benefit of the lower brackets.
 * Expressed here as an amount added to the marginal-bracket tax: $367.16 minus
 * the printed subtraction (so the first step is slightly negative).
 */
const AR_ADJUSTMENT = [
  { upTo: 94700, value: 0 },
  { upTo: 94800, value: -2.74 },
  { upTo: 94900, value: 7.26 },
  { upTo: 95000, value: 17.26 },
  { upTo: 95100, value: 27.26 },
  { upTo: 95200, value: 37.26 },
  { upTo: 95300, value: 47.26 },
  { upTo: 95400, value: 57.26 },
  { upTo: 95500, value: 67.26 },
  { upTo: 95600, value: 77.26 },
  { upTo: 95700, value: 87.26 },
  { upTo: 95800, value: 97.26 },
  { upTo: 95900, value: 107.26 },
  { upTo: 96000, value: 117.26 },
  { upTo: 96100, value: 127.26 },
  { upTo: 96200, value: 137.26 },
  { upTo: 96300, value: 147.26 },
  { upTo: 96400, value: 157.26 },
  { upTo: 96500, value: 167.26 },
  { upTo: 96600, value: 177.26 },
  { upTo: 96700, value: 187.26 },
  { upTo: 96800, value: 197.26 },
  { upTo: 96900, value: 207.26 },
  { upTo: 97000, value: 217.26 },
  { upTo: 97100, value: 227.26 },
  { upTo: 97200, value: 237.26 },
  { upTo: 97300, value: 247.26 },
  { upTo: 97400, value: 257.26 },
  { upTo: 97500, value: 267.26 },
  { upTo: 97600, value: 277.26 },
  { upTo: null, value: 287.26 },
];

const AR_BRACKETS = [
  { upTo: 5599, rate: 0 },
  { upTo: 11199, rate: 0.02 },
  { upTo: 15999, rate: 0.03 },
  { upTo: 26399, rate: 0.034 },
  { upTo: null, rate: 0.037 },
];

export const ARKANSAS: StateTaxSpec = {
  code: 'AR',
  slug: 'arkansas',
  name: 'Arkansas',
  taxYear: 2026,
  rateLead: '0%–3.7% state tax',
  summary:
    'Arkansas taxes 2026 wages at 0% up to $5,599 of net taxable income, then 2%, 3% and 3.4%, and 3.7% above $26,399 (cut from 3.9% in May 2026, retroactive to January 1), after a $2,470 standard deduction; a $29 personal credit comes off the tax, and above about $94,700 the benefit of the lower brackets is phased back out.',
  wageTax: { kind: 'brackets', single: AR_BRACKETS, married: AR_BRACKETS, hoh: AR_BRACKETS, ...AR_FORMULA },
  deduction: { kind: 'standard', single: 2470, married: 4940, hoh: 2470, ...AR_ES },
  adjustments: {
    addOns: [
      {
        id: 'ar-bracket-adjustment',
        basis: 'taxable',
        tiers: { single: AR_ADJUSTMENT, married: AR_ADJUSTMENT, hoh: AR_ADJUSTMENT },
        ...AR_FORMULA,
      },
    ],
    credit: { single: 29, married: 58, hoh: 58, ...AR_ES, note: 'Dependents ($29 each) are not counted.' },
  },
  payrollDeductions: [],
  lines: [
    {
      label: 'Arkansas state income tax',
      rateText: '0% / 2% / 3% / 3.4% / 3.7% (2026)',
      computed: true,
      detail:
        'Net taxable income up to $5,599 is untaxed; 2% applies to $5,600–$11,199, 3% to $11,200–$15,999, 3.4% to $16,000–$26,399 and 3.7% above. The formula uses one schedule for every filing status.',
      ...AR_FORMULA,
    },
    {
      label: 'High-income bracket adjustment',
      rateText: 'Up to $287.26 added between $94,700 and $97,600',
      computed: true,
      detail:
        'Between $94,701 and $97,600 of net taxable income the amount subtracted from 3.7% of income falls by $10 for each $100, so tax rises by up to $287.26. From $97,601 the tax is 3.7% of income minus $79.90. The formula looks incomes below $100,001 up at the middle of a $100 range; the calculator uses exact income.',
      ...AR_FORMULA,
    },
    {
      label: 'Standard deduction and personal credit',
      rateText: '$2,470 deduction per taxpayer; $29 credit single, $58 joint or head of household',
      computed: true,
      detail: 'A married couple filing jointly deducts $4,940. The credit comes off the tax itself. Each dependent adds another $29, not counted here.',
      ...AR_ES,
    },
  ],
  notes: [
    {
      title: 'The mid-year cut from 3.9% to 3.7%',
      body:
        'A special session in May 2026 cut the top rate from 3.9% to 3.7% and made it retroactive to January 1, 2026. Pay withheld at 3.9% early in the year was over-withheld, and the excess comes back when the 2026 return is filed. A single filer on $60,000 has $57,530 after the deduction and owes $609.60 on the lower brackets plus 3.7% of $31,131, less the $29 credit, about $1,732. At the old 3.9% rate it was about $1,795.',
      ...AR_CUT,
    },
    {
      title: 'The recapture zone',
      body:
        'Arkansas phases out the benefit of its 0%–3.4% brackets over a narrow band: between about $94,800 and $97,600 of net taxable income each extra $100 costs $13.70 of tax instead of $3.70. From $97,601 the tax is simply 3.7% of income minus $79.90, before the personal credit.',
      ...AR_FORMULA,
    },
    {
      title: 'Same schedule for couples',
      body:
        'Arkansas does not widen its brackets for a joint return. A couple gets two $2,470 deductions and a $58 credit, but reaches the 3.7% rate at the same $26,399 as a single filer. Couples with two incomes can file separately on the same return, which this calculator does not model.',
      ...AR_ES,
    },
  ],
  neighbors: [
    { slug: 'missouri', name: 'Missouri', why: 'borders Arkansas; up to 4.7%' },
    { slug: 'tennessee', name: 'Tennessee', why: 'borders Arkansas; no tax on wages' },
    { slug: 'texas', name: 'Texas', why: 'borders Arkansas; no income tax' },
    { slug: 'oklahoma', name: 'Oklahoma', why: 'borders Arkansas; up to 4.5%' },
    { slug: 'louisiana', name: 'Louisiana', why: 'borders Arkansas; flat 3%' },
  ],
  _meta: {
    taxYear: 2026,
    retrievedAt: RETRIEVED,
    description:
      'Arkansas DFA withholding formula effective January 1, 2026 (revised after H.B. 1001 cut the top rate to 3.7%): $2,470 standard deduction, 0%–3.7% schedule, the $94,700–$97,600 bracket adjustment, with the $2,470 per-taxpayer deduction and personal credits from Form AR1000ES. Same schedule for every filing status.',
  },
};
