import type { StateTaxSpec } from './types';

const RETRIEVED = '2026-12-24';

const VT_2026 = {
  source: 'USDA National Finance Center, Vermont State Income Tax Withholding bulletin (2026 tables): brackets, the standard deduction built into them and the $5,400 allowance',
  sourceUrl: 'https://help.nfc.usda.gov/bulletins/2026/1780320782.htm',
  retrievedAt: RETRIEVED,
  note: 'The withholding tables start tax at $3,925 single and $11,775 married (half and three quarters of the standard deduction); taking those out leaves the brackets shown here.',
};

const VT_HOH = {
  source: 'QuantCalc state tax notes, citing Schedule Z of the 2026 Vermont Form IN-114 instructions (preliminary rates)',
  sourceUrl: 'https://quantcalc.app/docs/state-tax/states/vt/',
  retrievedAt: RETRIEVED,
};

const VT_2025 = {
  source: 'Vermont Department of Taxes, 2025 Form IN-111 Instructions: standard deduction chart and the 3% minimum tax above $150,000 of adjusted gross income',
  sourceUrl: 'https://tax.vermont.gov/sites/tax/files/documents/IN-111-Instr-2025.pdf',
  retrievedAt: '2026-10-24',
};

const VT_CCC = {
  source: 'Vermont Department of Taxes, Child Care Contribution — 0.44% of wages; employers may withhold a maximum of 25% of the contribution (0.11%) from employees; collection began 1 July 2024',
  sourceUrl: 'https://tax.vermont.gov/business/child-care-contribution',
  retrievedAt: RETRIEVED,
};

export const VERMONT: StateTaxSpec = {
  code: 'VT',
  slug: 'vermont',
  name: 'Vermont',
  taxYear: 2026,
  rateLead: '3.35%–8.75% tax + 0.11% child care',
  summary:
    'Vermont taxes income at 3.35%, 6.6%, 7.6% and 8.75%, with the 6.6% rate starting at $50,750 of taxable income for a single filer, after a $7,850 standard deduction and $5,400 personal exemption; employers may also withhold up to 0.11% of wages toward the Child Care Contribution.',
  wageTax: {
    kind: 'brackets',
    single: [
      { upTo: 50750, rate: 0.0335 },
      { upTo: 122850, rate: 0.066 },
      { upTo: 256300, rate: 0.076 },
      { upTo: null, rate: 0.0875 },
    ],
    married: [
      { upTo: 84700, rate: 0.0335 },
      { upTo: 204750, rate: 0.066 },
      { upTo: 312050, rate: 0.076 },
      { upTo: null, rate: 0.0875 },
    ],
    hoh: [
      { upTo: 68000, rate: 0.0335 },
      { upTo: 175500, rate: 0.066 },
      { upTo: 284150, rate: 0.076 },
      { upTo: null, rate: 0.0875 },
    ],
    ...VT_2026,
  },
  deduction: { kind: 'standard', single: 13250, married: 26500, hoh: 16850, ...VT_2026 },
  adjustments: {
    minimumTax: {
      incomeOver: 150000,
      rate: 0.03,
      ...VT_2025,
      note: 'For adjusted gross income above $150,000, tax is the greater of 3% of AGI (less U.S. obligation interest) or the schedule amount.',
    },
  },
  payrollDeductions: [{ id: 'vt-ccc', label: 'Child Care Contribution (employee share)', rate: 0.0011, wageBase: null, ...VT_CCC }],
  lines: [
    {
      label: 'Vermont state income tax',
      rateText: '3.35% / 6.6% / 7.6% / 8.75%',
      computed: true,
      detail:
        'Single: 3.35% to $50,750, 6.6% to $122,850, 7.6% to $256,300, 8.75% above. Married filing jointly: $84,700 / $204,750 / $312,050. Head of household: $68,000 / $175,500 / $284,150. Above $150,000 of AGI the tax is at least 3% of AGI.',
      ...VT_2026,
    },
    {
      label: 'Standard deduction and personal exemption',
      rateText: '$7,850 + $5,400 single / $15,700 + $10,800 joint / $11,450 + $5,400 head of household',
      computed: true,
      detail: 'The 2026 standard deduction plus $5,400 per personal exemption (one single, two joint). The $11,450 for a head of household is the 2025 amount. Extra amounts for age or blindness and dependents are not counted.',
      ...VT_2026,
    },
    {
      label: 'Child Care Contribution (employee share)',
      rateText: 'Up to 0.11% of wages, no cap',
      computed: true,
      detail: 'Employers pay 0.44% of Vermont wages and may withhold up to a quarter of it, 0.11%, from employees. The calculator assumes the maximum: $66 a year on $60,000.',
      ...VT_CCC,
    },
  ],
  notes: [
    {
      title: 'The 6.6% bracket arrives early for single filers',
      body:
        'A single filer reaches Vermont\'s 6.6% rate at $50,750 of taxable income. On $60,000 of wages, taxable income is $46,750 and the tax is 3.35% of it, about $1,566; on $80,000 the 6.6% rate applies to $16,000 and the tax is about $2,756.',
      ...VT_2026,
    },
    {
      title: 'Child Care Contribution',
      body:
        'Since 1 July 2024 Vermont employers pay a 0.44% payroll tax to fund child care and may recover up to 25% of it, 0.11% of wages, from employees. There is no wage cap.',
      ...VT_CCC,
    },
    {
      title: 'A 3% floor for higher earners',
      body:
        'Once adjusted gross income passes $150,000, Vermont tax cannot be less than 3% of that income. For a wage earner with only the standard deduction the regular brackets already come to more than that, so the floor mostly matters to people with large deductions.',
      ...VT_2025,
    },
  ],
  neighbors: [
    { slug: 'new-hampshire', name: 'New Hampshire', why: 'borders Vermont; no tax on wages' },
    { slug: 'new-york', name: 'New York', why: 'borders Vermont; 3.9%–10.9%' },
    { slug: 'massachusetts', name: 'Massachusetts', why: 'borders Vermont; 5% plus surtax and PFML' },
    { slug: 'maine', name: 'Maine', why: 'New England; 5.8%–7.15%' },
  ],
  _meta: {
    taxYear: 2026,
    retrievedAt: RETRIEVED,
    priorYearFigures: ['the $11,450 head-of-household standard deduction is the 2025 amount'],
    unverifiedFigures: ['head-of-household bracket thresholds ($68,000 / $175,500 / $284,150) come from a secondary page that cites the 2026 Form IN-114 instructions'],
    description:
      'Vermont 2026 brackets, standard deduction and $5,400 exemption from the 2026 withholding tables (USDA National Finance Center bulletin), with the 3%-of-AGI minimum above $150,000; Child Care Contribution employee share up to 0.11%, no cap.',
  },
};
