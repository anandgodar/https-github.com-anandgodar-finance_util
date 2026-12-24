import React from 'react';
import Link from 'next/link';
import { FEDERAL_2026, FICA_2026 } from '../lib/state-tax-2026/federal';
import { RETIREMENT_LIMITS_2026, RETIREMENT_LIMITS_2027 } from '../lib/retirement-2026';
import { ToolType } from '../types';
import { toolPath } from '../lib/paths';

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const link = 'text-indigo-600 font-semibold hover:underline';
const card = 'bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-4';
const h2 = 'text-2xl font-black text-slate-900';
const th = 'py-2 pr-4 text-left font-bold text-slate-900 border-b border-slate-300';
const td = 'py-2 pr-4 border-b border-slate-100';

const range = (list: { upTo: number | null }[], i: number) => {
  const from = i === 0 ? 0 : (list[i - 1].upTo as number);
  const to = list[i].upTo;
  return to === null ? `Over ${usd(from)}` : `${usd(from)} to ${usd(to)}`;
};

const tools: Array<{ id: ToolType; name: string; how: string; not: string }> = [
  {
    id: ToolType.SALARY_CALC,
    name: 'Paycheck',
    how: 'Pay less pre-tax deductions, then the federal standard deduction and brackets, the state schedule for your filing status, Social Security, Medicare and any state payroll contributions.',
    not: 'City and county income tax, tax credits, itemized deductions and pay that changes during the year.'
  },
  {
    id: ToolType.FREELANCE_PROFIT,
    name: '1099 income',
    how: 'Schedule C profit, self-employment tax on 92.35% of it, half of that tax deducted, the standard deduction, the 20% business income deduction below its threshold, then the brackets.',
    not: 'S corporations, and the wage and service-business limits above the threshold. State tax is a rough guide.'
  },
  {
    id: ToolType.QUARTERLY_TAX,
    name: 'Quarterly estimated tax',
    how: 'The smaller of 90% of this year’s tax and 100% of last year’s (110% above $150,000 of prior-year income), less withholding, split into four equal payments, plus the total still to pay by January 15 after payments you have made.',
    not: 'The annualized income method for uneven years.'
  },
  {
    id: ToolType.ACA_SUBSIDY,
    name: 'ACA subsidy',
    how: 'Household income as a percentage of the prior year’s poverty line, the IRS applicable percentage for it, and the benchmark premium you enter.',
    not: 'It does not look up plans or premiums. HealthCare.gov or your state marketplace shows those.'
  },
  {
    id: ToolType.MORTGAGE_CALC,
    name: 'Mortgage and loan payments',
    how: 'The standard amortization formula: payment = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan, r the monthly rate and n the number of payments. Tax, insurance, HOA and PMI are added from your inputs.',
    not: 'It does not look up rates or tax bills, or predict changes to escrow.'
  },
  {
    id: ToolType.CREDIT_CARD_PAYOFF,
    name: 'Credit card payoff',
    how: 'Month by month: interest at the annual rate ÷ 12, minimums on every card, the rest of the budget to the target card, and freed minimums rolled to the next one.',
    not: 'New purchases, fees and promotional rates that end.'
  },
  {
    id: ToolType.INVESTMENT_CALC,
    name: 'Investment growth and dividends',
    how: 'Compound growth at the constant return you set, with contributions each period and an inflation adjustment to today’s dollars.',
    not: 'Real markets do not return the same amount every year, so treat the result as a midpoint, not a forecast.'
  },
  {
    id: ToolType.FIRE_PLANNER,
    name: 'Early retirement',
    how: 'Yearly spending divided by the withdrawal rate you choose, growth after inflation, and a simulation that draws a random return for each year.',
    not: 'Taxes in retirement and future changes to Social Security.'
  },
  {
    id: ToolType.RETIREMENT_OPTIMIZER,
    name: '401(k) and IRA',
    how: 'The same yearly amount in each account after tax, with the employer match, contribution limits, income phase-outs and the rule that catch-up money is Roth above $150,000 of pay applied, in today’s dollars.',
    not: 'Plan fees, vesting schedules and state tax.'
  },
  {
    id: ToolType.CHILD_TAX_CREDIT,
    name: 'Child tax credit',
    how: 'The credit per qualifying child and other dependent, cut by $50 for each $1,000 (or part) of income above the threshold, then split into the part that offsets tax and the refundable part based on earned income.',
    not: 'The separate refund rule for families with three or more children who pay a lot of payroll tax.'
  },
  {
    id: ToolType.CRYPTO_TAX_LOSS,
    name: 'Crypto tax loss',
    how: 'Short-term and long-term results are netted the way Schedule D does it, up to $3,000 of what is left offsets other income, and the rest carries forward.',
    not: 'Cost basis methods, fees and state tax.'
  },
  {
    id: ToolType.LOAN_COMPARE,
    name: 'Loan comparison',
    how: 'Both loans on the amortization formula. Refinance divides closing costs by the monthly saving. Borrowing limit works back from the debt-to-income ratio you set.',
    not: 'Fees when two offers are compared, and any approval decision.'
  },
  {
    id: ToolType.DTI_CALCULATOR,
    name: 'Debt-to-income ratio',
    how: 'Housing cost, and housing plus all other monthly debt payments, each divided by gross monthly income.',
    not: 'Credit score, savings and other things a lender weighs.'
  },
  {
    id: ToolType.NET_WORTH,
    name: 'Net worth and emergency fund',
    how: 'Assets minus debts, and savings divided by monthly spending. The numbers are yours, with no market data behind them.',
    not: 'Tax due if you sold an asset or emptied a retirement account.'
  },
  {
    id: ToolType.EXCEL_MODELER,
    name: 'DCF modeler',
    how: 'Projected free cash flow and a terminal value, discounted at a cost of capital built from the inputs you set.',
    not: 'Any company data. Small changes to growth or the discount rate move the result a lot.'
  },
  {
    id: ToolType.OPTIONS_STRATEGY_VISUALIZER,
    name: 'Options visualizer',
    how: 'Profit or loss of each leg at expiration, added together and multiplied by 100 shares a contract. The line for before expiration uses the Black-Scholes formula and the volatility you set.',
    not: 'Live prices, commissions, dividends and early assignment.'
  },
  {
    id: ToolType.CURRENCY_CONV,
    name: 'Currency converter',
    how: 'Your amount times a dated reference rate shown on the page.',
    not: 'Live quotes and the margin a bank or card adds.'
  }
];

const Methodology: React.FC = () => (
  <article className="max-w-4xl space-y-8 pb-10 text-slate-700 leading-relaxed">
    <header className="space-y-4 pt-4">
      <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">How we calculate</h1>
      <p className="text-lg text-slate-600">
        The formula, the source and the limits behind the calculators. The tax tables on this page are read from the same
        file the calculators use, so the two cannot differ.
      </p>
      <p className="text-sm text-slate-500">Figures last checked December 24, 2026.</p>
    </header>

    <section className={card}>
      <h2 className={h2}>Federal income tax, tax year 2026</h2>
      <p>
        The standard deduction is {usd(FEDERAL_2026.standardDeduction.single)} for a single filer,{' '}
        {usd(FEDERAL_2026.standardDeduction.married)} for a married couple filing jointly and{' '}
        {usd(FEDERAL_2026.standardDeduction.hoh)} for a head of household. What is left is taxed in slices:
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr><th className={th}>Rate</th><th className={th}>Single</th><th className={th}>Married filing jointly</th><th className={th}>Head of household</th></tr>
          </thead>
          <tbody>
            {FEDERAL_2026.brackets.single.map((b, i) => (
              <tr key={b.rate}>
                <td className={`${td} font-bold`}>{Math.round(b.rate * 100)}%</td>
                <td className={td}>{range(FEDERAL_2026.brackets.single, i)}</td>
                <td className={td}>{range(FEDERAL_2026.brackets.married, i)}</td>
                <td className={td}>{range(FEDERAL_2026.brackets.hoh, i)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        Source: <a className={link} href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf">IRS Rev. Proc. 2025-32</a>. These
        apply to the return filed in early 2027.
      </p>
    </section>

    <section className={card}>
      <h2 className={h2}>Payroll taxes, 2026</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Social Security: {(FICA_2026.socialSecurity.rate * 100).toFixed(1)}% of wages up to {usd(FICA_2026.socialSecurity.wageBase)}.</li>
        <li>Medicare: {(FICA_2026.medicare.rate * 100).toFixed(2)}% of all wages.</li>
        <li>
          Additional Medicare Tax: {(FICA_2026.medicare.additionalRate * 100).toFixed(1)}% above{' '}
          {usd(FICA_2026.medicare.additionalThreshold.single)}, or {usd(FICA_2026.medicare.additionalThreshold.married)} on a joint return.
        </li>
        <li>Self-employed people pay both halves, 15.3%, on 92.35% of net earnings.</li>
      </ul>
      <p className="text-sm">
        Sources: <a className={link} href={FICA_2026.socialSecurity.sourceUrl}>SSA 2026 fact sheet</a> and{' '}
        <a className={link} href={FICA_2026.medicare.sourceUrl}>IRS Topic 751</a>.
      </p>
    </section>

    <section className={card}>
      <h2 className={h2}>State income tax and payroll contributions</h2>
      <p>
        Every state and DC has its own 2026 schedule in the calculator: brackets, deductions, exemptions or credits, and
        employee contributions such as disability insurance or paid leave. Each{' '}
        <Link href="/salary-tax-estimator/" className={link}>state paycheck page</Link> shows the schedule it applies, links the
        state document and says where a figure is still a draft. Eight states tax no income at all, and Washington taxes
        only large long-term capital gains, so wages there are not taxed.
      </p>
      <p>
        Health premiums paid through a workplace cafeteria plan are left out of the wage base for payroll contributions in
        Alaska, California, Connecticut, Delaware, Oregon (paid leave), Rhode Island and Vermont. We could not confirm the
        rule for Hawaii, Maine, New York, Pennsylvania, Washington and Oregon&apos;s transit tax, so those are worked out on
        gross pay, which can overstate them by a few dollars.
      </p>
    </section>

    <section className={card}>
      <h2 className={h2}>Retirement contribution limits</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr><th className={th}>Limit</th><th className={th}>2026</th><th className={th}>2027</th></tr></thead>
          <tbody>
            {[
              ['401(k) contributions', RETIREMENT_LIMITS_2026.k401, RETIREMENT_LIMITS_2027.k401],
              ['401(k) catch-up, age 50 and over', RETIREMENT_LIMITS_2026.k401CatchUp, RETIREMENT_LIMITS_2027.k401CatchUp],
              ['401(k) catch-up, ages 60 to 63', RETIREMENT_LIMITS_2026.k401CatchUp60to63, RETIREMENT_LIMITS_2027.k401CatchUp60to63],
              ['IRA contributions', RETIREMENT_LIMITS_2026.ira, RETIREMENT_LIMITS_2027.ira],
              ['IRA catch-up, age 50 and over', RETIREMENT_LIMITS_2026.iraCatchUp, RETIREMENT_LIMITS_2027.iraCatchUp]
            ].map(([k, a, b]) => (
              <tr key={k as string}><td className={td}>{k}</td><td className={td}>{usd(a as number)}</td><td className={td}>{usd(b as number)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm">Sources: IRS Notice 2025-67 for 2026 and IRS Notice 2026-66 for 2027.</p>
    </section>

    <section className={card}>
      <h2 className={h2}>What each calculator does and leaves out</h2>
      <dl className="space-y-6">
        {tools.map((t) => (
          <div key={t.id}>
            <dt className="font-bold text-slate-900"><Link href={toolPath(t.id)} className="hover:underline">{t.name}</Link></dt>
            <dd className="mt-1">{t.how}</dd>
            <dd className="mt-1 text-sm text-slate-600"><strong>Left out:</strong> {t.not}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section className={card}>
      <h2 className={h2}>Testing and updates</h2>
      <p>
        In December 2026 the calculators were run through close to a thousand test cases against separately written
        calculations. Federal and state tax tables are replaced when the new tax year&apos;s documents are published.
        Exchange rates in the currency converter are dated on the page and are not live.
      </p>
      <p>
        Found a figure that does not match its source? <Link href="/contact-us/" className={link}>Send it to us</Link> with the
        page address and your inputs.
      </p>
    </section>
  </article>
);

export default Methodology;
