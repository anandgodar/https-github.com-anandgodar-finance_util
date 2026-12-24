'use client';

import React from 'react';
import { ToolType } from '../../types';
import AdPlacement from '../AdPlacement';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const BudgetingGuide2025: React.FC<BlogProps> = ({ onNavigate }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-24">
      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>📅 Updated December 2026</span>
          <span>•</span>
          <span>⏱️ 6 min read</span>
          <span>•</span>
          <span>💰 Financial Planning</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          How to Make a Monthly Budget: One Real-Size Example, Line by Line
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Most budget guides split a round $5,000 into neat percentages. This one takes a $60,000 salary down to the $3,859 that reaches the bank each month, shows a budget that looks fine but is not, and fixes it. Then you can compare your own lines with what US households spent in 2025.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Find your take-home pay</h3>
              <p className="text-sm text-slate-600">A budget starts with what reaches your bank account after tax.</p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.SALARY_CALC)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Salary Calculator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('take-home')} className="text-indigo-600 hover:underline">1. Start from the paycheck, not the salary</button></li>
          <li><button onClick={() => scrollToSection('draft')} className="text-indigo-600 hover:underline">2. Write down what already happens</button></li>
          <li><button onClick={() => scrollToSection('fix')} className="text-indigo-600 hover:underline">3. Change the biggest line you can</button></li>
          <li><button onClick={() => scrollToSection('compare')} className="text-indigo-600 hover:underline">4. How your spending compares: 2025 averages</button></li>
          <li><button onClick={() => scrollToSection('rule')} className="text-indigo-600 hover:underline">5. Does the 50/30/20 rule work?</button></li>
          <li><button onClick={() => scrollToSection('keep')} className="text-indigo-600 hover:underline">6. Keeping it going</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">7. Frequently asked questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">8. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="take-home" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Step 1: start from the paycheck, not the salary</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Example (hypothetical):</strong> a single renter in Texas earns $60,000, puts 5% in a traditional 401(k) and pays $150 a month before tax for health insurance at work. For 2026:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900"></th>
                  <th className="p-4 font-black text-slate-900">Per year</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Salary</td>
                  <td className="p-4 text-slate-700">$60,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Health premium</td>
                  <td className="p-4 text-slate-700">-$1,800</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">401(k) contribution (5%)</td>
                  <td className="p-4 text-slate-700">-$3,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Social Security and Medicare (7.65% of $58,200)</td>
                  <td className="p-4 text-slate-700">-$4,452</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Federal income tax</td>
                  <td className="p-4 text-slate-700">-$4,444</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50 font-bold">
                  <td className="p-4 text-slate-900">Take-home</td>
                  <td className="p-4 text-slate-900">$46,304, or about $3,859 a month</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">Federal tax: $39,100 of taxable income after the $16,100 standard deduction, taxed at 10% to $12,400 and 12% above. Texas has no wage income tax; most other states do.</p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The budget has $3,859 a month to work with, not $5,000. Your own number is on your payslip. If your income moves around, use the lowest month of the last year.
          </p>
        </section>

        <section id="draft" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Step 2: write down what already happens</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Take three months of bank and card statements, sort every line into about ten groups and average them. The first column below is what that shows. The second is the same person after the changes in step 3.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Monthly line</th>
                  <th className="p-4 font-black text-slate-900">Now</th>
                  <th className="p-4 font-black text-slate-900">After changes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Rent</td>
                  <td className="p-4 text-slate-700">$1,450</td>
                  <td className="p-4 text-slate-700">$1,450</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Utilities, phone, internet</td>
                  <td className="p-4 text-slate-700">$260</td>
                  <td className="p-4 text-slate-700">$260</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Groceries</td>
                  <td className="p-4 text-slate-700">$420</td>
                  <td className="p-4 text-slate-700">$420</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Car payment</td>
                  <td className="p-4 text-slate-700">$380</td>
                  <td className="p-4 text-slate-700">$210</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Car insurance, fuel, repairs</td>
                  <td className="p-4 text-slate-700">$330</td>
                  <td className="p-4 text-slate-700">$300</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Student loan minimum</td>
                  <td className="p-4 text-slate-700">$220</td>
                  <td className="p-4 text-slate-700">$220</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Eating out</td>
                  <td className="p-4 text-slate-700">$320</td>
                  <td className="p-4 text-slate-700">$240</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Subscriptions</td>
                  <td className="p-4 text-slate-700">$75</td>
                  <td className="p-4 text-slate-700">$40</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Clothes and household</td>
                  <td className="p-4 text-slate-700">$150</td>
                  <td className="p-4 text-slate-700">$150</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Fun and travel</td>
                  <td className="p-4 text-slate-700">$250</td>
                  <td className="p-4 text-slate-700">$250</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Yearly bills, set aside monthly</td>
                  <td className="p-4 text-slate-700">$0</td>
                  <td className="p-4 text-slate-700">$150</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Emergency savings</td>
                  <td className="p-4 text-slate-700">$0</td>
                  <td className="p-4 text-slate-700">$169</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50 font-bold">
                  <td className="p-4 text-slate-900">Total</td>
                  <td className="p-4 text-slate-900">$3,855</td>
                  <td className="p-4 text-slate-900">$3,859</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The first column looks balanced, with $4 to spare. It is not. Car registration, a dentist bill, holiday gifts and a set of tires come to $1,800 a year in this example, or $150 a month, and no line covers them. That gap is what ends up on a credit card. Listing yearly bills and dividing by 12 is the most useful ten minutes in the whole exercise.
          </p>
        </section>

        <section id="fix" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Step 3: change the biggest line you can</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The changes free $315 a month. More than half comes from one decision: swapping to a cheaper car cuts the payment by $170. Cancelling $35 of subscriptions helps, but it would take five of those to match it. Invested every year for 30 years at 5% after inflation, the two look like this:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Change</th>
                  <th className="p-4 font-black text-slate-900">Per year</th>
                  <th className="p-4 font-black text-slate-900">After 30 years at 5%</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Cancel $35 a month of subscriptions</td>
                  <td className="p-4 text-slate-700">$420</td>
                  <td className="p-4 text-slate-700">$27,904</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Skip a $5 coffee every day</td>
                  <td className="p-4 text-slate-700">$1,825</td>
                  <td className="p-4 text-slate-700">$121,251</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Car payment $170 lower</td>
                  <td className="p-4 text-slate-700">$2,040</td>
                  <td className="p-4 text-slate-700">$135,535</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">Illustration only: the yearly amount is invested at the end of each year. A 5% return after inflation is an assumption, not a forecast.</p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The coffee is worth real money too. The difference is that the car is one choice and the coffee is 365 of them. Look at rent, cars, insurance and debt first, then at small spending. If you are carrying card balances, see <a href="/blog/snowball-vs-avalanche-debt-payoff/" className="text-indigo-600 font-semibold hover:underline">snowball or avalanche</a> for which to clear first; for cars, see <a href="/blog/72-month-car-loan-true-cost/" className="text-indigo-600 font-semibold hover:underline">what a 72-month car loan costs</a>.
          </p>
        </section>

        <section id="compare" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How your spending compares: 2025 averages</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The Bureau of Labor Statistics asks thousands of households what they spend. These are the averages for 2025, released October 29, 2026:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Category</th>
                  <th className="p-4 font-black text-slate-900">Per year</th>
                  <th className="p-4 font-black text-slate-900">Per month</th>
                  <th className="p-4 font-black text-slate-900">Share</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Housing (shelter, utilities, furnishings)</td>
                  <td className="p-4 text-slate-700">$27,790</td>
                  <td className="p-4 text-slate-700">$2,316</td>
                  <td className="p-4 text-slate-700">33.9%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Transportation</td>
                  <td className="p-4 text-slate-700">$13,492</td>
                  <td className="p-4 text-slate-700">$1,124</td>
                  <td className="p-4 text-slate-700">16.5%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Food</td>
                  <td className="p-4 text-slate-700">$10,633</td>
                  <td className="p-4 text-slate-700">$886</td>
                  <td className="p-4 text-slate-700">13.0%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Personal insurance and pensions (includes Social Security)</td>
                  <td className="p-4 text-slate-700">$10,175</td>
                  <td className="p-4 text-slate-700">$848</td>
                  <td className="p-4 text-slate-700">12.4%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Healthcare</td>
                  <td className="p-4 text-slate-700">$6,470</td>
                  <td className="p-4 text-slate-700">$539</td>
                  <td className="p-4 text-slate-700">7.9%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Entertainment</td>
                  <td className="p-4 text-slate-700">$4,084</td>
                  <td className="p-4 text-slate-700">$340</td>
                  <td className="p-4 text-slate-700">5.0%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Everything else</td>
                  <td className="p-4 text-slate-700">$9,261</td>
                  <td className="p-4 text-slate-700">$772</td>
                  <td className="p-4 text-slate-700">11.3%</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50 font-bold">
                  <td className="p-4 text-slate-900">Total</td>
                  <td className="p-4 text-slate-900">$81,905</td>
                  <td className="p-4 text-slate-900">$6,825</td>
                  <td className="p-4 text-slate-900">100%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Averages are pulled up by high earners, and a &quot;household&quot; here can be one person or six. The lowest-income fifth spent $37,935 and the middle fifth $68,983. Food splits into $541 a month at home and $345 eating out. Use the table to spot a line that is far out of proportion, not as a target.
          </p>
        </section>

        <section id="rule" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Does the 50/30/20 rule work?</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The rule says 50% of take-home pay for needs, 30% for wants and 20% for saving and extra debt payments. On $3,859 that is $1,930, $1,158 and $772.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Our example does not fit, even after the changes. Needs are $2,860, or 74%. Wants are $680 (18%) and the two savings lines are $319 (8%). To get needs down to 50% with the same bills, the rent would have to be about $520. National spending points the same way: shelter, utilities, groceries, transportation and healthcare alone were about 60% of average household spending in 2025.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            So treat 50/30/20 as a direction. A budget that adds up, covers yearly bills and saves something every month is working. When a raise comes or a loan ends, send that money to the savings line before it gets absorbed.
          </p>
        </section>

        <section id="keep" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Keeping it going</h2>
          <ul className="list-disc list-inside space-y-2 text-lg text-slate-700">
            <li><strong>Move savings on payday.</strong> An automatic transfer works better than saving what is left.</li>
            <li><strong>Check once a week for five minutes.</strong> If eating out is over, take it from another line now rather than at month end.</li>
            <li><strong>Pick one tool you will open.</strong> A spreadsheet, your bank&apos;s spending view or paper all work. The Consumer Financial Protection Bureau has a free <a href="https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/" className="text-indigo-600 font-semibold hover:underline">spending tracker, bill calendar and cash flow budget</a> you can print.</li>
            <li><strong>Redo the numbers</strong> after a move, a new job, a baby or a paid-off loan.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            Where the savings line should go first is covered in the <a href="/blog/financial-order-of-operations/" className="text-indigo-600 font-semibold hover:underline">financial order of operations</a>, and the size of the cushion in the <a href="/blog/6-month-emergency-fund-rule/" className="text-indigo-600 font-semibold hover:underline">6-month emergency fund rule</a>. For 2026 you can put up to $24,500 in a 401(k) and $7,500 in an IRA; for 2027 the 401(k) limit rises to $25,500 and the IRA limit stays at $7,500.
          </p>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently asked questions</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">What is zero-based budgeting?</h3>
              <p className="text-slate-700">Giving every dollar a job before the month starts, so income minus all lines, savings included, equals zero. The second column of the example is a zero-based budget.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">How much should I save each month?</h3>
              <p className="text-slate-700">Enough to get the full employer match, then enough to build one month of essential costs in cash. After that 20% of take-home is a common goal, but 8% that happens every month beats 20% that lasts until March.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Do 401(k) contributions count as savings in the 20%?</h3>
              <p className="text-slate-700">Yes, if you add them back to take-home pay first. In the example, $250 a month into the 401(k) plus $169 of cash savings is about 10% of $4,109.</p>
            </div>
          </div>
          <p className="text-sm text-slate-500">This guide is educational and is not individualized financial advice.</p>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li>Bureau of Labor Statistics, <a href="https://www.bls.gov/news.release/archives/cesan_10292026.htm" className="text-indigo-600 font-semibold hover:underline">Consumer Expenditures 2025</a> (October 29, 2026), Tables 1 to 3</li>
            <li>IRS, <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" className="text-indigo-600 font-semibold hover:underline">Rev. Proc. 2025-32</a>, 2026 brackets and standard deduction</li>
            <li>IRS, <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500" className="text-indigo-600 font-semibold hover:underline">2027 retirement contribution limits</a> (also states the 2026 limits)</li>
            <li>Consumer Financial Protection Bureau, <a href="https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/" className="text-indigo-600 font-semibold hover:underline">Your Money, Your Goals tools</a></li>
          </ul>
        </section>
      </article>

      <AdPlacement size="responsive" position="bottom" />

      <div className="mt-12 space-y-6">
        <h3 className="text-2xl font-black text-slate-900">Related calculators and guides</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate?.(ToolType.SALARY_CALC)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">💰 Salary Calculator</h4>
            <p className="text-sm text-slate-600">Estimate take-home pay for your state.</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.EMERGENCY_FUND)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">🛡️ Emergency Fund Calculator</h4>
            <p className="text-sm text-slate-600">Turn monthly costs into a savings target.</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetingGuide2025;
