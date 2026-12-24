'use client';

import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const LINK = 'text-blue-600 font-semibold hover:underline';

const TOC: [string, string][] = [
  ['who-must-pay', 'Who has to pay'],
  ['safe-harbor', 'Safe harbor: the amount that stops the penalty'],
  ['deadlines', '2026 and 2027 due dates'],
  ['set-aside', 'How much to set aside'],
  ['how-to-calculate', 'Worked example: $85,000 of profit'],
  ['penalties', 'What the penalty costs'],
  ['payment-methods', 'How to pay (EFTPS has closed to individuals)'],
  ['scenarios', 'Two more worked cases'],
  ['mistakes', 'Common mistakes'],
  ['faq', 'Frequently asked questions'],
  ['sources', 'Sources'],
];

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Can I pay the whole year at once?',
    a: 'Yes. The 2026 Form 1040-ES says you can pay all of your estimated tax by April 15 or in four equal amounts. Paying early never creates a penalty: money sent on April 15 also covers the June, September and January installments. Paying everything late in the year is the problem, because the April and June installments were already short.',
  },
  {
    q: 'Can I skip the January 15, 2027 payment?',
    a: 'Yes, if you file your 2026 return by February 1, 2027 and pay the full balance with it (2026 Form 1040-ES).',
  },
  {
    q: 'I started freelancing in July. Do I owe April and June payments?',
    a: 'Not if you had no income to pay on in those periods, but you may have to show it. The regular penalty calculation assumes four equal installments. If your income started or jumped after March 31, the annualized income installment method (Form 2210, Schedule AI) matches each installment to what you had earned by then. File Form 2210 with Schedule AI attached to your return to use it.',
  },
  {
    q: 'I owed no tax for 2025. Do I still have to pay?',
    a: 'No estimated tax is required for 2026 if you were a U.S. citizen or resident for all of 2025 and your 2025 total tax was zero, or you did not have to file a return (2026 Form 1040-ES). You will still owe the 2026 tax itself by April 15, 2027, so keep setting money aside.',
  },
  {
    q: 'Can I raise my W-4 withholding instead?',
    a: 'Yes, if you or your spouse has a job. Put the extra amount per paycheck on Form W-4, Step 4(c). Withholding is treated as paid evenly through the year unless you elect the actual dates, so extra withholding late in the year can cover installments you missed earlier.',
  },
  {
    q: 'Do I have to make state estimated payments too?',
    a: 'Usually, if your state taxes your income. Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming have no tax on wages or self-employment profit for 2026. Everywhere else, check your state revenue department: percentages, minimums and due dates differ from the federal ones.',
  },
  {
    q: 'What if I overpay?',
    a: 'The extra comes back as a refund, or you can apply it to your 2027 estimated tax when you file.',
  },
  {
    q: 'Does a filing extension stop the penalty?',
    a: 'No. An extension gives you more time to file, not more time to pay.',
  },
];

const QuarterlyEstimatedTaxesGuide2025: React.FC<BlogProps> = ({ onNavigate }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 shadow-xl">
        <h1 className="text-4xl font-bold mb-4">
          Quarterly Estimated Taxes 2026: Safe Harbor, Due Dates and How Much to Pay
        </h1>
        <p className="text-xl mb-6 text-blue-50">
          Nobody withholds tax from freelance income, so the IRS expects you to send it in during the year. This guide shows the
          smallest amount that avoids a penalty, how much to set aside, and what a late payment really costs.
        </p>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => onNavigate?.(ToolType.QUARTERLY_TAX)}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
          >
            Estimate my quarterly payments →
          </button>
          <button
            onClick={() => scrollToSection('deadlines')}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-400 transition-colors"
          >
            View due dates
          </button>
        </div>
        <p className="mt-6 text-sm text-blue-100">Updated December 2026 · By QuantCurb</p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
          <div className="text-3xl font-bold text-red-600 mb-2">$1,000</div>
          <div className="text-gray-700 font-medium">Expected balance after withholding and refundable credits at which payments are required</div>
        </div>
        <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
          <div className="text-3xl font-bold text-green-600 mb-2">100% / 110%</div>
          <div className="text-gray-700 font-medium">Of last year&apos;s total tax avoids the penalty (110% if last year&apos;s AGI was over $150,000)</div>
        </div>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
          <div className="text-3xl font-bold text-blue-600 mb-2">Jan 15, 2027</div>
          <div className="text-gray-700 font-medium">Last payment for tax year 2026</div>
        </div>
      </div>

      {/* Table of Contents */}
      <nav className="bg-white border-2 border-gray-200 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Table of Contents</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {TOC.map(([id, label], i) => (
            <button key={id} onClick={() => scrollToSection(id)} className="text-left text-blue-600 hover:text-blue-800 hover:underline font-medium">
              {i + 1}. {label}
            </button>
          ))}
        </div>
      </nav>

      {/* Who must pay */}
      <section id="who-must-pay" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Who has to pay</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-4">
            You generally need to make 2026 estimated payments if <strong>both</strong> of these are true:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-6">
            <li>You expect to owe at least $1,000 for 2026 after subtracting withholding and refundable credits.</li>
            <li>
              Your withholding and refundable credits will be less than the smaller of 90% of your 2026 tax or 100% of your 2025
              tax (110% if your 2025 AGI was over $150,000, or $75,000 if married filing separately).
            </li>
          </ol>
          <p className="text-gray-700 mb-4">
            The payments cover income tax <strong>and</strong> self-employment tax, which is 15.3% of 92.35% of your net profit.
            The Social Security part of it stops at $184,500 of combined wages and self-employment earnings in 2026, and at
            $192,300 in 2027. Our{' '}
            <a href="/blog/self-employment-tax-guide-2025/" className={LINK}>self-employment tax guide</a> goes through Schedule SE
            line by line.
          </p>
          <p className="text-gray-700 mb-4">
            The rule is about tax you owe, not about forms you receive. From 2026, clients only have to send a 1099-NEC when they
            paid you $2,000 or more (it was $600), and payment apps only have to send a 1099-K above $20,000 <em>and</em> 200
            transactions. Income below those lines is still taxable and still counts toward your estimated tax.
          </p>
        </div>
      </section>

      {/* Safe harbor */}
      <section id="safe-harbor" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Safe harbor: the amount that stops the penalty</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-4">
            You owe no underpayment penalty for 2026 if your on-time payments and withholding reach either of the first two targets,
            or if the third applies:
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="w-full border border-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 font-bold text-gray-900">Test</th>
                  <th className="text-left p-3 font-bold text-gray-900">Target for 2026</th>
                  <th className="text-left p-3 font-bold text-gray-900">Best when</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-t border-gray-200">
                  <td className="p-3 font-semibold">Prior year</td>
                  <td className="p-3">100% of your 2025 total tax (110% if 2025 AGI was over $150,000)</td>
                  <td className="p-3">Income is rising or hard to predict</td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="p-3 font-semibold">Current year</td>
                  <td className="p-3">90% of your 2026 total tax</td>
                  <td className="p-3">Income is falling</td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="p-3 font-semibold">Small balance</td>
                  <td className="p-3">You owe less than $1,000 after withholding and refundable credits</td>
                  <td className="p-3">Small side income on top of a job</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 mb-4">
            Use the <strong>total tax</strong> line of your 2025 return (Form 1040, line 24), not the balance due and not the
            refund. The IRS penalty calculation then takes refundable credits off that figure, so line 24 is a slightly cautious
            target if you claim any.
          </p>
          <div className="bg-green-50 border-2 border-green-300 p-6 rounded-lg my-6 space-y-4">
            <p className="text-gray-700">
              <strong>Example 1, income rising.</strong> 2025 total tax was $12,000 and AGI was $95,000. 2026 tax will be about
              $20,000. The prior-year target is $12,000, or $3,000 per due date; the 90% test would need $18,000. Paying $3,000 four
              times avoids the penalty, and the other $8,000 is due by April 15, 2027.
            </p>
            <p className="text-gray-700">
              <strong>Example 2, the 110% rule.</strong> 2025 AGI was $180,000 and total tax was $32,000. The target is 110% ×
              $32,000 = $35,200, or $8,800 per due date, even if 2026 tax turns out to be $42,000.
            </p>
            <p className="text-gray-700">
              <strong>Example 3, income falling.</strong> 2025 total tax was $18,000 but 2026 tax should be about $10,000. The 90%
              test needs only $9,000, or $2,250 per due date. If income recovers, the 90% target rises with it, so recheck before
              each payment.
            </p>
          </div>
          <p className="text-gray-700">
            Safe harbor removes the penalty, not the tax. If your income is growing, keep saving on top of the safe-harbor payments
            so the April bill is covered.
          </p>
        </div>
      </section>

      {/* Deadlines */}
      <section id="deadlines" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">2026 and 2027 due dates</h2>
        <div className="prose prose-lg max-w-none">
          <div className="overflow-x-auto mb-6">
            <table className="w-full border border-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 font-bold text-gray-900">Payment</th>
                  <th className="text-left p-3 font-bold text-gray-900">Income earned</th>
                  <th className="text-left p-3 font-bold text-gray-900">Due for 2026</th>
                  <th className="text-left p-3 font-bold text-gray-900">Due for 2027</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-t border-gray-200"><td className="p-3">1</td><td className="p-3">January 1 to March 31</td><td className="p-3">April 15, 2026</td><td className="p-3">April 15, 2027</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">2</td><td className="p-3">April 1 to May 31 (two months)</td><td className="p-3">June 15, 2026</td><td className="p-3">June 15, 2027</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">3</td><td className="p-3">June 1 to August 31</td><td className="p-3">September 15, 2026</td><td className="p-3">September 15, 2027</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">4</td><td className="p-3">September 1 to December 31 (four months)</td><td className="p-3 font-semibold">January 15, 2027</td><td className="p-3">January 18, 2028</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 mb-4">
            A due date that falls on a weekend or legal holiday moves to the next business day. That is why the last 2027 payment
            lands on January 18, 2028: January 15 is a Saturday and the Monday after it is Martin Luther King Jr. Day.
          </p>
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 my-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-yellow-900 mb-2">Behind on 2026? What still helps in January</h3>
            <p className="text-gray-700">
              Pay as much of the shortfall as you can now. The penalty is charged by the day on each late installment, so it stops
              growing on whatever you pay. If you can file early, filing and paying in full by February 1, 2027 also removes the
              need for the January 15 payment. It does not undo the April, June and September shortfalls.
            </p>
          </div>
        </div>
      </section>

      {/* Set aside */}
      <section id="set-aside" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">How much to set aside from each payment</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-4">
            Work from <strong>net profit</strong> (income minus business expenses), not from your invoices. This is what a single
            freelancer with no other income owes the federal government for 2026:
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border border-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 font-bold text-gray-900">Net profit</th>
                  <th className="text-left p-3 font-bold text-gray-900">Self-employment tax</th>
                  <th className="text-left p-3 font-bold text-gray-900">Income tax</th>
                  <th className="text-left p-3 font-bold text-gray-900">Total</th>
                  <th className="text-left p-3 font-bold text-gray-900">Share of profit</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-t border-gray-200"><td className="p-3">$30,000</td><td className="p-3">$4,239</td><td className="p-3">$942</td><td className="p-3">$5,181</td><td className="p-3">17%</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">$60,000</td><td className="p-3">$8,478</td><td className="p-3">$3,559</td><td className="p-3">$12,037</td><td className="p-3">20%</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">$85,000</td><td className="p-3">$12,010</td><td className="p-3">$5,790</td><td className="p-3">$17,800</td><td className="p-3">21%</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">$100,000</td><td className="p-3">$14,130</td><td className="p-3">$8,235</td><td className="p-3">$22,365</td><td className="p-3">22%</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">$150,000</td><td className="p-3">$21,194</td><td className="p-3">$16,413</td><td className="p-3">$37,608</td><td className="p-3">25%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Computed with 2026 brackets, the $16,100 standard deduction and the 20% qualified business income (QBI) deduction. No
            credits, retirement contributions or state tax.
          </p>
          <p className="text-gray-700">
            Add your state&apos;s rate to the last column. If you have a job or a working spouse, your freelance profit is taxed on
            top of those wages, so your own share will be higher than the table shows. Moving the money to a separate savings account
            the day a client pays you is the simplest way to have it when the due date comes.
          </p>
        </div>
      </section>

      {/* Calculator CTA */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-8 shadow-xl text-center">
        <h3 className="text-2xl font-bold mb-3">Run it with your own numbers</h3>
        <p className="text-lg mb-6 text-purple-50">
          The calculator estimates your 2026 federal tax, compares both safe harbors and lets you download the due dates as a calendar file.
        </p>
        <button
          onClick={() => onNavigate?.(ToolType.QUARTERLY_TAX)}
          className="bg-white text-purple-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-50 transition-colors shadow-lg"
        >
          Open the quarterly tax calculator →
        </button>
      </div>

      {/* Worked example */}
      <section id="how-to-calculate" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Worked example: $85,000 of profit</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-4">
            If you cannot use the prior-year target, project your 2026 tax. Example: a single freelancer with $85,000 of net profit
            and no other income.
          </p>
          <div className="bg-gray-50 border border-gray-200 p-6 rounded-lg space-y-2 text-gray-700">
            <p><strong>1. Self-employment tax:</strong> $85,000 × 92.35% × 15.3% = $12,010</p>
            <p><strong>2. Adjusted gross income:</strong> $85,000 − $6,005 (half of self-employment tax) = $78,995</p>
            <p><strong>3. After the standard deduction:</strong> $78,995 − $16,100 = $62,895</p>
            <p><strong>4. QBI deduction:</strong> 20% of $78,995 is $15,799, but it is capped at 20% of $62,895 = $12,579</p>
            <p><strong>5. Taxable income:</strong> $62,895 − $12,579 = $50,316</p>
            <p><strong>6. Income tax:</strong> 10% of $12,400 plus 12% of $37,916 = $5,790</p>
            <p className="pt-2 border-t border-gray-300"><strong>Total: $17,800.</strong> The 90% target is $16,020, or $4,005 per due date.</p>
          </div>
          <p className="text-gray-700 mt-4">
            Health insurance premiums and SEP-IRA or Solo 401(k) contributions lower steps 2 to 6 but not the self-employment tax in
            step 1. The <a href="/blog/tax-deductions-freelancers-2025/" className={LINK}>freelancer deductions guide</a> shows which
            write-offs cut both. For 2027 the standard deduction rises to $16,600 for single filers and $33,200 for joint filers.
          </p>
        </div>
      </section>

      {/* Penalties */}
      <section id="penalties" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">What the penalty costs</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-4">
            The underpayment penalty works like interest. It is figured separately for each installment, from its due date until you
            pay or until April 15. The IRS sets the rate every quarter: 6% a year for April to June 2026, 7% for July to December
            2026, and 8% for January to March 2027.
          </p>
          <div className="bg-red-50 border-l-4 border-red-500 p-6 my-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-red-900 mb-2">Example: no payments at all on a $12,000 target</h3>
            <ul className="text-gray-700 space-y-1">
              <li>• $3,000 due April 15, 2026: about $212</li>
              <li>• $3,000 due June 15, 2026: about $182</li>
              <li>• $3,000 due September 15, 2026: about $131</li>
              <li>• $3,000 due January 15, 2027: about $59</li>
            </ul>
            <p className="text-gray-700 mt-3">
              <strong>Total: about $584</strong> if everything is paid on April 15, 2027, or about $348 if it is all paid on January
              15, 2027. (Our calculation, using 8% through April 15, 2027; the IRS has not set the April to June rate yet.)
            </p>
          </div>
          <h3 className="text-2xl font-semibold mb-4 mt-8 text-gray-900">When it can be reduced or waived</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
            <li><strong>Uneven income:</strong> the annualized method on Form 2210, Schedule AI.</li>
            <li><strong>Casualty, disaster or other unusual circumstance</strong> that would make the penalty unfair.</li>
            <li><strong>Retired after age 62 or became disabled</strong> in the past two years, with reasonable cause.</li>
          </ul>
          <p className="text-gray-700">
            The IRS says this penalty generally cannot be waived for reasonable cause alone. It is also not on the IRS list for{' '}
            <strong>First Time Abate</strong>, which covers the failure-to-file, failure-to-pay and failure-to-deposit penalties.
          </p>
        </div>
      </section>

      {/* Payment Methods */}
      <section id="payment-methods" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">How to pay</h2>
        <div className="prose prose-lg max-w-none">
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-yellow-900 mb-2">EFTPS no longer works for individuals</h3>
            <p className="text-gray-700">
              The IRS closed EFTPS to new individual enrollments in October 2025 and stopped taking individual payments there on
              November 12, 2026. If you had payments scheduled in EFTPS, set them up again somewhere else.
            </p>
          </div>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li><strong>IRS Online Account:</strong> free, from a bank account, and it shows the payments you already made.</li>
            <li>
              <strong>IRS Direct Pay:</strong> free, from a bank account, no sign-up:{' '}
              <a href="https://www.irs.gov/payments/direct-pay-help" className={LINK} target="_blank" rel="noopener noreferrer">irs.gov/payments/direct-pay-help</a>.
              Choose &quot;1040-ES&quot; and the right tax year.
            </li>
            <li><strong>Card:</strong> the processors charge a flat $2.10 to $2.15 for debit cards and 1.75% to 1.85% (minimum $2.50) for personal credit cards.</li>
            <li><strong>Check or money order</strong> with the Form 1040-ES voucher. The IRS still accepts mailed payments for now.</li>
          </ul>
        </div>
      </section>

      {/* Scenarios */}
      <section id="scenarios" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Two more worked cases (hypothetical)</h2>
        <div className="space-y-6">
          <div className="border-2 border-blue-200 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-3 text-gray-900">A salaried couple with a side business</h3>
            <p className="text-gray-700 mb-3">
              Married filing jointly, $75,000 of wages with the right tax withheld, $25,000 of freelance income and $3,000 of expenses.
            </p>
            <ul className="text-gray-700 space-y-1">
              <li>• Profit of $22,000 adds $3,109 of self-employment tax</li>
              <li>• Income tax rises from $4,640 to $6,603, which is $1,963 more</li>
              <li>• <strong>Extra federal tax: $5,071</strong>, or about $1,268 per due date</li>
            </ul>
            <p className="text-gray-700 mt-3">
              Raising withholding by about $423 a month on Form W-4, Step 4(c), covers the same amount with no quarterly payments.
            </p>
          </div>
          <div className="border-2 border-green-200 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-3 text-gray-900">A writer whose tax went up</h3>
            <p className="text-gray-700 mb-3">
              Single, 2025 total tax of $8,500. In 2026 the writer bills $65,000 with $8,000 of expenses.
            </p>
            <ul className="text-gray-700 space-y-1">
              <li>• Profit of $57,000: self-employment tax $8,054 plus income tax $3,292 = $11,346</li>
              <li>• 90% of 2026 tax would be $10,211; 100% of 2025 tax is $8,500, so $8,500 is the target</li>
              <li>• <strong>Pay $2,125 per due date.</strong> The remaining $2,846 is due April 15, 2027 with no penalty</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Mistakes */}
      <section id="mistakes" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Common mistakes</h2>
        <ul className="list-disc list-inside space-y-3 text-gray-700">
          <li><strong>Using last year&apos;s balance due</strong> instead of last year&apos;s total tax as the safe-harbor target.</li>
          <li><strong>Forgetting the 110% rule</strong> after a year with AGI over $150,000.</li>
          <li><strong>Budgeting for income tax only.</strong> Self-employment tax starts at $400 of net earnings, even when you owe no income tax.</li>
          <li><strong>Missing June 15.</strong> The second payment comes two months after the first, not three.</li>
          <li><strong>Skipping a payment and doubling the next one.</strong> The missed installment still collects a penalty until the day you pay it.</li>
          <li><strong>Assuming a retirement contribution cuts self-employment tax.</strong> It only cuts income tax. See <a href="/blog/sep-ira-vs-solo-401k-2025/" className={LINK}>SEP-IRA vs Solo 401(k)</a>.</li>
        </ul>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {FAQS.map(({ q, a }) => (
            <details key={q} className="border border-gray-200 rounded-lg overflow-hidden">
              <summary className="p-6 bg-gray-50 hover:bg-gray-100 transition-colors font-semibold text-gray-900 cursor-pointer">{q}</summary>
              <p className="p-6 bg-white border-t border-gray-200 text-gray-700">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Sources</h2>
        <ul className="text-gray-700 space-y-2 text-sm">
          <li>• IRS, 2026 Form 1040-ES (due dates, safe harbor, January exception): <a href="https://www.irs.gov/pub/irs-pdf/f1040es.pdf" className={LINK} target="_blank" rel="noopener noreferrer">irs.gov/pub/irs-pdf/f1040es.pdf</a></li>
          <li>• IRS, Underpayment of estimated tax by individuals penalty: <a href="https://www.irs.gov/payments/underpayment-of-estimated-tax-by-individuals-penalty" className={LINK} target="_blank" rel="noopener noreferrer">irs.gov/payments</a></li>
          <li>• IRS, Quarterly interest rates: <a href="https://www.irs.gov/payments/quarterly-interest-rates" className={LINK} target="_blank" rel="noopener noreferrer">irs.gov/payments/quarterly-interest-rates</a></li>
          <li>• IRS, EFTPS changes for individuals: <a href="https://www.irs.gov/payments/eftps-the-electronic-federal-tax-payment-system" className={LINK} target="_blank" rel="noopener noreferrer">irs.gov/payments/eftps</a></li>
          <li>• IRS, Penalty relief due to First Time Abate: <a href="https://www.irs.gov/payments/penalty-relief-due-to-first-time-abate-or-other-administrative-waiver" className={LINK} target="_blank" rel="noopener noreferrer">irs.gov/payments/penalty-relief</a></li>
          <li>• IRS, Tax year 2027 inflation adjustments: <a href="https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts" className={LINK} target="_blank" rel="noopener noreferrer">irs.gov/newsroom</a></li>
          <li>• Social Security Administration, Contribution and benefit base: <a href="https://www.ssa.gov/oact/cola/cbb.html" className={LINK} target="_blank" rel="noopener noreferrer">ssa.gov/oact/cola/cbb.html</a></li>
        </ul>
        <p className="text-sm text-gray-600 mt-4">
          Examples are hypothetical and rounded. This guide is educational and not individualized tax advice.
        </p>
      </section>

      {/* Related Articles Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Related guides</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={() => onNavigate?.(ToolType.BLOG_SE_TAX)}
            className="text-left bg-white hover:bg-blue-50 border-2 border-blue-200 hover:border-blue-400 rounded-xl p-6 transition-all group shadow-sm"
          >
            <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-700 mb-2">Self-Employment Tax 2026</h3>
            <p className="text-sm text-gray-600">Schedule SE line by line, and how wages from a job change the result.</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.BLOG_ACA_FREELANCERS)}
            className="text-left bg-white hover:bg-indigo-50 border-2 border-indigo-200 hover:border-indigo-400 rounded-xl p-6 transition-all group shadow-sm"
          >
            <h3 className="font-bold text-lg text-gray-900 group-hover:text-indigo-700 mb-2">ACA Health Insurance for Freelancers</h3>
            <p className="text-sm text-gray-600">How a premium tax credit you have to repay ends up on the same April bill.</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuarterlyEstimatedTaxesGuide2025;
