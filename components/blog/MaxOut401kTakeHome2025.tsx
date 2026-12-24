import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const MaxOut401kTakeHome2025: React.FC<BlogProps> = ({ onNavigate }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-24">
      <header className="space-y-6">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span>📅 Updated December 2026</span>
          <span>•</span>
          <span>⏱️ 5 min read</span>
          <span>•</span>
          <span>🎯 Retirement</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          What Maxing Out Your 401(k) Really Costs in Take-Home Pay
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Putting the full $24,500 into a traditional 401(k) in 2026 lowers a $100,000 earner&apos;s take-home pay by about $19,110 in Texas and $16,904 in California, not $24,500. The difference is <strong>income tax you don&apos;t pay this year</strong>. Here is the math at four salaries, plus the 2027 limits.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">See your 401(k) tax savings</h3>
              <p className="text-sm text-slate-600">
                Set your salary and state, then move the 401(k) slider (0% to 30%) to see net pay change.
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.SALARY_CALC)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Salary Estimator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('tax-shield')} className="text-indigo-600 hover:underline">1. The tax shield effect</button></li>
          <li><button onClick={() => scrollToSection('limits')} className="text-indigo-600 hover:underline">2. Contribution limits for 2026 and 2027</button></li>
          <li><button onClick={() => scrollToSection('marginal')} className="text-indigo-600 hover:underline">3. Why marginal brackets matter</button></li>
          <li><button onClick={() => scrollToSection('example')} className="text-indigo-600 hover:underline">4. Worked example: $100k salary</button></li>
          <li><button onClick={() => scrollToSection('comparison')} className="text-indigo-600 hover:underline">5. Comparison at different salaries</button></li>
          <li><button onClick={() => scrollToSection('roth')} className="text-indigo-600 hover:underline">6. Traditional vs Roth: the take-home trade-off</button></li>
          <li><button onClick={() => scrollToSection('when-not')} className="text-indigo-600 hover:underline">7. When maxing out may not be the right move</button></li>
          <li><button onClick={() => scrollToSection('tips')} className="text-indigo-600 hover:underline">8. Tips to maximize impact</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">9. FAQ</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">10. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="tax-shield" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">401(k) contributions reduce taxable income</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Traditional 401(k) contributions lower your taxable income. So a $24,500 contribution doesn&apos;t reduce your
            take-home by $24,500. It reduces it by that amount <strong>minus your tax savings</strong>.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Here is what a traditional (pre-tax) deferral does and doesn&apos;t reduce:
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Federal income tax:</strong> reduced. The deferral is excluded from the wages in Box 1 of your W-2.</li>
            <li>• <strong>State income tax:</strong> reduced in most states that tax wages. A few states, such as Pennsylvania, do not exclude 401(k) deferrals from state taxable wages.</li>
            <li>• <strong>Social Security and Medicare (FICA):</strong> <em>not</em> reduced. You still pay 7.65% on the contributed amount (up to the $184,500 Social Security wage base for 2026). An HSA through payroll does avoid FICA. See{' '}
              <a href="/blog/hsa-vs-401k-fica-tax-savings-2026/" className="text-indigo-600 font-semibold hover:underline">HSA vs 401(k) FICA savings</a>.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            A lower adjusted gross income can also help with income-tested benefits, such as staying under the Child Tax
            Credit phase-out or qualifying for a larger ACA premium tax credit.
          </p>
        </section>

        <section id="limits" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">401(k) contribution limits for 2026 and 2027</h2>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Limit</th>
                  <th className="text-left p-4 font-black text-slate-900">2026</th>
                  <th className="text-left p-4 font-black text-slate-900">2027</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Employee deferral</td>
                  <td className="p-4 text-slate-700">$24,500</td>
                  <td className="p-4 text-slate-700">$25,500</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Catch-up, age 50+</td>
                  <td className="p-4 text-slate-700">$8,000</td>
                  <td className="p-4 text-slate-700">$8,500</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Higher catch-up, ages 60 to 63</td>
                  <td className="p-4 text-slate-700">$11,250</td>
                  <td className="p-4 text-slate-700">$11,750</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Total employee + employer (before catch-up)</td>
                  <td className="p-4 text-slate-700">$72,000</td>
                  <td className="p-4 text-slate-700">$75,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">IRA, for comparison</td>
                  <td className="p-4 text-slate-700">$7,500</td>
                  <td className="p-4 text-slate-700">$7,500</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The same deferral limit applies to 403(b) plans and most 457 plans. The higher catch-up applies only if your plan offers it.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Catch-ups must be Roth for higher earners.</strong> If your 2025 Social Security wages from the employer were over $150,000, your 2026 catch-up has to go in after tax. For 2027 the test is 2026 wages over $155,000. Those catch-up dollars do not lower your taxable income this year.
          </p>
        </section>

        <section id="marginal" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Your bracket sets the discount</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Every dollar you contribute avoids the top marginal rate you&apos;d otherwise pay. If you&apos;re in the 24% bracket,
            each $1,000 contribution saves roughly $240 in federal tax, plus state tax if applicable. If a large
            contribution pulls part of your income down into a lower bracket, the dollars below the threshold save at the lower rate. See{' '}
            <a href="/blog/tax-brackets-explained-2025/" className="text-indigo-600 font-semibold hover:underline">tax brackets explained</a>{' '}
            for the 2026 thresholds.
          </p>
        </section>

        <section id="example" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Example: $100k salary, $24,500 to a traditional 401(k)</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Single filer, 2026, standard deduction, no other income. Without a 401(k), taxable income is $83,900 and federal income tax is $13,170. With $24,500 deferred, taxable income is $59,400 and the tax is $7,780.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Per year</th>
                  <th className="text-left p-4 font-black text-slate-900">Texas</th>
                  <th className="text-left p-4 font-black text-slate-900">California</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Contribution</td>
                  <td className="p-4 text-slate-700">$24,500</td>
                  <td className="p-4 text-slate-700">$24,500</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Federal tax saved (22%)</td>
                  <td className="p-4 text-slate-700">$5,390</td>
                  <td className="p-4 text-slate-700">$5,390</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">State tax saved</td>
                  <td className="p-4 text-slate-700">$0</td>
                  <td className="p-4 text-slate-700">$2,206</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">FICA and SDI saved</td>
                  <td className="p-4 text-slate-700">$0</td>
                  <td className="p-4 text-slate-700">$0</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Drop in take-home pay</td>
                  <td className="p-4 text-slate-700">$19,110</td>
                  <td className="p-4 text-slate-700">$16,904</td>
                </tr>
                <tr className="border-t border-slate-100 bg-emerald-50">
                  <td className="p-4 font-bold text-indigo-600">Per biweekly paycheck</td>
                  <td className="p-4 font-bold text-slate-900">$735</td>
                  <td className="p-4 font-bold text-slate-900">$650</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            So $24,500 lands in the account at a cost of $16,904 to $19,110 of spending money. The tax is deferred, not erased: withdrawals in retirement are taxed as ordinary income.
          </p>
        </section>

        <section id="comparison" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How the trade-off changes with salary</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The same $24,500 contribution for hypothetical single filers in 2026 (standard deduction, federal tax only):
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Salary</th>
                  <th className="text-left p-4 font-black text-slate-900">Marginal rate saved</th>
                  <th className="text-left p-4 font-black text-slate-900">Federal tax saved</th>
                  <th className="text-left p-4 font-black text-slate-900">Take-home cost</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$60,000</td>
                  <td className="p-4 text-slate-700">12%</td>
                  <td className="p-4 text-slate-700">$2,940</td>
                  <td className="p-4 text-slate-700">$21,560</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$100,000</td>
                  <td className="p-4 text-slate-700">22%</td>
                  <td className="p-4 text-slate-700">$5,390</td>
                  <td className="p-4 text-slate-700">$19,110</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$150,000</td>
                  <td className="p-4 text-slate-700">24%</td>
                  <td className="p-4 text-slate-700">$5,880</td>
                  <td className="p-4 text-slate-700">$18,620</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$250,000</td>
                  <td className="p-4 text-slate-700">32%</td>
                  <td className="p-4 text-slate-700">$7,840</td>
                  <td className="p-4 text-slate-700">$16,660</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The higher your bracket, the less of your own spending money each dollar saved costs. At $60,000, maxing out means deferring about 41% of gross pay, which few budgets allow. A smaller percentage, or Roth contributions, may fit better.
          </p>
        </section>

        <section id="roth" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Traditional vs Roth: the take-home trade-off</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Roth 401(k) contributions come out after tax, so a $24,500 Roth contribution reduces take-home by the full
            $24,500. In exchange, qualified withdrawals in retirement are tax-free. The core question is whether your tax
            rate is higher now or likely to be higher in retirement. Our{' '}
            <a href="/blog/roth-vs-traditional-401k-tax-bracket-bet/" className="text-indigo-600 font-semibold hover:underline">Roth vs traditional 401(k) guide</a>{' '}
            walks through that bracket bet, and many people split contributions between the two.
          </p>
        </section>

        <section id="when-not" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">When maxing out may not be the right move</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>No emergency fund.</strong> 401(k) money is hard to reach before age 59½ without taxes and, often, a 10% penalty.</li>
            <li>• <strong>High-interest debt.</strong> Paying down a high-APR credit card saves that interest for certain, and usually beats the tax benefit once you have the full employer match.</li>
            <li>• <strong>Near-term goals.</strong> A home down payment in two years may belong in a taxable or savings account.</li>
            <li>• <strong>High plan fees or poor fund choices.</strong> Capture the match, then compare with an IRA ($7,500 limit for 2026).</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            See the{' '}
            <a href="/blog/financial-order-of-operations/" className="text-indigo-600 font-semibold hover:underline">financial order of operations</a>{' '}
            for a step-by-step priority list.
          </p>
        </section>

        <section id="tips" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Tips to maximize the benefit</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• Update your percentage in January. A dollar amount left at the 2026 level falls $1,000 short of the 2027 limit.</li>
            <li>• Capture the full employer match before anything else.</li>
            <li>• Increase contributions after a raise so lifestyle doesn&apos;t inflate.</li>
            <li>• Don&apos;t front-load without checking your plan: if your employer matches per paycheck and has no year-end &quot;true-up,&quot; hitting the limit early can cost you match dollars.</li>
            <li>• Set your percentage to land on the limit: on a $100,000 salary, 24.5% of pay for 2026 and 25.5% for 2027.</li>
          </ul>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">FAQ: maxing out a 401(k)</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">Does the employer match count toward the $24,500 limit?</h3>
              <p className="text-lg text-slate-700">No. The $24,500 limit is for your own deferrals. Employer contributions count toward the separate $72,000 total limit for 2026 ($75,000 for 2027).</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">What if I have two jobs with two 401(k) plans?</h3>
              <p className="text-lg text-slate-700">The $24,500 employee deferral limit is per person, not per plan, so your combined deferrals across both plans can&apos;t exceed it. Each employer&apos;s match is separate.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Will maxing out lower my Social Security tax?</h3>
              <p className="text-lg text-slate-700">No. Traditional 401(k) deferrals are still subject to Social Security and Medicare tax.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Is it still worth it if I&apos;m in the 12% bracket?</h3>
              <p className="text-lg text-slate-700">Getting the employer match almost always is. Beyond the match, Roth contributions are often worth considering at low brackets, since the upfront tax saving is small.</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 italic">
            This article is educational and is not individualized financial or tax advice. Model your own numbers with the{' '}
            <a href="/salary-tax-estimator/" className="text-indigo-600 font-semibold hover:underline">salary tax estimator</a>.
          </p>
        </section>

        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• IRS Notice 2025-67, 2026 retirement plan limits: <a href="https://www.irs.gov/pub/irs-drop/n-25-67.pdf" className="text-indigo-600 font-semibold hover:underline">n-25-67.pdf</a></li>
            <li>• IRS Notice 2026-66, 2027 retirement plan limits: <a href="https://www.irs.gov/pub/irs-drop/n-26-66.pdf" className="text-indigo-600 font-semibold hover:underline">n-26-66.pdf</a></li>
            <li>• IRS, 401(k) limit increases to $25,500 for 2027: <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500" className="text-indigo-600 font-semibold hover:underline">irs.gov</a></li>
            <li>• IRS, 2026 tax brackets and standard deduction (Rev. Proc. 2025-32): <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" className="text-indigo-600 font-semibold hover:underline">rp-25-32.pdf</a></li>
            <li>• California Franchise Tax Board, 2026 tax rate schedules: <a href="https://www.ftb.ca.gov/forms/2026/2026-540-tax-rate-schedules.pdf" className="text-indigo-600 font-semibold hover:underline">2026 Form 540 schedules</a></li>
            <li>• Pennsylvania Department of Revenue, taxable compensation (retirement plan contributions): <a href="https://www.pa.gov/agencies/revenue/forms-and-publications/pa-personal-income-tax-guide/gross-compensation" className="text-indigo-600 font-semibold hover:underline">pa.gov</a></li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default MaxOut401kTakeHome2025;
