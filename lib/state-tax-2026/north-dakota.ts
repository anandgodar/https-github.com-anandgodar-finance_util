import type { StateTaxSpec } from './types';

const RETRIEVED = '2026-12-24';

const ND_RATES = {
  source: 'North Dakota Office of State Tax Commissioner, 2026 Form ND-1ES: 2026 tax rate schedules (0% / 1.95% / 2.50%)',
  sourceUrl: 'https://www.tax.nd.gov/sites/www/files/documents/forms/individual/2025-iit/28709-form-nd-1es-2026.pdf',
  retrievedAt: RETRIEVED,
};

const ND_FORM = {
  source: 'North Dakota Office of State Tax Commissioner, Form ND-1 (2025) — line 1b "Federal taxable income from Form 1040 or 1040-SR, line 15"',
  sourceUrl: 'https://www.tax.nd.gov/sites/www/files/documents/forms/individual/2025-iit/28702-form-nd-1-2025.pdf',
  retrievedAt: RETRIEVED,
};

const ND_RECIP = {
  source: 'North Dakota Office of State Tax Commissioner, I Am a Nonresident — reciprocal agreement with Minnesota and Montana (Form NDW-R)',
  sourceUrl: 'https://www.tax.nd.gov/non-resident',
  retrievedAt: RETRIEVED,
};

export const NORTH_DAKOTA: StateTaxSpec = {
  code: 'ND',
  slug: 'north-dakota',
  name: 'North Dakota',
  taxYear: 2026,
  rateLead: '0%–2.5% state tax',
  summary:
    'North Dakota starts from federal taxable income and taxes nothing up to $49,575 for a single filer ($82,800 joint), then 1.95% and 2.5% above $250,400, so a single worker earning up to about $65,675 owes no North Dakota income tax.',
  wageTax: {
    kind: 'brackets',
    single: [
      { upTo: 49575, rate: 0 },
      { upTo: 250400, rate: 0.0195 },
      { upTo: null, rate: 0.025 },
    ],
    married: [
      { upTo: 82800, rate: 0 },
      { upTo: 304850, rate: 0.0195 },
      { upTo: null, rate: 0.025 },
    ],
    hoh: [
      { upTo: 66400, rate: 0 },
      { upTo: 277600, rate: 0.0195 },
      { upTo: null, rate: 0.025 },
    ],
    ...ND_RATES,
  },
  deduction: { kind: 'standard', single: 16100, married: 32200, hoh: 24150, ...ND_FORM },
  payrollDeductions: [],
  lines: [
    {
      label: 'North Dakota state income tax',
      rateText: '0% / 1.95% / 2.50%',
      computed: true,
      detail:
        'Single: 0% to $49,575, 1.95% to $250,400, 2.5% above. Married filing jointly: $82,800 / $304,850. Head of household: $66,400 / $277,600. North Dakota adjusts these brackets each year.',
      ...ND_RATES,
    },
    {
      label: 'Starting point: federal taxable income',
      rateText: 'Federal standard deduction applies',
      computed: true,
      detail: 'Form ND-1 begins with federal taxable income, so the 2026 federal standard deduction ($16,100 single, $32,200 joint, $24,150 head of household) is used.',
      ...ND_FORM,
    },
  ],
  notes: [
    {
      title: 'Reciprocity with Minnesota and Montana',
      body:
        'North Dakota has a reciprocal agreement with Minnesota and Montana: wages earned in North Dakota by a resident of either state are taxable only to the resident state, and the employee can file Form NDW-R so that North Dakota tax is not withheld.',
      ...ND_RECIP,
    },
    {
      title: 'A large zero bracket',
      body:
        'With the federal standard deduction applied first, a single filer pays no North Dakota tax until wages exceed about $65,675 ($16,100 + $49,575). On $80,000 the tax is 1.95% of $14,325, about $279.',
      ...ND_RATES,
    },
    {
      title: 'Married couples: nothing owed to about $115,000',
      body:
        'On a joint return the $32,200 federal standard deduction and the $82,800 zero bracket add up to $115,000 of wages before any North Dakota tax is due. Above that the rate is 1.95% until taxable income reaches $304,850.',
      ...ND_RATES,
    },
  ],
  neighbors: [
    { slug: 'minnesota', name: 'Minnesota', why: 'borders North Dakota; reciprocal state' },
    { slug: 'montana', name: 'Montana', why: 'borders North Dakota; reciprocal state' },
    { slug: 'south-dakota', name: 'South Dakota', why: 'borders North Dakota; no income tax' },
  ],
  _meta: {
    taxYear: 2026,
    retrievedAt: RETRIEVED,
    description:
      'North Dakota 2026 rate schedules (Form ND-1ES) applied to income after the 2026 federal standard deduction (ND-1 starts from federal taxable income). Reciprocity with Minnesota and Montana per the Tax Commissioner.',
  },
};
