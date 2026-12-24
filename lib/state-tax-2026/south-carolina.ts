import type { StateTaxSpec } from './types';

const RETRIEVED = '2026-12-24';

const SC_IL = {
  source: 'South Carolina Department of Revenue, Information Letter #26-20 (H.4216): 1.99% under $30,000 and 5.21% minus $966 above, from tax year 2026; South Carolina Income Adjusted Deduction amounts and phase-out',
  sourceUrl: 'https://dor.sc.gov/sites/dor/files/policies/IL26-20.pdf',
  retrievedAt: RETRIEVED,
};

const SC_NEWS = {
  source: 'South Carolina Department of Revenue, Information about H.4216: changes apply from the 2026 tax year, with returns due April 15, 2027; the state return starts from federal adjusted gross income',
  sourceUrl: 'https://dor.sc.gov/news/information-about-h-4216',
  retrievedAt: RETRIEVED,
};

const SC_FORMULA = {
  source: 'South Carolina Department of Revenue, 2026 SC Withholding Tax Formula (WH-1603F): 0% under $3,640, 3% to $18,230, 6% above',
  sourceUrl: 'https://dor.sc.gov/sites/dor/files/forms/WH1603F_2026.pdf',
  retrievedAt: '2026-10-24',
};

// H.4216 (2026): one schedule for every filing status. 30,000 x 1.99% = $597; the printed "5.21% minus $966" gives the same $597 at $30,000.
const SC_BRACKETS = [
  { upTo: 30000, rate: 0.0199 },
  { upTo: null, rate: 0.0521 },
];

export const SOUTH_CAROLINA: StateTaxSpec = {
  code: 'SC',
  slug: 'south-carolina',
  name: 'South Carolina',
  taxYear: 2026,
  rateLead: '1.99% to $30,000, then 5.21%',
  summary:
    'South Carolina rewrote its income tax for 2026: 1.99% on the first $30,000 of taxable income and 5.21% above that, after a new state deduction of $15,000 for a single filer ($30,000 joint) that shrinks once income passes $40,000 ($80,000 joint) and is gone at $95,000 ($190,000 joint).',
  wageTax: { kind: 'brackets', single: SC_BRACKETS, married: SC_BRACKETS, hoh: SC_BRACKETS, ...SC_IL },
  deduction: {
    kind: 'standard',
    single: 15000,
    married: 30000,
    hoh: 22500,
    // SCIAD: base amount x (AGI - start) / range is taken away. The Department rounds the reduction down to the next $10; the calculator uses the exact fraction (at most 52 cents of tax apart).
    phaseout: {
      single: [{ amount: 15000, start: 40000, rate: 15000 / 55000 }],
      married: [{ amount: 30000, start: 80000, rate: 30000 / 110000 }],
      hoh: [{ amount: 22500, start: 60000, rate: 22500 / 82500 }],
    },
    ...SC_IL,
  },
  payrollDeductions: [],
  lines: [
    {
      label: 'South Carolina state income tax',
      rateText: '1.99% to $30,000, 5.21% above (2026)',
      computed: true,
      detail:
        'H.4216 replaced the old 0%, 3% and 6% brackets from tax year 2026. The shortcut above $30,000 of taxable income is 5.21% minus $966. The same schedule applies to every filing status.',
      ...SC_IL,
    },
    {
      label: 'South Carolina Income Adjusted Deduction (SCIAD)',
      rateText: 'Up to $15,000 single / $30,000 joint / $22,500 head of household',
      computed: true,
      detail:
        'This replaces the federal standard deduction on the state return. The full amount applies up to $40,000 of adjusted gross income single, $80,000 joint or $60,000 head of household. It then falls in a straight line to zero at $95,000, $190,000 and $142,500. At $60,000 a single filer keeps about $9,550.',
      ...SC_IL,
    },
  ],
  notes: [
    {
      title: 'What a $60,000 salary owes now',
      body:
        'A single filer on $60,000 has a deduction of about $9,550 and taxable income of about $50,450. The tax is 5.21% of that minus $966, about $1,663. Under the rules first set for 2026 (6% top rate, federal standard deduction) it would have been about $1,978.',
      ...SC_IL,
    },
    {
      title: 'Expect a gap between withholding and the return',
      body:
        'The 2026 withholding formula was set before the law passed: 0%, 3% and 6%, after a deduction of 10% of wages (up to $7,500) and $5,000 per allowance. The new rates apply to the return you file by April 15, 2027, so the tax on this page can differ from what your employer took out during 2026. The difference comes back, or is due, at filing.',
      ...SC_FORMULA,
    },
    {
      title: 'The deduction phase-out adds to your marginal rate',
      body:
        'Between $40,000 and $95,000 of income, each extra $100 a single filer earns also removes about $27 of deduction. In the 5.21% bracket that makes the real cost of the next $100 about $6.63 instead of $5.21.',
      ...SC_IL,
    },
    {
      title: 'The return starts from a different number',
      body:
        'South Carolina used to start from federal taxable income. From 2026 it starts from federal adjusted gross income, so the federal standard, itemized, tips, overtime and senior deductions no longer flow through to the state return.',
      ...SC_NEWS,
    },
  ],
  neighbors: [
    { slug: 'north-carolina', name: 'North Carolina', why: 'borders South Carolina; flat 3.99%' },
    { slug: 'georgia', name: 'Georgia', why: 'borders South Carolina; flat 4.99%' },
    { slug: 'tennessee', name: 'Tennessee', why: 'no tax on wages' },
    { slug: 'florida', name: 'Florida', why: 'no income tax' },
  ],
  _meta: {
    taxYear: 2026,
    retrievedAt: RETRIEVED,
    description:
      '2026 rates (1.99% and 5.21%) and the South Carolina Income Adjusted Deduction with its phase-out from SCDOR Information Letter #26-20 on H.4216. The 2026 withholding formula (WH-1603F) still uses the older rates and is described, not computed.',
  },
};
