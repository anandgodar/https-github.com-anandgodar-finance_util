import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const RaiseWorthMoving2025: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>🚚 Relocation</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Is a $10,000 Raise Worth Moving For? The Real Cost of Relocation
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          A $10,000 raise is worth roughly $6,000 to $8,000 after tax if you stay put, and far less if it takes you into a state with an income tax. This guide works out <strong>what the raise really nets</strong>, what higher prices do to it, and how long the move takes to pay for itself.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Model your new net income</h3>
              <p className="text-sm text-slate-600">
                Run your current salary and state, then the new salary and state, and compare the two take-home figures.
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
          <li><button onClick={() => scrollToSection('net-pay')} className="text-indigo-600 hover:underline">1. What a $10k raise really nets</button></li>
          <li><button onClick={() => scrollToSection('example')} className="text-indigo-600 hover:underline">2. Worked example: Texas to California</button></li>
          <li><button onClick={() => scrollToSection('living-costs')} className="text-indigo-600 hover:underline">3. How to compare prices between cities</button></li>
          <li><button onClick={() => scrollToSection('budget')} className="text-indigo-600 hover:underline">4. Price your own budget</button></li>
          <li><button onClick={() => scrollToSection('relocation-costs')} className="text-indigo-600 hover:underline">5. One-time costs and how moving help is taxed</button></li>
          <li><button onClick={() => scrollToSection('payback')} className="text-indigo-600 hover:underline">6. Moving-cost payback period</button></li>
          <li><button onClick={() => scrollToSection('decision')} className="text-indigo-600 hover:underline">7. A short checklist</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">8. FAQ</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">9. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="net-pay" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What a $10,000 raise really nets</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            What you keep depends on your <strong>marginal rate</strong>, the tax on your next dollar. Here is the extra take-home from a $10,000 raise for a single filer in 2026 who stays in the same state, takes the standard deduction and has no pre-tax deductions:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Salary before the raise</th>
                  <th className="text-left p-4 font-black text-slate-900">Texas or Florida</th>
                  <th className="text-left p-4 font-black text-slate-900">California</th>
                  <th className="text-left p-4 font-black text-slate-900">New York State</th>
                  <th className="text-left p-4 font-black text-slate-900">New Jersey</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$50,000</td>
                  <td className="p-4 text-slate-700">$8,035</td>
                  <td className="p-4 text-slate-700">$7,305</td>
                  <td className="p-4 text-slate-700">$7,452</td>
                  <td className="p-4 text-slate-700">$7,441</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$75,000</td>
                  <td className="p-4 text-slate-700">$7,035</td>
                  <td className="p-4 text-slate-700">$6,054</td>
                  <td className="p-4 text-slate-700">$6,452</td>
                  <td className="p-4 text-slate-700">$6,364</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$100,000</td>
                  <td className="p-4 text-slate-700">$7,035</td>
                  <td className="p-4 text-slate-700">$5,975</td>
                  <td className="p-4 text-slate-700">$6,445</td>
                  <td className="p-4 text-slate-700">$6,356</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$150,000</td>
                  <td className="p-4 text-slate-700">$6,835</td>
                  <td className="p-4 text-slate-700">$5,775</td>
                  <td className="p-4 text-slate-700">$6,245</td>
                  <td className="p-4 text-slate-700">$6,156</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600">
            Federal income tax, Social Security, Medicare, state income tax and state payroll deductions. New York figures leave out New York City tax.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The bigger trap is moving <strong>into</strong> a state with an income tax. That state taxes your whole salary, not just the raise. So compare total take-home pay in the old place with total take-home pay in the new one.
          </p>
        </section>

        <section id="example" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Worked example: Texas to California</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Hypothetical: a single worker earns $75,000 in Texas and is offered $85,000 in California. 2026 figures, standard deduction, no pre-tax deductions.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Annual</th>
                  <th className="text-left p-4 font-black text-slate-900">Current job, Texas</th>
                  <th className="text-left p-4 font-black text-slate-900">New job, California</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Salary</td>
                  <td className="p-4 text-slate-700">$75,000</td>
                  <td className="p-4 text-slate-700">$85,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Federal income tax</td>
                  <td className="p-4 text-slate-700">$7,670</td>
                  <td className="p-4 text-slate-700">$9,870</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">FICA (7.65%)</td>
                  <td className="p-4 text-slate-700">$5,738</td>
                  <td className="p-4 text-slate-700">$6,503</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">State income tax</td>
                  <td className="p-4 text-slate-700">$0</td>
                  <td className="p-4 text-slate-700">$3,674</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">State Disability Insurance (1.3%)</td>
                  <td className="p-4 text-slate-700">$0</td>
                  <td className="p-4 text-slate-700">$1,105</td>
                </tr>
                <tr className="border-t border-slate-100 bg-emerald-50">
                  <td className="p-4 font-bold text-indigo-600">Take-home pay</td>
                  <td className="p-4 font-bold text-slate-900">$61,593</td>
                  <td className="p-4 font-bold text-slate-900">$63,849</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• The $10,000 raise adds <strong>$2,256</strong> a year to take-home pay, or $188 a month.</li>
            <li>• The same raise without leaving Texas would add <strong>$7,035</strong>.</li>
            <li>• If rent goes up by $400 a month ($4,800 a year), the move leaves this worker <strong>$2,544 a year worse off</strong>.</li>
            <li>• Just to match the Texas take-home, the California salary has to be about <strong>$81,200</strong>, before any difference in prices.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            To match $75,000 in Texas on taxes alone, a single filer needs about $80,900 in New York State (more in New York City) and $79,900 in New Jersey. Run your own pair of states through the <a href="/salary-tax-estimator/" className="text-indigo-600 font-semibold hover:underline">salary tax estimator</a>, one state at a time.
          </p>
        </section>

        <section id="living-costs" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How to compare prices between cities</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Many cost-of-living calculators don&apos;t say where their index comes from. A public one does: the Bureau of Economic Analysis&apos;s <strong>regional price parities</strong>. They compare the price of the same goods, services and rents across places, with the U.S. average set to 100. The 2025 figures came out in December 2026.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Place</th>
                  <th className="text-left p-4 font-black text-slate-900">2025 price level</th>
                  <th className="text-left p-4 font-black text-slate-900">Place</th>
                  <th className="text-left p-4 font-black text-slate-900">2025 price level</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">San Francisco metro</td>
                  <td className="p-4 text-slate-700">116.5</td>
                  <td className="p-4 text-slate-700">Tampa metro</td>
                  <td className="p-4 text-slate-700">103.4</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">New York City metro</td>
                  <td className="p-4 text-slate-700">113.8</td>
                  <td className="p-4 text-slate-700">Dallas metro</td>
                  <td className="p-4 text-slate-700">102.7</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Miami metro</td>
                  <td className="p-4 text-slate-700">112.3</td>
                  <td className="p-4 text-slate-700">Houston metro</td>
                  <td className="p-4 text-slate-700">98.9</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Los Angeles metro</td>
                  <td className="p-4 text-slate-700">111.4</td>
                  <td className="p-4 text-slate-700">Austin metro</td>
                  <td className="p-4 text-slate-700">97.3</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            To compare two places, divide one number by the other. Dallas to Los Angeles is 111.4 ÷ 102.7 = 1.085, so an average basket costs about 8.5% more. The worker above, moving from Dallas to Los Angeles, would need about 8.5% more <em>take-home</em> pay to stand still: $61,593 × 1.085 = about $66,800. The $85,000 offer brings $63,849.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The Consumer Price Index is a different tool. It tracks how prices change over time in one place. It does not tell you whether one city is cheaper than another.
          </p>
        </section>

        <section id="budget" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Price your own budget</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            An index describes an average household. Your rent and commute can move the answer a lot, so price the big lines yourself and use the index only for the small ones. Hypothetical renter whose index comparison says the new city costs 25% more:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Monthly cost</th>
                  <th className="text-left p-4 font-black text-slate-900">Current city</th>
                  <th className="text-left p-4 font-black text-slate-900">New city</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Rent</td>
                  <td className="p-4 text-slate-700">$1,600</td>
                  <td className="p-4 text-slate-700">$2,400</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Utilities</td>
                  <td className="p-4 text-slate-700">$200</td>
                  <td className="p-4 text-slate-700">$220</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Groceries</td>
                  <td className="p-4 text-slate-700">$550</td>
                  <td className="p-4 text-slate-700">$620</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Transportation (sells car, uses transit)</td>
                  <td className="p-4 text-slate-700">$450</td>
                  <td className="p-4 text-slate-700">$250</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Healthcare</td>
                  <td className="p-4 text-slate-700">$300</td>
                  <td className="p-4 text-slate-700">$320</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Everything else</td>
                  <td className="p-4 text-slate-700">$900</td>
                  <td className="p-4 text-slate-700">$1,000</td>
                </tr>
                <tr className="border-t border-slate-100 bg-emerald-50">
                  <td className="p-4 font-bold text-indigo-600">Total</td>
                  <td className="p-4 font-bold text-slate-900">$4,000</td>
                  <td className="p-4 font-bold text-slate-900">$4,810</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Their spending rises $810 a month, or 20%, because the car goes. Extra spending comes out of after-tax pay, so covering $9,720 a year takes more than $9,720 of salary. If 30% of each extra dollar goes to tax, it takes about $9,720 ÷ 0.70 = <strong>$13,900</strong>.
          </p>
        </section>

        <section id="relocation-costs" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">One-time costs and how moving help is taxed</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Get real quotes for these before you accept, because they vary too much for an average to help:
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• Movers or truck rental, travel, and any overlap in rent</li>
            <li>• Lease-break fee, or selling costs if you own</li>
            <li>• Security deposit and setup costs in the new place</li>
            <li>• New license and registration, and a new auto insurance quote for the new ZIP code</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            Most employees cannot deduct moving expenses, and employer relocation money is taxable wages. The 2025 tax law made that permanent, with exceptions for active-duty military moving under orders and some intelligence community employees. In the 22% bracket, a $5,000 relocation payment leaves about <strong>$3,518</strong> after federal income tax and FICA, and less with state tax. Ask whether the employer &quot;grosses up&quot; the payment to cover the tax.
          </p>
        </section>

        <section id="payback" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Moving-cost payback period</h2>
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <p className="text-slate-800 font-mono">Payback (years) = one-time moving costs ÷ yearly gain after tax and higher living costs</p>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            In the Texas-to-California example, if rent stayed the same and the move cost $6,000, payback takes $6,000 ÷ $2,256 = <strong>2.7 years</strong>. With rent $400 a month higher there is no payback: the yearly gain is negative, and the case has to rest on career growth or quality of life.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Add to the yearly gain anything else the offer changes: a bigger 401(k) match, cheaper health insurance, stock. For a couple, run the household, including whether a partner&apos;s job moves too.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            A mid-year move usually means part-year resident returns in both states. Our <a href="/blog/mid-year-move-part-year-resident-tax-guide-2026/" className="text-indigo-600 font-semibold hover:underline">part-year resident tax guide</a> explains how that works. If you would keep working remotely for the same employer, check <a href="/blog/remote-work-taxes-reciprocity-convenience-rule/" className="text-indigo-600 font-semibold hover:underline">which state can tax your wages</a> first.
          </p>
        </section>

        <section id="decision" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">A short checklist</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• Is total take-home in the new state higher, not just the salary?</li>
            <li>• Is it still higher after you price rent, transport and insurance there?</li>
            <li>• Will you stay longer than the payback period?</li>
            <li>• Can you negotiate the salary up to the break-even figure, or get moving costs grossed up?</li>
            <li>• Would you want this job at the same pay? If yes, the money only has to break even.</li>
          </ul>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">How much of a raise do I need to justify moving?</h3>
              <p className="text-lg text-slate-700">Enough that take-home pay minus the new city&apos;s higher costs leaves you ahead each year, and pays back the move before you expect to leave. For a single filer going from $75,000 in Texas to California, about $6,200 of extra salary covers the state tax alone.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Will a raise push all my income into a higher bracket?</h3>
              <p className="text-lg text-slate-700">No. Only the dollars above a threshold are taxed at the higher rate. A raise in the same state does not lower your take-home pay through the brackets.</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900">Is moving to a no-income-tax state always better?</h3>
            <p className="text-lg text-slate-700">Not always. Miami&apos;s price level is close to New York City&apos;s, for example. Our <a href="/blog/moving-to-florida-sunshine-tax-savings/" className="text-indigo-600 font-semibold hover:underline">Florida move tax guide</a> weighs both sides.</p>
          </div>
          <p className="text-sm text-slate-600">
            This article is educational and is not individualized financial or tax advice.
          </p>
        </section>

        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• IRS, 2026 tax brackets and standard deduction (Rev. Proc. 2025-32): <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" className="text-indigo-600 font-semibold hover:underline">rp-25-32.pdf</a></li>
            <li>• Social Security Administration, 2026 and 2027 taxable maximum: <a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" className="text-indigo-600 font-semibold hover:underline">2027 COLA fact sheet</a></li>
            <li>• California Franchise Tax Board, 2026 tax rate schedules: <a href="https://www.ftb.ca.gov/forms/2026/2026-540-tax-rate-schedules.pdf" className="text-indigo-600 font-semibold hover:underline">2026 Form 540 schedules</a></li>
            <li>• California EDD, SDI rates for 2026 and 2027: <a href="https://edd.ca.gov/en/Payroll_taxes/Rates_and_withholding" className="text-indigo-600 font-semibold hover:underline">edd.ca.gov rates and withholding</a></li>
            <li>• U.S. Bureau of Economic Analysis, 2025 regional price parities: <a href="https://www.bea.gov/news/2026/real-personal-consumption-expenditures-state-and-real-personal-income-state-2025" className="text-indigo-600 font-semibold hover:underline">BEA release, Dec 10, 2026</a></li>
            <li>• BEA metro-area price parities, 2025, via the St. Louis Fed: <a href="https://fred.stlouisfed.org/release/tables?eid=233895&rid=403" className="text-indigo-600 font-semibold hover:underline">FRED release table</a></li>
            <li>• IRS Publication 15-B, moving expense reimbursements: <a href="https://www.irs.gov/publications/p15b" className="text-indigo-600 font-semibold hover:underline">irs.gov/publications/p15b</a></li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default RaiseWorthMoving2025;
