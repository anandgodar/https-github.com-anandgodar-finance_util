import React from 'react';
import { ToolType } from '../types';
import { COVERAGE_RULES, POVERTY_GUIDELINES, computePremiumCredit, ptcPovertyLine, type CoverageYear } from '../lib/aca-ptc';
import { CTC_RULES, computeCtc, ctcGoneAtMagi } from '../lib/ctc-2026';
import { ESTIMATED_TAX_2026, computeEstimatedTax } from '../lib/estimated-tax-2026';
import { computeFederalTax, computePaycheck } from '../lib/paycheck-engine';
import { getSourcedStateTax } from '../lib/state-tax-2026';
import { computeFreelance } from '../lib/freelance-2026';
import { RETIREMENT_LIMITS_2026, computeRetirement, k401LimitForAge } from '../lib/retirement-2026';
import { computeHarvest } from '../lib/crypto-loss';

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
 * The tax and retirement pages compute every
 * worked example and table below from the same lib/ modules the calculator
 * islands use, so the prose cannot drift from the tool. Their figures are
 * sourced in those modules; the Sources section on each page lists them.
 * `ToolIntro` is the answer-first box rendered above the calculator.
 */

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const pct = (n: number, d = 2) => `${n.toFixed(d)}%`;
const CHECKED = 'December 24, 2026';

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
          annual contribution, dividend yield, share-price growth, your dividend tax rate, and
          the time horizon. Each year it adds your contribution, computes the dividend on the new balance, and
          subtracts tax at the rate you set. With reinvestment, the after-tax dividend goes back into the
          balance before that year&apos;s price growth is applied. Without it, the dividend is counted as cash you
          took out; the cash earns nothing further. &ldquo;What reinvesting adds&rdquo; is the reinvested portfolio minus the
          other portfolio and that cash, so it shows only the growth on the reinvested dividends.
        </p>
        <p>
          As a formula, one year with reinvestment is (balance + contribution) x (1 + yield x (1 - tax rate)) x (1 + price growth).
          For $10,000 with no contributions, a 3% yield, 15% tax and 6% price growth, that is $10,000 x 1.0255 x 1.06 = $10,870
          after one year and $53,068 after 20. Without reinvestment the shares are worth $32,071 and you have collected $9,380 in cash,
          so reinvesting adds $11,617.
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
          The numbers to read off the solid expiration line are the most you can make, the most you can lose, and the
          breakeven price or prices where it crosses zero. They are solved exactly from the strikes, not read from the picture.
          The starting example, one $150 call bought for $5, can lose $500, breaks even at $155 and has no upper limit. The bull call
          spread preset (buy the $145 call at $7, sell the $155 call at $3) can lose $400, make $600, and breaks even at $149.
          A sold call with nothing against it shows an unlimited loss.
        </p>
      </Section>
      <Section title="The dashed line, and what is not modeled">
        <p>
          The dashed line estimates profit or loss before expiration with the Black-Scholes formula, from the days left, implied
          volatility and interest rate you set. It uses the same volatility for every strike, assumes no dividends, and treats
          options as if they could only be exercised at expiration. US stock options can be exercised early, so a sold leg may be assigned
          before then. Premiums are inputs you copy from your broker&apos;s chain, not live quotes, and commissions and
          per-contract fees are left out. Use the chart to understand a position&apos;s shape and worst case, not to price a trade.
        </p>
      </Section>
    </>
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
  { label: 'CMS: Medicaid community engagement requirement, interim final rule fact sheet', url: 'https://www.cms.gov/newsroom/fact-sheets/medicaid-community-engagement-requirement-certain-individuals-interim-final-rule-comment-period-cms' },
  { label: 'KFF: 9 things to watch for the 2027 ACA open enrollment period', url: 'https://www.kff.org/affordable-care-act/9-things-to-watch-for-the-2027-aca-open-enrollment-period/' },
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
          Two more changes start with 2027 coverage. Among noncitizens, only lawful permanent residents, Cuban and Haitian entrants and certain
          Compact of Free Association residents keep the credit; refugees and people granted asylum can still buy a plan but without it. And in
          expansion states most Medicaid adults aged 19 to 64 must show 80 hours a month of work, school or other qualifying activity from
          January 1, 2027, unless exempt; KFF reports that someone refused Medicaid only for not meeting that rule cannot get the marketplace
          credit instead. A few states, including California and New Mexico, add their own premium help on top of the federal credit. This
          calculator covers the federal credit only.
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
          stays unpaid. The rate is {R.underpaymentRatesText}.
          Enter what you have already paid for 2026 and the calculator shows what is still needed by {R.dueDates[3].due} to reach
          the smaller safe harbor. For the freelancer above with nothing paid yet, that is the full {usd(ex.estimatedPaymentsNeeded)}, not {usd(ex.quarterly)}.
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
          Related: <A href="/blog/quarterly-estimated-taxes-complete-guide/">quarterly estimated taxes guide</A>,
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
    For tax year 2027 the credit rises to $2,300, with up to $1,800 refundable (IRS Rev. Proc. 2026-35).
  </p>
);

const ctcProse = (() => {
  const low = computeCtc({ children: 2, otherDependents: 0, filingStatus: 'married', magi: 30000 });
  const lowTax = computeFederalTax(30000, 'married');
  const mid = computeCtc({ children: 2, otherDependents: 0, filingStatus: 'married', magi: 90000 });
  const midTax = computeFederalTax(90000, 'married');
  const phase = computeCtc({ children: 1, otherDependents: 0, filingStatus: 'hoh', magi: 215500 });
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
          Computed from the 2026 rules: the lowest whole-dollar MAGI at which the child tax credit reaches zero (any part of the last {usd(1000)} counts as a full {usd(1000)}), and the earned income needed before the full
          {' '}{usd(C.refundablePerChild)}-per-child refundable amount is available (15% of earnings above {usd(C.earnedIncomeFloor)}).
        </p>
        <Table
          head={['Children under 17', 'Credit', 'Gone at MAGI (single / HoH)', 'Gone at MAGI (joint)', 'Earned income for full refundable part']}
          rows={[1, 2, 3, 4].map((n) => [
            String(n),
            usd(n * C.perChild),
            usd(ctcGoneAtMagi(n, 'single')),
            usd(ctcGoneAtMagi(n, 'married')),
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
          with you more than half the year, did not provide over half of their own support, and is claimed as your dependent. The child must also be a U.S.
          citizen, national or resident alien, and must not file a joint return except only to claim a refund. From tax year 2025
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
      <Sources items={C.sources.concat([
        { label: 'IRS Rev. Proc. 2026-35 (2027 credit amounts)', url: 'https://www.irs.gov/pub/irs-drop/rp-26-35.pdf' },
        { label: 'IRS: Child Tax Credit (who qualifies)', url: 'https://www.irs.gov/credits-deductions/individuals/child-tax-credit' },
        { label: 'IRS 2026 Form 1040-ES (2026 standard deduction)', url: 'https://www.irs.gov/pub/irs-pdf/f1040es.pdf' },
      ])} />
    </>
  );
})();

/* ---------------------------------------------------------------------------
 * Salary calculator (/salary-tax-estimator/)
 * ------------------------------------------------------------------------- */
const salaryProse = (() => {
  const at = (code: string, grossWages: number, k401 = 0, premiums = 0, filingStatus: 'single' | 'married' | 'hoh' = 'single') =>
    computePaycheck({ grossWages, preTaxDeductions: k401 + premiums, cafeteriaDeductions: premiums, filingStatus, state: getSourcedStateTax(code) ?? null });
  const ex = at('IL', 75000, 4500, 2400);
  const bare = at('IL', 75000);
  const states = ['TX', 'FL', 'PA', 'IL', 'NC', 'NY', 'CA', 'OR'];
  return (
    <>
      <Section title="Worked example: $75,000 in Illinois">
        <p>
          Single, paid every two weeks, 6% ({usd(4500)}) into a pre-tax 401(k) and {usd(2400)} a year of health premiums through the employer&apos;s
          Section 125 plan. Computed with the calculator&apos;s own code for tax year 2026:
        </p>
        <Table
          head={['Step', 'Amount']}
          rows={[
            ['Gross pay', usd(75000)],
            ['Wages for income tax: gross less 401(k) and premiums', usd(ex.adjustedWages)],
            [`Federal taxable income, after the ${usd(ex.federal.standardDeduction)} standard deduction`, usd(ex.federal.taxableIncome)],
            ['Federal income tax', usd(ex.federal.tax)],
            [`Social Security and Medicare on ${usd(75000 - 2400)} (premiums are exempt, 401(k) money is not)`, usd(ex.fica.total)],
            ['Illinois income tax', usd(ex.state.tax)],
            [<strong key="n">Take-home pay for the year</strong>, <strong key="v">{usd(ex.net)}</strong>],
            ['Per biweekly paycheck', usd(ex.perPaycheck.biweekly)],
          ]}
        />
        <p>
          Without the 401(k) and premiums, take-home pay would be {usd(bare.net)}. So {usd(6900)} of deductions lowers take-home pay by {usd(bare.net - ex.net)}; the
          rest is tax you did not pay.
        </p>
      </Section>
      <Section title="The same salaries in eight states">
        <p>Single filer, no pre-tax deductions, 2026. State payroll contributions such as California SDI are included; city and county taxes are not.</p>
        <Table
          head={['State', '$50,000', '$75,000', '$100,000', '$150,000']}
          rows={states.map((c) => [getSourcedStateTax(c)?.name ?? c, ...[50000, 75000, 100000, 150000].map((s) => usd(at(c, s).net))])}
        />
      </Section>
      <Section title="What changes for paychecks in 2027">
        <p>
          The Social Security wage base rises from {usd(184500)} to $192,300, so someone earning at least that much pays up to {usd((192300 - 184500) * 0.062)} more. The federal
          standard deduction becomes $16,600 single, $33,200 joint and $24,925 head of household, and the brackets move up. The 401(k) limit becomes
          $25,500. This calculator still shows tax year 2026.
        </p>
      </Section>
      <Section title="Where your real paycheck can differ">
        <p>
          The result is the tax you owe for the year spread evenly over your paychecks. Your employer withholds from each paycheck using your Form W-4,
          so a bonus month, a second job or a mid-year raise can look different and is settled on your return. Two states treat deductions differently, and
          the calculator follows them: Pennsylvania taxes 401(k) contributions when you make them, and New Jersey taxes Section 125 premiums. State payroll
          contributions leave out Section 125 premiums only where we found a state rule that says so, California SDI among them. High earners
          stop paying Social Security tax once they pass the wage base, so late-year checks are larger than the average shown here.
        </p>
        <p>
          Related: <A href="/blog/bonus-tax-myth-withholding-vs-liability/">how bonuses are withheld</A>, <A href="/blog/max-out-401k-take-home-pay/">what maxing out a 401(k) costs in take-home pay</A>,
          {' '}<A href="/blog/local-income-tax-by-city-2026/">local income taxes by city</A>, and the <A href="/freelance-profit-hub/">1099 calculator</A> if you are paid as a contractor.
        </p>
      </Section>
      <Sources
        items={[
          { label: 'IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
          { label: 'IRS Rev. Proc. 2026-35 (2027 brackets and standard deduction)', url: 'https://www.irs.gov/pub/irs-drop/rp-26-35.pdf' },
          { label: 'SSA 2027 fact sheet (wage base for 2026 and 2027, tax rates)', url: 'https://www.ssa.gov/news/en/cola/factsheets/2027.html' },
          { label: 'IRS cafeteria plan FAQs (premiums not subject to FICA)', url: 'https://www.irs.gov/government-entities/federal-state-local-governments/faqs-for-government-entities-regarding-cafeteria-plans' },
          { label: 'Pennsylvania REV-415 (401(k) contributions are taxable)', url: 'https://www.pa.gov/content/dam/copapwp-pagov/en/revenue/documents/formsandpublications/formsforbusinesses/employerwithholding/documents/rev-415.pdf' },
          { label: 'New Jersey TB-39(R) (cafeteria plans are taxable)', url: 'https://www.nj.gov/treasury/taxation/pdf/pubs/tb/tb39r.pdf' },
          { label: 'IRS Notice 2026-66 (401(k) limit for 2027)', url: 'https://www.irs.gov/pub/irs-drop/n-26-66.pdf' },
        ]}
      />
      <p className="text-sm text-slate-500 mt-4">State rates and their sources are on each state&apos;s page.</p>
    </>
  );
})();

/* ---------------------------------------------------------------------------
 * 1099 calculator (/freelance-profit-hub/)
 * ------------------------------------------------------------------------- */
const freelanceProse = (() => {
  const at = (monthlyRevenue: number, code: string, monthlyExpenses = 1000, monthlyHealthInsurance = 600, monthlyRetirement = 1000) =>
    computeFreelance({ monthlyRevenue, monthlyHours: 160, monthlyExpenses, monthlyHealthInsurance, monthlyRetirement, filingStatus: 'single', state: getSourcedStateTax(code) });
  const ex = at(12000, 'CA');
  const f = ex.federal;
  return (
    <>
      <Section title="Worked example: the numbers the calculator opens with">
        <p>
          Single, California, {usd(12000)} a month of revenue, {usd(1000)} of business costs, {usd(600)} of health insurance and {usd(1000)} into a solo 401(k), for twelve months of 2026.
        </p>
        <Table
          head={['Step', 'Year']}
          rows={[
            ['Revenue less business costs = net profit', usd(f.netProfit)],
            ['Self-employment tax: 15.3% of 92.35% of profit', usd(ex.seTax)],
            [`AGI: profit less half that tax (${usd(f.seTaxDeduction)}) and ${usd(f.selfEmployedDeductions)} of health and retirement`, usd(f.agi)],
            [`Taxable income, after the ${usd(f.standardDeduction)} standard deduction and ${usd(f.qbiDeduction)} QBI deduction`, usd(f.taxableIncome)],
            ['Federal income tax', usd(ex.federalIncomeTax)],
            ['California income tax (rough guide)', usd(ex.stateTax)],
            [<strong key="n">Left after tax, costs, insurance and retirement</strong>, <strong key="v">{usd(ex.annualNet)}</strong>],
          ]}
        />
        <p>
          That is {usd(ex.monthlyNet)} a month, or ${ex.hourlyRate.toFixed(2)} for each of 160 hours. Total tax is {pct(ex.taxShareOfRevenue * 100, 1)} of revenue. A W-2 job in California
          paying {usd(ex.equivalentSalary)} would leave the same take-home pay, if that employer also covered the insurance and the retirement contribution.
        </p>
      </Section>
      <Section title="How the tax share changes with revenue">
        <p>Single filer with no business costs, insurance or retirement contributions, computed for 2026.</p>
        <Table
          head={['Monthly revenue', 'Tax in Texas', 'Share of revenue', 'Tax in California', 'Share of revenue']}
          rows={[4000, 8000, 12000, 16000].map((m) => {
            const tx = at(m, 'TX', 0, 0, 0);
            const ca = at(m, 'CA', 0, 0, 0);
            return [usd(m), `${usd(tx.totalTax)}/yr`, pct(tx.taxShareOfRevenue * 100, 1), `${usd(ca.totalTax)}/yr`, pct(ca.taxShareOfRevenue * 100, 1)];
          })}
        />
        <p>
          This is why one fixed &ldquo;set aside 30%&rdquo; rule is too high for some people and too low for others.
        </p>
      </Section>
      <Section title="What the calculator assumes">
        <p>
          Every month is the same and this is your only income. For a joint return it assumes your spouse earns nothing, so with a second income the tax will be
          higher than shown. Tax credits, itemized deductions and local taxes are left out. Retirement contributions are deducted up to the solo 401(k) limit for someone
          under 50 ({usd(24500)} plus 20% of profit after half the self-employment tax, {usd(72000)} at most). If taxable income is above {usd(R.qbiThreshold.single)} ({usd(R.qbiThreshold.married)} joint),
          the QBI deduction is left out and the estimate runs high. The state line applies our wage-tax tables to your AGI; some states add back items such as health or retirement deductions.
        </p>
        <p>
          Next step: put the same profit into the <A href="/quarterly-estimated-tax-calculator/">quarterly estimated tax calculator</A> to see what to pay and when. For background see the
          {' '}<A href="/blog/self-employment-tax-guide-2025/">self-employment tax guide</A>, <A href="/blog/tax-deductions-freelancers-2025/">deductions for freelancers</A> and
          {' '}<A href="/blog/1099-vs-w2-comparison-2025/">1099 vs W-2</A>.
        </p>
      </Section>
      <Sources
        items={[
          { label: 'IRS 2026 Form 1040-ES (self-employment tax worksheet, wage base, standard deduction)', url: 'https://www.irs.gov/pub/irs-pdf/f1040es.pdf' },
          { label: 'IRS Rev. Proc. 2025-32 (2026 brackets, QBI threshold)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
          { label: '26 U.S.C. 199A (qualified business income deduction)', url: 'https://www.law.cornell.edu/uscode/text/26/199A' },
          { label: 'IRS Notice 2025-67 (2026 retirement plan limits)', url: 'https://www.irs.gov/pub/irs-drop/n-25-67.pdf' },
        ]}
      />
    </>
  );
})();

/* ---------------------------------------------------------------------------
 * 401(k) and IRA calculator (/retirement-account-optimizer/)
 * ------------------------------------------------------------------------- */
const retirementProse = (() => {
  const base = {
    age: 35, retirementAge: 65, income: 100000, currentSavings: 50000, monthlyContribution: 1500, matchPct: 3,
    taxBracket: 22, realReturn: 5, annualExpenses: 80000, filing: 'single' as const,
  };
  const ex = computeRetirement(base);
  const low = computeRetirement({ ...base, realReturn: 3 });
  // Same $6,000 a year of take-home pay in both: pre-tax needs a bigger contribution.
  const roth = computeRetirement({ ...base, currentSavings: 0, matchPct: 0, monthlyContribution: 500 });
  const trad = computeRetirement({ ...base, currentSavings: 0, matchPct: 0, monthlyContribution: 500 / 0.78 });
  return (
    <>
      <Section title="Worked example: the numbers the calculator opens with">
        <p>
          Age 35, retiring at 65, {usd(base.income)} of pay, {usd(base.currentSavings)} already saved, {usd(base.monthlyContribution)} a month going in, a 3% match, the 22% bracket and
          a 5% return after inflation. All figures are in today&apos;s dollars.
        </p>
        <Table
          head={['', '401(k) with match', 'Traditional IRA', 'Roth IRA']}
          rows={[
            ['Your contribution per year', ...[ex.k401, ex.traditionalIra, ex.rothIra].map((a) => usd(a.contribution))],
            ['Employer match per year', ...[ex.k401, ex.traditionalIra, ex.rothIra].map((a) => usd(a.match))],
            ['Federal tax saved per year', ...[ex.k401, ex.traditionalIra, ex.rothIra].map((a) => usd(a.taxSavings))],
            ['Cost to take-home pay per year', ...[ex.k401, ex.traditionalIra, ex.rothIra].map((a) => usd(a.netCost))],
            ['After-tax value at 65, existing savings included', ...[ex.k401, ex.traditionalIra, ex.rothIra].map((a) => usd(a.afterTaxValue))],
          ]}
        />
        <p>
          The IRA columns stop at {usd(ex.iraLimit)} a year because that is the limit. The traditional IRA saves no tax here: a match means a plan at work covers this
          person, and at {usd(base.income)} of income the deduction is gone for a single filer. At a 3% return instead of 5% the 401(k) figure drops to {usd(low.k401.afterTaxValue)}, which is
          a reason to test more than one return.
        </p>
      </Section>
      <Section title="Roth or pre-tax: same cost, same tax rate, same result">
        <p>
          Give up $6,000 of take-home pay a year for 30 years at the same 5%. In a Roth account that is a $6,000 contribution worth {usd(roth.rothIra.afterTaxValue)} at 65. Pre-tax in a 401(k), the
          22% tax saving lets you put in {usd(trad.k401.contribution)}, worth {usd(trad.k401.afterTaxValue)} after 22% tax at the end. The two match because the rate did not change. Pre-tax comes
          out ahead if your rate is lower in retirement, Roth if it is higher.
        </p>
      </Section>
      <Section title="How the projection works, and its limits">
        <p>
          Your monthly amount is cut to the 2026 limit for your age: {usd(k401LimitForAge(35))} in a 401(k), {usd(k401LimitForAge(50))} from 50 and {usd(k401LimitForAge(60))} at ages 60 to 63. The match is added on
          top, within the {usd(72000)} cap on employee and employer money together. Contributions stay level in real terms and grow monthly at the yearly return you enter. Pre-tax balances are taxed at
          your bracket on the way out. From age 50 with income over {usd(RETIREMENT_LIMITS_2026.rothCatchUpWages)}, the 401(k) catch-up is counted as Roth: no tax saved now, none on withdrawal. Existing savings are treated as pre-tax money in all three columns, so they do not tilt the comparison.
        </p>
        <p>
          Not included: state tax, plan fees, the higher limits you reach later, a different tax rate in retirement, and Social Security in the savings target. The 25-times-expenses target comes from
          the 4% guideline for a 30-year retirement; see <A href="/blog/4-percent-rule-dead-safe-withdrawal-rates/">how safe the 4% rule is</A>.
        </p>
        <p>
          Related: <A href="/blog/401k-vs-ira-comparison-2025/">401(k) vs IRA</A>, <A href="/blog/roth-vs-traditional-401k-tax-bracket-bet/">Roth vs traditional 401(k)</A>,
          {' '}<A href="/blog/roth-ira-vs-traditional-ira-2025/">Roth vs traditional IRA</A> and the <A href="/early-retirement-fire-planner/">FIRE calculator</A>.
        </p>
      </Section>
      <Sources
        items={[
          { label: 'IRS Notice 2025-67 (2026 limits and IRA income ranges)', url: 'https://www.irs.gov/pub/irs-drop/n-25-67.pdf' },
          { label: 'IRS Notice 2026-66 (2027 limits)', url: 'https://www.irs.gov/pub/irs-drop/n-26-66.pdf' },
          { label: 'SSA: benefit formula bend points', url: 'https://www.ssa.gov/oact/cola/bendpoints.html' },
          { label: 'IRS: required minimum distribution FAQs', url: 'https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs' },
          { label: 'IRS: excess 401(k) deferrals', url: 'https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-what-happens-when-an-employee-has-elective-deferrals-in-excess-of-the-limits' },
          { label: '26 U.S.C. 401(a)(9) (required distributions at 73 and 75)', url: 'https://www.law.cornell.edu/uscode/text/26/401' },
        ]}
      />
    </>
  );
})();

/* ---------------------------------------------------------------------------
 * Crypto loss calculator (/crypto-tax-loss-harvester/)
 * ------------------------------------------------------------------------- */
const cryptoProse = (() => {
  const run = (st: number, lt: number, gst: number, glt: number) =>
    computeHarvest({ shortTermLoss: st, longTermLoss: lt, shortTermGains: gst, longTermGains: glt, ordinaryRate: 0.22, longTermRate: 0.15, stateRate: 0 });
  const cases: Array<[string, ReturnType<typeof run>]> = [
    ['No gains this year', run(0, 10000, 0, 0)],
    ['$10,000 of long-term gains', run(0, 10000, 0, 10000)],
    ['$10,000 of short-term gains', run(0, 10000, 10000, 0)],
    ['$4,000 of long-term gains', run(0, 10000, 0, 4000)],
  ];
  return (
    <>
      <Section title="What the same $10,000 loss saves in four situations">
        <p>
          Computed with this calculator&apos;s own code for a filer in the 22% bracket who pays 15% on long-term gains, with no state tax. The coins were held more than a year.
        </p>
        <Table
          head={['Your year', 'Used against gains', 'Used against other income', 'Federal tax saved', 'Carried to 2027']}
          rows={cases.map(([label, h]) => [label, usd(h.offsetsGains), usd(h.offsetsIncome), usd(h.federalSavings), usd(h.carryforward)])}
        />
        <p>
          A loss has no value on its own: with no gains, only {usd(3000)} of it works each year. It is worth the most against short-term gains, which are taxed like wages.
        </p>
      </Section>
      <Section title="Before you sell">
        <p>
          Buying back at a lower price lowers your cost basis, so a later sale has a bigger gain, and the one-year clock starts again. Harvesting is a clear win when the loss cancels income taxed at a higher
          rate than the later gain will be, or when you had planned to sell anyway. Fees and spreads on two trades come out of the saving. A pending bill, H.R. 10357, could also disallow losses on coins sold after
          September 14, 2026 and rebought within 30 days; it was not law when we checked. The <A href="/blog/no-wash-sale-rule-crypto-tax-loss-harvesting/">crypto wash sale guide</A> covers the options.
        </p>
      </Section>
      <Sources
        items={[
          { label: 'IRS Topic 409, Capital gains and losses', url: 'https://www.irs.gov/taxtopics/tc409' },
          { label: 'IRS FAQs on digital asset transactions (holding period, choosing units)', url: 'https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-digital-asset-transactions' },
          { label: 'IRS: Digital assets (Form 8949, Form 1099-DA, property treatment)', url: 'https://www.irs.gov/filing/digital-assets' },
          { label: '26 U.S.C. 1091 (wash sales of stock or securities)', url: 'https://www.law.cornell.edu/uscode/text/26/1091' },
          { label: 'H.R. 10357, Digital Asset Tax Certainty Act, as introduced', url: 'https://www.govinfo.gov/content/pkg/BILLS-119hr10357ih/html/BILLS-119hr10357ih.htm' },
          { label: 'PwC: Ways and Means Committee vote of September 16, 2026', url: 'https://www.pwc.com/us/en/services/tax/library/ways-and-means-committee-advances-digital-asset-tax-legislation.html' },
          { label: 'IRS Notice 2026-20 (identifying units held by brokers in 2026)', url: 'https://www.irs.gov/pub/irs-drop/n-26-20.pdf' },
        ]}
      />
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
  [ToolType.SALARY_CALC]: salaryProse,
  [ToolType.FREELANCE_PROFIT]: freelanceProse,
  [ToolType.RETIREMENT_OPTIMIZER]: retirementProse,
  [ToolType.CRYPTO_TAX_LOSS]: cryptoProse,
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
