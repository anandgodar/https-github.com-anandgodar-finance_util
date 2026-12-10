import React from 'react';
import { ToolType } from '../types';
import { COVERAGE_RULES, POVERTY_GUIDELINES, computePremiumCredit, ptcPovertyLine, type CoverageYear } from '../lib/aca-ptc';
import { CTC_RULES, computeCtc } from '../lib/ctc-2026';
import { ESTIMATED_TAX_2026, computeEstimatedTax } from '../lib/estimated-tax-2026';
import { computeFederalTax } from '../lib/paycheck-engine';

/**
 * Server-rendered explanatory prose for tool pages whose interactive island
 * carries little static text. Rendered by app/[[...tool]]/page.tsx below the
 * app shell, so the words are in the HTML regardless of client hydration
 * (lazy-loaded client components render only a fallback at build time, which
 * is how these pages ended up at 100–250 body words — one of the likely
 * triggers of the 4 Nov 2026 AdSense "Low value content" rejection).
 *
 * Rules: describe only what the tool actually computes (its formula and
 * inputs), name its limits plainly, and state no external figure that is not
 * either user-supplied or stable law/mechanics. No invented statistics.
 *
 * The tax pages (ACA, quarterly estimated tax, child tax credit) compute every
 * worked example and table below from the same lib/ modules the calculator
 * islands use, so the prose cannot drift from the tool. Their figures are
 * sourced in those modules; the Sources section on each page lists them.
 * `ToolIntro` is the answer-first box rendered above the calculator.
 */

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const pct = (n: number, d = 2) => `${n.toFixed(d)}%`;
const CHECKED = 'December 10, 2026';

const linkCls = 'text-indigo-600 font-semibold hover:underline';
const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className={linkCls}>{children}</a>
);
const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className={linkCls} rel="noopener" target="_blank">{children}</a>
);

const Sources = ({ items }: { items: Array<{ label: string; url: string }> }) => (
  <Section title="Sources">
    <ul className="list-disc pl-6 space-y-1 text-sm">
      {items.map((s) => (
        <li key={s.url}><Ext href={s.url}>{s.label}</Ext></li>
      ))}
    </ul>
    <p className="text-sm text-slate-500">Figures checked against these sources on {CHECKED}. This is an estimate for planning, not tax advice.</p>
  </Section>
);

const Table = ({ head, rows }: { head: string[]; rows: Array<Array<React.ReactNode>> }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr>{head.map((h) => <th key={h} className="text-left font-bold text-slate-900 border-b border-slate-300 py-2 pr-4">{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-b border-slate-100">{r.map((c, j) => <td key={j} className="py-2 pr-4">{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm mt-6">
    <h2 className="text-2xl font-bold text-slate-900 mb-4">{title}</h2>
    <div className="space-y-4 text-slate-700 leading-relaxed">{children}</div>
  </section>
);

const PROSE: Partial<Record<ToolType, React.ReactNode>> = {
  [ToolType.DRIP_CALCULATOR]: (
    <>
      <Section title="How this DRIP calculator works">
        <p>
          The calculator grows your balance year by year from the inputs you control: starting principal,
          annual contribution, dividend yield, expected share-price appreciation, your dividend tax rate, and
          the time horizon. Each year it adds your contribution, computes the dividend on the new balance, and
          subtracts tax at the rate you set. With reinvestment on, the after-tax dividend goes back into the
          balance before that year&apos;s price appreciation is applied; with it off, the dividend simply leaves
          the projection — the chart tracks portfolio value only and does not keep the skipped dividends as a
          cash pile on the side. Running both paths side by side is the point: the gap between the two lines is
          the after-tax dividends themselves plus everything they go on to earn once reinvested — not a verdict
          on picking better stocks.
        </p>
        <p>
          Reinvested dividends buy more shares, and those shares produce their own dividends — that is the whole
          mechanism. The two paths start close together; the divergence shows up in the back
          half of a multi-decade horizon, which is why the chart matters more than the final number.
        </p>
      </Section>
      <Section title="What it deliberately does not model">
        <p>
          The projection assumes the yield and appreciation rates you enter hold constant for the whole horizon.
          Real dividends get cut, raised, and suspended; real prices do not move in straight lines. Treat the
          output as an illustration of the reinvestment mechanism at your chosen assumptions, not a forecast.
          The tool also models tax as a single flat rate you supply. In a taxable account, dividends are taxed in
          the year they are paid whether or not you reinvest them — reinvesting does not defer the tax — while in
          an IRA or 401(k) you can set the tax rate to zero. Each reinvested dividend also adds a new tax lot to
          your cost basis; most brokers track this for you, but it is worth knowing when you eventually sell.
        </p>
      </Section>
    </>
  ),
  [ToolType.OPTIONS_STRATEGY_VISUALIZER]: (
    <>
      <Section title="What the payoff chart shows">
        <p>
          The visualizer draws profit and loss <em>at expiration</em> for a strategy built from any number of
          call and put legs, long or short, each with its own strike, premium, and quantity. For every underlying
          price on the horizontal axis it computes each leg&apos;s intrinsic value at expiry — for a call,
          price minus strike when the option finishes in the money, otherwise zero; the mirror image for a put —
          then nets the premiums you paid or collected. The preset strategies (long call, bull call spread,
          bear put spread, iron condor, iron butterfly, straddle, and strangle) are just prefilled combinations of
          one to four legs; edit any strike or premium, or add legs of your own, and the chart recomputes. The
          chart is already in dollar terms: it counts each contract as 100 shares of the per-share premium you enter.
        </p>
        <p>
          The three numbers to read off the solid expiration line are maximum profit, maximum loss, and the
          breakeven price(s) where it crosses zero. A defined-risk spread shows both extremes as flat plateaus;
          an undefined-risk position (like a naked short call) keeps falling off the edge of the chart, which is
          the picture worth internalizing before placing one.
        </p>
      </Section>
      <Section title="Limits of an expiration-only view">
        <p>
          The headline numbers all come from the expiration line, which says nothing about how the position
          behaves <em>before</em> expiry. The dashed what-if line the volatility slider adds is a deliberately
          crude sketch — it just scales each leg&apos;s premium by the percentage you pick — so it is not a
          pricing model. Time decay and early assignment on short American-style legs are not
          modeled at all. Premiums are inputs you supply from your broker&apos;s chain, not live quotes, and the
          math ignores commissions and per-contract fees. Use the chart to understand a structure&apos;s shape
          and worst case — not to price a trade.
        </p>
      </Section>
    </>
  ),
  [ToolType.INVESTMENT_ACADEMY]: (
    <Section title="How to use this academy">
      <p>
        This page is an interactive explorer of four broad fund categories — index funds, ETFs, actively managed
        mutual funds, and REITs. Pick a category to read how it works, what it is typically used for, and widely
        known examples; the selection matrix puts the four side by side on cost, volatility, risk/return profile,
        and tax treatment; and the selector view narrows them down from a risk tolerance and a goal (safety, growth, or
        income) that you choose. If index funds versus ETFs is your actual question, the two wrappers often hold
        identical portfolios — the differences that matter are trading mechanics, minimums, and tax treatment,
        not returns.
      </p>
      <p>
        Read the figures on the cards for what they are: broad characterizations we wrote for each category — an
        expense-ratio range, a 1–10 volatility score, a tax-efficiency label — not measured data about any
        specific fund. Before buying anything, check that fund&apos;s own prospectus for its real expense ratio
        and holdings. The one mechanical point worth carrying out of this page: a fund&apos;s expense ratio is
        deducted from returns every single year, so a difference that looks trivial annually compounds into a
        meaningful slice of the final balance over multi-decade horizons.
      </p>
    </Section>
  ),
};

/* ---------------------------------------------------------------------------
 * ACA premium tax credit (/aca-health-insurance-subsidy-calculator/)
 * ------------------------------------------------------------------------- */
const ACA_SOURCES = [
  { label: 'IRS Rev. Proc. 2026-26, sec. 3.01: applicable percentage table for 2027', url: COVERAGE_RULES[2027].revProcUrl },
  { label: 'IRS Rev. Proc. 2025-25, sec. 3.01: applicable percentage table for 2026', url: COVERAGE_RULES[2026].revProcUrl },
  { label: 'IRS 2026 Instructions for Form 8962 (draft of Oct 20, 2026): What’s New', url: 'https://www.irs.gov/pub/irs-dft/i8962--dft.pdf' },
  { label: 'IRS: Repayment caps eliminated for excess advance payments of the premium tax credit', url: 'https://www.irs.gov/tax-professionals/eitc-central/repayment-caps-eliminated-for-excess-advance-payments-of-the-premium-tax-credit' },
  { label: POVERTY_GUIDELINES[2026].source, url: POVERTY_GUIDELINES[2026].sourceUrl },
  { label: POVERTY_GUIDELINES[2025].source, url: POVERTY_GUIDELINES[2025].sourceUrl },
  { label: 'HealthCare.gov: Federal poverty level (which year’s guidelines apply)', url: 'https://www.healthcare.gov/glossary/federal-poverty-level-FPL/' },
  { label: '42 U.S.C. 18071: cost-sharing reductions (100-250% FPL)', url: 'https://www.law.cornell.edu/uscode/text/42/18071' },
  { label: 'KFF: Status of state Medicaid expansion decisions (updated Dec 3, 2026)', url: 'https://www.kff.org/medicaid/status-of-state-medicaid-expansion-decisions/' },
];

const acaRange = (year: CoverageYear) => {
  const b = COVERAGE_RULES[year].bands;
  return `${pct(b[0][2])} to ${pct(b[b.length - 1][3])}`;
};

const acaIntro = (
  <>
    <p>
      <strong>For 2027 coverage</strong> (the plans you are enrolling in now), the premium tax credit is available when household
      income is between 100% and 400% of the 2026 federal poverty line: {usd(ptcPovertyLine(2027, 1))} to {usd(ptcPovertyLine(2027, 1) * 4)} for
      one person and {usd(ptcPovertyLine(2027, 4))} to {usd(ptcPovertyLine(2027, 4) * 4)} for a family of four (48 states and DC). You are
      expected to pay {acaRange(2027)} of income toward the benchmark Silver plan; the credit covers the rest (IRS {COVERAGE_RULES[2027].revProc}).
      Above 400% there is no credit at all, because the enhanced subsidies ended after 2025.
    </p>
    <p>
      <strong>For 2026 coverage</strong> (the year you reconcile on your 2026 tax return), the limits use the 2025 poverty line
      ({usd(ptcPovertyLine(2026, 1))} to {usd(ptcPovertyLine(2026, 1) * 4)} for one person) and the expected contribution is {acaRange(2026)} ({COVERAGE_RULES[2026].revProc}).
    </p>
  </>
);

const acaProse = (() => {
  const bench = 700; // example quote, stated as such on the page
  const ex = computePremiumCredit({ income: 60000, size: 1, year: 2027, benchmarkMonthly: bench });
  const cliff = ptcPovertyLine(2027, 1) * 4;
  const atCliff = computePremiumCredit({ income: cliff, size: 1, year: 2027, benchmarkMonthly: bench });
  const over = computePremiumCredit({ income: cliff + 100, size: 1, year: 2027, benchmarkMonthly: bench });
  const fam = computePremiumCredit({ income: 80000, size: 4, year: 2027, benchmarkMonthly: 1800 });
  const sizes = [1, 2, 3, 4, 5, 6];
  return (
    <>
      <Section title="Worked example: 2027 coverage, computed by this calculator">
        <p>
          A single person in one of the 48 contiguous states expects {usd(60000)} of household income (MAGI) in 2027. The 2026 poverty line
          for one person is {usd(ex.povertyLine)}, so income is {pct(ex.fplPct, 1)} of it. That falls in the 300-400% band, where
          {' '}{COVERAGE_RULES[2027].revProc} sets the applicable percentage at {pct(ex.applicablePct ?? 0)}. The expected contribution is
          {' '}{usd(60000)} x {pct(ex.applicablePct ?? 0)} = {usd(ex.expectedAnnual)} a year, or {usd(ex.expectedMonthly)} a month.
        </p>
        <p>
          Suppose HealthCare.gov quotes this person a benchmark (second-lowest-cost Silver) premium of {usd(bench)} a month; that figure is an
          example input, and yours depends on age and county. The credit is {usd(bench)} minus {usd(ex.expectedMonthly)} = <strong>{usd(ex.creditMonthly ?? 0)} a month</strong> ({usd(ex.creditAnnual ?? 0)} a year).
          The credit is the same whichever plan is bought; a cheaper Bronze plan costs less after it, a Gold plan more.
        </p>
        <p>
          The cliff, with the same {usd(bench)} quote: at exactly {usd(cliff)} (400% FPL) the credit is still {usd(atCliff.creditAnnual ?? 0)} a year.
          At {usd(cliff + 100)} it is {usd(over.creditAnnual ?? 0)}, so {usd(100)} more income costs {usd((atCliff.creditAnnual ?? 0) - (over.creditAnnual ?? 0))} of credit.
          Because the credit is reconciled on your tax return and, from 2026, excess advance payments must be repaid in full, a year-end
          traditional IRA or HSA contribution that keeps MAGI at or under the line can be worth more than its tax deduction.
        </p>
        <p>
          A family of four with {usd(80000)} of income is at {pct(fam.fplPct, 1)} FPL, pays {pct(fam.applicablePct ?? 0)} ({usd(fam.expectedMonthly)} a month), and with an
          example {usd(1800)} family benchmark would get {usd(fam.creditMonthly ?? 0)} a month.
        </p>
      </Section>
      <Section title="Where the credit starts and stops, by household size">
        <p>
          Computed from the HHS poverty guidelines and the IRS tables. &ldquo;Most you are expected to pay&rdquo; is the contribution at exactly
          400% FPL, the highest bill for the benchmark plan before the credit disappears.
        </p>
        <Table
          head={['Household', '2027: credit from', '2027: no credit above', '2027: most you are expected to pay', '2026: no credit above']}
          rows={sizes.map((n) => {
            const line27 = ptcPovertyLine(2027, n);
            const top = computePremiumCredit({ income: line27 * 4, size: n, year: 2027 });
            return [
              n === 1 ? '1 person' : `${n} people`,
              usd(line27),
              usd(line27 * 4),
              `${usd(top.expectedMonthly)}/mo`,
              usd(ptcPovertyLine(2026, n) * 4),
            ];
          })}
        />
        <p className="text-sm text-slate-500">
          Alaska and Hawaii have higher poverty guidelines (2027 coverage, one person: {usd(ptcPovertyLine(2027, 1, 'AK'))} in Alaska,
          {' '}{usd(ptcPovertyLine(2027, 1, 'HI'))} in Hawaii); the calculator uses them when you pick those states.
        </p>
      </Section>
      <Section title="What changed for 2026 and 2027, and what is still unsettled">
        <p>
          The 2026 Form 8962 instructions list the changes for tax years after 2025: no credit when household income is over 400% FPL; no cap
          on repaying excess advance credit, so the whole excess comes back on your return; and lawfully present immigrants with income
          under 100% FPL are no longer eligible, apart from a narrow exception. The IRS table for 2027 ({COVERAGE_RULES[2027].revProc}, July 2026)
          is the original-law schedule, rising from {acaRange(2027)} and stopping at 400% FPL.
          We found no enacted extension of the enhanced credit in these sources as of {CHECKED}; if Congress changes the law, HealthCare.gov
          and the IRS will publish the new rules.
        </p>
        <p>
          Medicaid is separate: in the 41 jurisdictions (40 states plus DC) that adopted the expansion, adults qualify up to 138% of the current
          year&apos;s poverty line, and Medicaid uses current-year guidelines while the marketplace credit uses the prior year&apos;s. Cost-sharing
          reductions (lower deductibles on Silver plans) run from 100% to 250% FPL.
        </p>
        <p>
          Related: <A href="/blog/aca-health-insurance-freelancers-2025/">ACA health insurance for freelancers</A> explains MAGI planning for
          self-employed income; the <A href="/quarterly-estimated-tax-calculator/">quarterly estimated tax calculator</A> shows the same
          self-employment income from the tax side; families can check the <A href="/child-tax-credit-calculator/">child tax credit calculator</A>;
          all tax tools are on the <A href="/tax-calculators/">tax calculators hub</A>.
        </p>
      </Section>
      <Sources items={ACA_SOURCES} />
    </>
  );
})();

/* ---------------------------------------------------------------------------
 * Quarterly estimated tax (/quarterly-estimated-tax-calculator/)
 * ------------------------------------------------------------------------- */
const R = ESTIMATED_TAX_2026;
const quarterlyIntro = (
  <>
    <p>
      <strong>For tax year 2026</strong>, pay the smaller of 90% of your 2026 tax or 100% of the tax on your 2025 return (110% if your 2025 AGI
      was over {usd(R.highIncomeAgi)}), in four installments due {R.dueDates.slice(0, 3).map((d) => d.due).join('; ')}; and {R.dueDates[3].due}.
      Withholding counts toward it, and you only have to make estimated payments if you expect to owe at least {usd(R.minimumOwed)} after
      withholding and refundable credits (IRS 2026 Form 1040-ES).
    </p>
    <p>
      <strong>Next due: January 15, 2027</strong> for September-December income. You can skip it if you file your 2026 return and pay the full
      balance by February 1, 2027.
    </p>
  </>
);

const quarterlyProse = (() => {
  const base = { selfEmploymentIncome: 120000, businessExpenses: 12000, w2Income: 0, withholding: 0, priorYearTax: 22000, priorYearAgi: 100000, filingStatus: 'single' as const };
  const ex = computeEstimatedTax(base);
  const hi = computeEstimatedTax({ ...base, priorYearAgi: 160000 });
  const side = computeEstimatedTax({ selfEmploymentIncome: 30000, businessExpenses: 0, w2Income: 90000, withholding: 9000, priorYearTax: 11000, priorYearAgi: 90000, filingStatus: 'single' });
  return (
    <>
      <Section title="Worked example: a full-time freelancer, computed by this calculator">
        <p>
          The calculator&apos;s default inputs: single, {usd(base.selfEmploymentIncome)} of 1099 income, {usd(base.businessExpenses)} of business
          expenses, no W-2 job, {usd(base.priorYearTax)} of total tax on the 2025 return and 2025 AGI of {usd(base.priorYearAgi)}.
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Net profit {usd(ex.netProfit)}; self-employment tax is 15.3% of 92.35% of it = <strong>{usd(ex.seTax)}</strong>.</li>
          <li>AGI = {usd(ex.netProfit)} minus half the SE tax ({usd(ex.seTaxDeduction)}) = {usd(ex.agi)}.</li>
          <li>Minus the {usd(ex.standardDeduction)} standard deduction and a {usd(ex.qbiDeduction)} qualified business income deduction (20%, capped at 20% of taxable income) = {usd(ex.taxableIncome)} taxable.</li>
          <li>2026 income tax on that: <strong>{usd(ex.incomeTax)}</strong>. Total 2026 tax: {usd(ex.totalTax)}.</li>
          <li>Safe harbors: 90% of 2026 tax = {usd(ex.currentYearTarget)}; 100% of 2025 tax = {usd(ex.priorYearTarget)}. The smaller is {usd(ex.requiredAnnual)}, so <strong>{usd(ex.quarterly)} per installment</strong>.</li>
        </ul>
        <p>
          The 110% rule changes the answer: with the same 2025 tax but 2025 AGI of {usd(160000)}, the prior-year target becomes {usd(hi.priorYearTarget)}, the 90% current-year
          figure ({usd(hi.currentYearTarget)}) is now the smaller one, and the installment is {usd(hi.quarterly)}. Paying the prior-year amount removes the penalty, not the tax:
          the remaining {usd(ex.totalTax - ex.requiredAnnual)} in the first case is still due by April 15, 2027.
        </p>
        <p>
          A side business on top of a job: {usd(90000)} of W-2 pay with {usd(9000)} withheld, plus {usd(30000)} of 1099 profit, 2025 tax of {usd(11000)}.
          2026 tax comes to {usd(side.totalTax)}; the required payment is {usd(side.requiredAnnual)}, withholding covers {usd(9000)}, leaving {usd(side.estimatedPaymentsNeeded)}
          {' '}or {usd(side.quarterly)} a quarter. Raising W-4 withholding by the same amount works too, and withholding counts as paid evenly through the year even if it is increased late.
        </p>
      </Section>
      <Section title="If you are behind on 2026 payments">
        <p>
          The penalty is interest, not a flat fine: Form 2210 charges the IRS underpayment rate on each installment&apos;s shortfall for the days it
          stays unpaid. The rate is {pct(R.underpaymentRates[0].rate * 100, 0)} a year for {R.underpaymentRates[0].period} and {pct(R.underpaymentRates[1].rate * 100, 0)} {R.underpaymentRates[1].period}.
          Paying a missed amount now stops the clock on it; it does not erase the days already late. If your income arrived unevenly (a big
          fourth quarter), the annualized income method on Form 2210 Schedule AI can lower or remove the penalty for the early quarters.
        </p>
      </Section>
      <Section title="What this estimate leaves out">
        <p>
          It covers federal tax only: income tax at the 2026 brackets after the standard deduction, self-employment tax (including the {usd(184500)} social
          security wage base and the 0.9% Additional Medicare Tax), and the QBI deduction below the 2026 threshold ({usd(R.qbiThreshold.single)} single, {usd(R.qbiThreshold.married)} joint;
          above it the deduction is left out, so the estimate runs high). It does not model credits such as the child tax credit, itemized deductions, the
          self-employed health insurance deduction, retirement contributions, or capital gains and qualified dividends taxed at lower rates.
          The state figure is a rough guide; states set their own estimated-tax rules and dates.
        </p>
        <p>
          Related: <A href="/academy/safe-harbor-estimated-taxes/">safe harbor rules explained</A>,
          {' '}<A href="/blog/quarterly-estimated-taxes-complete-guide/">quarterly estimated taxes guide</A>,
          {' '}<A href="/child-tax-credit-calculator/">child tax credit calculator</A> (subtract the credit from your tax),
          {' '}<A href="/aca-health-insurance-subsidy-calculator/">ACA subsidy calculator</A> (your self-employment profit drives your marketplace credit), and the
          {' '}<A href="/tax-calculators/">tax calculators hub</A>.
        </p>
      </Section>
      <Sources items={R.sources} />
    </>
  );
})();

/* ---------------------------------------------------------------------------
 * Child tax credit (/child-tax-credit-calculator/)
 * ------------------------------------------------------------------------- */
const C = CTC_RULES;
const ctcIntro = (
  <p>
    <strong>For tax year 2026</strong> (returns filed in early 2027) the child tax credit is <strong>{usd(C.perChild)} per qualifying child under 17</strong>,
    of which up to {usd(C.refundablePerChild)} per child can be paid as a refund, plus {usd(C.otherDependent)} for each other dependent. It shrinks by
    {' '}{usd(C.phaseOutPerThousand)} for every {usd(1000)} (or part of {usd(1000)}) of modified AGI over {usd(C.phaseOutThreshold.single)}, or {usd(C.phaseOutThreshold.married)} if
    married filing jointly (IRS Rev. Proc. 2025-32; 2026 Schedule 8812). The 2025 amounts are the same.
  </p>
);

const ctcProse = (() => {
  const low = computeCtc({ children: 2, otherDependents: 0, filingStatus: 'married', magi: 30000 });
  const lowTax = computeFederalTax(30000, 'married');
  const mid = computeCtc({ children: 2, otherDependents: 0, filingStatus: 'married', magi: 90000 });
  const midTax = computeFederalTax(90000, 'married');
  const phase = computeCtc({ children: 1, otherDependents: 0, filingStatus: 'hoh', magi: 215500 });
  const zeroAt = (n: number) => Math.ceil((n * C.perChild) / C.phaseOutPerThousand) * 1000;
  const fullRefundEarned = (n: number) => C.earnedIncomeFloor + (n * C.refundablePerChild) / C.refundableRate;
  return (
    <>
      <Section title="Worked examples, computed by this calculator">
        <p>
          <strong>Married, two children, {usd(30000)} of wages.</strong> The credit is {usd(low.credit)}. Taxable income is {usd(lowTax.taxableIncome)} after the
          {' '}{usd(lowTax.standardDeduction)} standard deduction, so there is no income tax for the credit to reduce. The refundable part is the smallest of the
          credit ({usd(low.credit)}), {usd(C.refundablePerChild)} x 2 = {usd(2 * C.refundablePerChild)}, and 15% of wages over {usd(C.earnedIncomeFloor)} ({usd((30000 - C.earnedIncomeFloor) * C.refundableRate)}):
          {' '}<strong>{usd(low.maxRefundable)} is refunded</strong> and the other {usd(low.credit - low.maxRefundable)} goes unused.
        </p>
        <p>
          <strong>Married, two children, {usd(90000)} of wages.</strong> Income tax before credits is {usd(midTax.tax)} (2026 brackets, {usd(midTax.standardDeduction)} standard deduction).
          The {usd(mid.credit)} credit {midTax.tax >= mid.credit ? `fits inside that tax, so it all reduces the bill and nothing is refunded` : `wipes out the tax and up to ${usd(Math.min(mid.maxRefundable, mid.credit - midTax.tax))} more is refunded`}.
        </p>
        <p>
          <strong>Head of household, one child, {usd(215500)} MAGI.</strong> That is {usd(15500)} over the {usd(C.phaseOutThreshold.hoh)} threshold; Schedule 8812 rounds it up to {usd(phase.roundedExcess)},
          and 5% of that is a reduction of {usd(phase.reduction)}, leaving a <strong>{usd(phase.credit)}</strong> credit.
        </p>
      </Section>
      <Section title="Income limits by number of children">
        <p>
          Computed from the 2026 rules: the MAGI at which the child tax credit reaches zero, and the earned income needed before the full
          {' '}{usd(C.refundablePerChild)}-per-child refundable amount is available (15% of earnings above {usd(C.earnedIncomeFloor)}).
        </p>
        <Table
          head={['Children under 17', 'Credit', 'Gone at MAGI (single / HoH)', 'Gone at MAGI (joint)', 'Earned income for full refundable part']}
          rows={[1, 2, 3, 4].map((n) => [
            String(n),
            usd(n * C.perChild),
            usd(C.phaseOutThreshold.single + zeroAt(n)),
            usd(C.phaseOutThreshold.married + zeroAt(n)),
            usd(Math.ceil(fullRefundEarned(n))),
          ])}
        />
        <p className="text-sm text-slate-500">
          Families with three or more children who earn less than that may still get more refunded through Part II-B of Schedule 8812 (based on
          social security and Medicare taxes paid); this calculator uses the earned-income formula only.
        </p>
      </Section>
      <Section title="Who qualifies, and what the calculator assumes">
        <p>
          A qualifying child is under 17 at the end of the year, is your child, stepchild, foster child, sibling or a descendant of one, lived
          with you more than half the year, did not provide over half of their own support, and is claimed as your dependent. From tax year 2025
          the child needs a Social Security number valid for work, and so does at least one parent on the return (the other may have an ITIN);
          a child without one can still count for the {usd(C.otherDependent)} credit for other dependents (2025 Schedule 8812 instructions).
        </p>
        <p>
          The calculator does not compute your income tax, so it shows the most that could be refunded rather than your actual refund: any income tax
          you owe uses the credit first. It treats all of MAGI as earned income unless you enter earned income separately, and its EITC check only compares
          income with the 2026 limits in Rev. Proc. 2025-32.
        </p>
        <p>
          Related: <A href="/blog/child-tax-credit-2025-guide/">child tax credit guide</A>, the <A href="/quarterly-estimated-tax-calculator/">quarterly estimated tax calculator</A>
          {' '}(subtract the credit from your estimated tax), the <A href="/aca-health-insurance-subsidy-calculator/">ACA subsidy calculator</A> (children change household size and the
          poverty line), and the <A href="/tax-calculators/">tax calculators hub</A>.
        </p>
      </Section>
      <Sources items={C.sources.concat([{ label: 'IRS 2026 Form 1040-ES (2026 standard deduction)', url: 'https://www.irs.gov/pub/irs-pdf/f1040es.pdf' }])} />
    </>
  );
})();

const INTRO: Partial<Record<ToolType, React.ReactNode>> = {
  [ToolType.ACA_SUBSIDY]: acaIntro,
  [ToolType.QUARTERLY_TAX]: quarterlyIntro,
  [ToolType.CHILD_TAX_CREDIT]: ctcIntro,
};

Object.assign(PROSE, {
  [ToolType.ACA_SUBSIDY]: acaProse,
  [ToolType.QUARTERLY_TAX]: quarterlyProse,
  [ToolType.CHILD_TAX_CREDIT]: ctcProse,
});

/** Answer-first box shown above the calculator on the tax pages. */
export function ToolIntro({ slug }: { slug: string }) {
  const intro = INTRO[slug as ToolType];
  if (!intro) return null;
  return (
    <section className="bg-indigo-50 border border-indigo-200 rounded-3xl p-6 mb-6 space-y-3 text-slate-800 leading-relaxed">
      <h2 className="text-lg font-black text-slate-900">The short answer</h2>
      {intro}
      <p className="text-sm text-slate-500">Rules checked against the official sources listed below the calculator on {CHECKED}.</p>
    </section>
  );
}

export default function ToolProse({ slug }: { slug: string }) {
  const prose = PROSE[slug as ToolType];
  if (!prose) return null;
  return <div className="max-w-4xl mx-auto px-4 pb-12">{prose}</div>;
}
