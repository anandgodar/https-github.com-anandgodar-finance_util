'use client';

import React from 'react';
import { ToolType } from '../../types';
import AdPlacement from '../AdPlacement';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const FIRECalculatorGuide2025: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>⏱️ 9 min read</span>
          <span>•</span>
          <span>🔥 Early Retirement</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          FIRE Calculator Guide: Find Your Early Retirement Number (2026)
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Your <strong>FIRE number</strong> (financial independence, retire early) is the portfolio that can cover your yearly
          spending. The common shortcut is 25 times spending. This guide shows where the 25 comes from, how the target changes
          with taxes, Social Security and a longer retirement, and how many years it takes at different savings rates.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Calculate Your FIRE Number
              </h3>
              <p className="text-sm text-slate-600">
                Enter savings, monthly contributions, yearly spending and a withdrawal rate. Use an after-inflation return (such as 5%), because the target stays in today&apos;s dollars.
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.FIRE_PLANNER)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use FIRE Calculator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('what-is-fire')} className="text-indigo-600 hover:underline">1. FIRE in one formula</button></li>
          <li><button onClick={() => scrollToSection('4-percent-rule')} className="text-indigo-600 hover:underline">2. Where 25x comes from</button></li>
          <li><button onClick={() => scrollToSection('fire-number')} className="text-indigo-600 hover:underline">3. Adjust for income, tax and inflation</button></li>
          <li><button onClick={() => scrollToSection('fire-types')} className="text-indigo-600 hover:underline">4. LeanFIRE vs. FatFIRE</button></li>
          <li><button onClick={() => scrollToSection('savings-rate')} className="text-indigo-600 hover:underline">5. Savings rate and years to FIRE</button></li>
          <li><button onClick={() => scrollToSection('strategies')} className="text-indigo-600 hover:underline">6. Which accounts to use (2026 and 2027 limits)</button></li>
          <li><button onClick={() => scrollToSection('examples')} className="text-indigo-600 hover:underline">7. Hypothetical examples</button></li>
          <li><button onClick={() => scrollToSection('health-insurance')} className="text-indigo-600 hover:underline">8. Health insurance before Medicare</button></li>
          <li><button onClick={() => scrollToSection('mistakes')} className="text-indigo-600 hover:underline">9. Common mistakes</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">10. Frequently Asked Questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">11. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="what-is-fire" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">FIRE in one formula</h2>
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white text-center">
            <p className="text-3xl font-black mb-2">FIRE Number = Annual Spending ÷ Withdrawal Rate</p>
            <p className="text-indigo-100 text-lg">At a 4% withdrawal rate that is spending × 25, because 1 ÷ 0.04 = 25</p>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Spend $36,000 a year and the target at 4% is $36,000 × 25 = <strong>$900,000</strong>. At a more cautious 3.5% it is
            $36,000 ÷ 0.035 = <strong>$1,028,571</strong>. The formula runs on spending, not income: every $1,000 of permanent
            yearly spending you cut lowers a 25x target by $25,000.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Start from 12 months of real spending taken from bank and card statements. Include the bills that do not arrive every
            month (insurance, car registration, repairs), remove costs that will end (commuting, retirement contributions), and
            add the ones that will start, above all health insurance before Medicare.
          </p>
        </section>

        <section id="4-percent-rule" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Where 25x comes from: the 4% rule</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Under the 4% rule you withdraw 4% of the starting balance in year one, then raise that dollar amount with inflation
            each year. On $1,000,000 that is $40,000, then $41,200 and $42,436 if inflation runs at 3%, whatever the market did.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The research behind it tested retirements of about 30 years. A person who stops work at 40 may need 50. The table shows
            what each rate means for $60,000 of yearly spending and what the published studies found.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Withdrawal rate</th>
                  <th className="text-left p-4 font-black text-slate-900">Multiple</th>
                  <th className="text-left p-4 font-black text-slate-900">Target for $60,000/yr</th>
                  <th className="text-left p-4 font-black text-slate-900">What the research found</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">3%</td>
                  <td className="p-4 text-slate-700">33.3x</td>
                  <td className="p-4 text-slate-700">$2,000,000</td>
                  <td className="p-4 text-slate-700">Bengen called 3% &quot;absolutely safe&quot; as far as history can show: no starting year from 1926 ran out in under 50 years</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">3.5%</td>
                  <td className="p-4 text-slate-700">28.6x</td>
                  <td className="p-4 text-slate-700">$1,714,286</td>
                  <td className="p-4 text-slate-700">Bengen said the 50-year result held up to about 3.5%. Morningstar&apos;s 2027 estimate for a 40-year retirement is also 3.5%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">4%</td>
                  <td className="p-4 text-slate-700">25x</td>
                  <td className="p-4 text-slate-700">$1,500,000</td>
                  <td className="p-4 text-slate-700">Bengen: no historical case ran out before 33 years. Trinity study: 95% of 30-year periods survived with 50% stocks and 50% bonds</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">5%</td>
                  <td className="p-4 text-slate-700">20x</td>
                  <td className="p-4 text-slate-700">$1,200,000</td>
                  <td className="p-4 text-slate-700">Bengen described 5% as risky</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-slate-500 p-4 italic">Bengen used U.S. returns from 1926; the Trinity study used 1926 to 1995. Neither is a guarantee about future returns.</p>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            For a traditional 30-year retirement 4% is a fair starting point. For 40 years or more, 3.5% has better support. See{' '}
            <a href="/blog/4-percent-rule-dead-safe-withdrawal-rates/" className="text-indigo-600 font-semibold hover:underline">whether the 4% rule still holds up</a>{' '}
            for the 2026 and 2027 updates.
          </p>
        </section>

        <section id="fire-number" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Adjust your number for income, tax and inflation</h2>
          <h3 className="text-2xl font-black text-slate-900 mt-8">Subtract income you can count on</h3>
          <p className="text-lg text-slate-700 leading-relaxed">
            Suppose you spend $64,000 a year, stop work at 62 and expect $24,000 a year of Social Security from 62. The
            portfolio only has to supply $40,000, so the 25x target is $1,000,000 instead of $1,600,000. If the benefit starts
            five years after you stop, add the gap: 5 × $24,000 = $120,000. Your own estimate is in your my Social Security
            account at ssa.gov.
          </p>
          <h3 className="text-2xl font-black text-slate-900 mt-8">Add the tax on withdrawals</h3>
          <p className="text-lg text-slate-700 leading-relaxed">
            The multiple works on what you withdraw, not on what you keep. Withdrawals from a traditional 401(k) or IRA are taxed
            as ordinary income, while qualified Roth withdrawals are not.
          </p>
          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-xl mt-6">
            <div className="text-indigo-900 font-semibold">
              <strong>Hypothetical example (2026 federal rules, single, age 60):</strong> you want $50,000 to spend, all from a
              traditional IRA. A $54,300 withdrawal minus the $16,100 standard deduction leaves $38,200 taxable. Tax is 10% of
              $12,400 plus 12% of $25,800, or $4,336, which leaves $49,964. The target becomes $54,300 × 25 =
              <strong> $1,357,500</strong>, not $1,250,000. State income tax would add to it.
            </div>
          </div>
          <h3 className="text-2xl font-black text-slate-900 mt-8">Keep everything in one kind of dollar</h3>
          <p className="text-lg text-slate-700 leading-relaxed">
            The simple way is to state the target in today&apos;s dollars and grow savings at a real (after-inflation) return. If
            you prefer future dollars, inflate the spending first: $60,000 growing at 3% for 15 years is about $93,500, so the
            25x target is about $2.34 million. Both describe the same goal. More on this in{' '}
            <a href="/blog/inflation-calculator-million-worth-retirement/" className="text-indigo-600 font-semibold hover:underline">what $1 million will be worth when you retire</a>.
          </p>
        </section>

        <section id="fire-types" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">LeanFIRE vs. FatFIRE: what each label costs</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            These are informal community terms with no agreed cutoff. This table uses $40,000 and $100,000 of yearly spending as round
            numbers. The last two columns assume you start from $0, save $60,000 at the end of each year and earn 5% after inflation.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Yearly spending</th>
                  <th className="text-left p-4 font-black text-slate-900">Target at 25x</th>
                  <th className="text-left p-4 font-black text-slate-900">Target at 30x</th>
                  <th className="text-left p-4 font-black text-slate-900">Years to 25x</th>
                  <th className="text-left p-4 font-black text-slate-900">Years to 30x</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">LeanFIRE, $40,000</td>
                  <td className="p-4 text-slate-700">$1,000,000</td>
                  <td className="p-4 text-slate-700">$1,200,000</td>
                  <td className="p-4 text-slate-700">12.4</td>
                  <td className="p-4 text-slate-700">14.2</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">FatFIRE, $100,000</td>
                  <td className="p-4 text-slate-700">$2,500,000</td>
                  <td className="p-4 text-slate-700">$3,000,000</td>
                  <td className="p-4 text-slate-700">23.1</td>
                  <td className="p-4 text-slate-700">25.7</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The lean target arrives about ten years sooner, but nearly all of a lean budget is essentials, so there is little to cut
            in a bad market. A larger budget takes longer and leaves room to trim. Our <a href="/early-retirement-fire-planner/" className="text-indigo-600 font-semibold hover:underline">FIRE planner</a> uses its own shorthand: it shows
            &quot;Lean&quot; as 70% of your target and does not try to judge your lifestyle.
          </p>
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl mt-6">
            <div className="text-emerald-900 font-semibold">
              <strong>Hypothetical middle path:</strong> a couple&apos;s floor budget is $40,000 and their ideal is $70,000. The 25x
              targets are $1,000,000 and $1,750,000. If they leave full-time work at $1,400,000, a 4% withdrawal gives $56,000.
              Adding $15,000 a year of part-time income brings them to $71,000, and they can fall back toward the floor if markets drop.
            </div>
          </div>
        </section>

        <section id="savings-rate" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Savings rate and years to FIRE</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Your savings rate sets the timeline from both ends: a higher rate adds more each year and also means you live on less, which
            shrinks the target. Income drops out of the math.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Share of take-home pay saved</th>
                  <th className="text-left p-4 font-black text-slate-900">Years to 25x (4%)</th>
                  <th className="text-left p-4 font-black text-slate-900">Years to 28.6x (3.5%)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">10%</td>
                  <td className="p-4 text-slate-700">51</td>
                  <td className="p-4 text-slate-700">54</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">20%</td>
                  <td className="p-4 text-slate-700">37</td>
                  <td className="p-4 text-slate-700">39</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">30%</td>
                  <td className="p-4 text-slate-700">28</td>
                  <td className="p-4 text-slate-700">30</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">40%</td>
                  <td className="p-4 text-slate-700">22</td>
                  <td className="p-4 text-slate-700">23</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">50%</td>
                  <td className="p-4 text-slate-700">17</td>
                  <td className="p-4 text-slate-700">18</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">65%</td>
                  <td className="p-4 text-slate-700">10.5</td>
                  <td className="p-4 text-slate-700">12</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">75%</td>
                  <td className="p-4 text-slate-700">7</td>
                  <td className="p-4 text-slate-700">8</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-slate-500 p-4 italic">Our calculation: start from $0, invest at the end of each year, 5% return after inflation, spending in retirement equal to spending now.</p>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Going from 20% to 50% cuts the wait from about 37 years to 17. The return matters too: at 4% after inflation instead of 5%,
            a 20% saver needs about 41 years.
          </p>
        </section>

        <section id="strategies" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Which accounts to use, and how to reach them early</h2>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Account</th>
                  <th className="text-left p-4 font-black text-slate-900">2026 limit</th>
                  <th className="text-left p-4 font-black text-slate-900">2027 limit</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">401(k), 403(b), most 457 plans</td>
                  <td className="p-4 text-slate-700">$24,500 (+$8,000 at 50 and over, or +$11,250 at 60 to 63)</td>
                  <td className="p-4 text-slate-700">$25,500 (+$8,500, or +$11,750 at 60 to 63)</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Traditional and Roth IRA combined</td>
                  <td className="p-4 text-slate-700">$7,500 (+$1,100 at 50 and over)</td>
                  <td className="p-4 text-slate-700">$7,500 (+$1,100)</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">HSA</td>
                  <td className="p-4 text-slate-700">$4,400 self-only, $8,750 family (+$1,000 at 55 and over)</td>
                  <td className="p-4 text-slate-700">$4,500 self-only, $9,000 family (+$1,000)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Since January 2026, bronze and catastrophic plans that are available on an ACA marketplace count as HSA-eligible, which
            matters for early retirees who buy their own coverage.
          </p>
          <h3 className="text-2xl font-black text-slate-900 mt-8">Getting at the money before 59½</h3>
          <p className="text-lg text-slate-700 leading-relaxed">
            Most retirement accounts add a 10% tax to withdrawals before 59½. The main ways around it for early retirees:
          </p>
          <ul className="list-disc list-inside space-y-2 text-lg text-slate-700">
            <li><strong>Taxable brokerage account:</strong> no age rule. You owe tax on gains and dividends.</li>
            <li><strong>Roth IRA contributions:</strong> the amounts you put in directly can come out at any time without tax or penalty. Earnings are different.</li>
            <li><strong>Leaving a job at 55 or later:</strong> withdrawals from that employer&apos;s plan avoid the 10% tax. The exception does not cover IRAs, so think before you roll the plan over.</li>
            <li><strong>Substantially equal periodic payments:</strong> a fixed series based on life expectancy, allowed from IRAs and from plans of a former employer.</li>
            <li><strong>Roth conversions:</strong> move traditional money to a Roth IRA, pay income tax that year, and wait five years before spending the converted amount to avoid the 10% tax.</li>
          </ul>
        </section>

        <section id="examples" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Hypothetical FIRE Examples</h2>

          <p className="text-lg text-slate-700 leading-relaxed">
            These are made-up households. Each assumes a <strong>5% return after inflation</strong>, savings invested at the end of each year, and after-tax income, so the target stays in today&apos;s dollars.
          </p>

          <div className="space-y-6 mt-6">
            <div className="bg-indigo-50 border-2 border-indigo-200 rounded-xl p-6">
              <h3 className="font-bold text-indigo-900 text-xl mb-4">Example 1: Lean FIRE</h3>
              <div className="space-y-2 text-indigo-800">
                <p><strong>Annual Expenses:</strong> $30,000</p>
                <p><strong>FIRE Number:</strong> $750,000 (30k × 25)</p>
                <p><strong>Current Savings:</strong> $150,000</p>
                <p><strong>Monthly Savings:</strong> $3,000 (60% savings rate on $5,000/month after-tax income)</p>
                <p><strong>Time to FIRE:</strong> ~11 years (assuming 5% real returns)</p>
                
              </div>
            </div>

            <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
              <h3 className="font-bold text-purple-900 text-xl mb-4">Example 2: Regular FIRE</h3>
              <div className="space-y-2 text-purple-800">
                <p><strong>Annual Expenses:</strong> $60,000</p>
                <p><strong>FIRE Number:</strong> $1,500,000 (60k × 25)</p>
                <p><strong>Current Savings:</strong> $300,000</p>
                <p><strong>Monthly Savings:</strong> $5,000 (50% savings rate on $10,000/month after-tax income)</p>
                <p><strong>Time to FIRE:</strong> ~12 years (assuming 5% real returns)</p>
                
              </div>
            </div>

            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-6">
              <h3 className="font-bold text-emerald-900 text-xl mb-4">Example 3: Fat FIRE</h3>
              <div className="space-y-2 text-emerald-800">
                <p><strong>Annual Expenses:</strong> $150,000</p>
                <p><strong>FIRE Number:</strong> $3,750,000 (150k × 25)</p>
                <p><strong>Current Savings:</strong> $750,000</p>
                <p><strong>Monthly Savings:</strong> $12,500 (50% savings rate on $25,000/month after-tax income)</p>
                <p><strong>Time to FIRE:</strong> ~12 years (assuming 5% real returns)</p>
                
              </div>
            </div>
          </div>
        </section>

        <section id="health-insurance" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Health insurance before Medicare</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            If you retire before 65 you will probably buy your own coverage on the ACA marketplace, where the premium tax credit depends on
            household income. The enhanced credits ended after 2025, so the cutoff at <strong>400% of the federal poverty
            level</strong> applies again. One dollar over the line and the whole credit is gone.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Coverage year</th>
                  <th className="text-left p-4 font-black text-slate-900">Single person</th>
                  <th className="text-left p-4 font-black text-slate-900">Family of four</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">2026 (2025 guidelines)</td>
                  <td className="p-4 text-slate-700">$62,600</td>
                  <td className="p-4 text-slate-700">$128,600</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">2027 (2026 guidelines)</td>
                  <td className="p-4 text-slate-700">$63,840</td>
                  <td className="p-4 text-slate-700">$132,000</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-slate-500 p-4 italic">400% of the poverty guideline for the 48 contiguous states. Alaska and Hawaii are higher.</p>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            In early retirement your income is largely what you choose to realize: traditional withdrawals, Roth conversions and
            capital gains all count, while Roth contributions and cash do not. Estimate your credit with the{' '}
            <a href="/aca-health-insurance-subsidy-calculator/" className="text-indigo-600 font-semibold hover:underline">ACA subsidy calculator</a>{' '}
            before you decide how much to withdraw or convert.
          </p>
        </section>

        <section id="mistakes" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Common mistakes</h2>

          <ul className="list-disc list-inside space-y-2 text-slate-700 mt-4">
            <li><strong>Using today&apos;s budget instead of retirement spending:</strong> Commuting may drop, but healthcare, travel and home repairs often rise.</li>
            <li><strong>Mixing nominal and real returns:</strong> If your FIRE number is in today&apos;s dollars, use an inflation-adjusted return (for example 5%), not a nominal 10%.</li>
            <li><strong>Ignoring taxes on withdrawals:</strong> Traditional 401(k) and IRA withdrawals are taxed as ordinary income, so $40,000 of spending may need a larger gross withdrawal.</li>
            <li><strong>Forgetting the early-withdrawal gap:</strong> Money you cannot reach before 59½ does not pay for years 45 to 59. Plan the bridge using the list above.</li>
            <li><strong>Counting home equity:</strong> The house you live in does not pay bills unless you plan to sell or downsize.</li>
            <li><strong>Treating the result as exact:</strong> A few years of poor returns right after you retire can change the outcome. Re-run the numbers yearly.</li>
          </ul>

          <p className="text-lg text-slate-700 leading-relaxed">
            To compare projected balances in a 401(k), traditional IRA and Roth IRA, try the{' '}
            <a href="/retirement-account-optimizer/" className="text-indigo-600 font-semibold hover:underline">retirement account optimizer</a>.
          </p>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Is the 4% rule safe for early retirement?</h3>
              <p className="text-slate-700">
                It was built on 30-year retirements. For 40 to 50 years, a rate near 3.5% has more support: Bengen&apos;s data lasted at least 50 years at up to about 3.5%, and Morningstar&apos;s 2027 estimate for a 40-year horizon is 3.5%.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Do retirement accounts count toward my FIRE number?</h3>
              <p className="text-slate-700">
                Yes. 401(k)s, IRAs, HSAs and brokerage accounts all count. Traditional balances carry a future tax bill, and you need a plan for reaching them before 59½.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Should I include my mortgage payment?</h3>
              <p className="text-slate-700">
                Only for the years you will still pay it. If the loan ends soon after you retire, set aside the remaining balance as a separate lump sum and leave the payment out of the 25x.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Can I reach FIRE on a normal salary?</h3>
              <p className="text-slate-700">
                It is slower, but the table above depends on the share you save, not the salary. If full FIRE looks out of reach,{' '}
                <a href="/blog/coast-fire-how-to-retire-early/" className="text-indigo-600 font-semibold hover:underline">Coast FIRE</a>{' '}
                is a smaller milestone: enough invested that growth alone may reach the target by a normal retirement age.
              </p>
            </div>
          </div>
        </section>

        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li><a href="https://www.financialplanningassociation.org/sites/default/files/2021-04/MAR04%20Determining%20Withdrawal%20Rates%20Using%20Historical%20Data.pdf" className="text-indigo-600 hover:underline">Bengen, &quot;Determining Withdrawal Rates Using Historical Data&quot;</a> (Journal of Financial Planning, 1994; 2004 reprint)</li>
            <li><a href="https://www.aaii.com/journal/article/will-your-savings-last-what-the-withdrawal-rate-studies-show" className="text-indigo-600 hover:underline">AAII Journal, &quot;Will Your Savings Last?&quot;</a>, which reviews the 1998 study by Cooley, Hubbard and Walz (the Trinity study)</li>
            <li><a href="https://www.morningstar.com/retirement/morningstars-safe-withdrawal-rate-went-up-should-you-change-your-retirement-spending" className="text-indigo-600 hover:underline">Morningstar, safe withdrawal rate for 2027</a> (30-year and 40-year horizons)</li>
            <li><a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" className="text-indigo-600 hover:underline">IRS, 2026 401(k) and IRA limits</a> (Notice 2025-67)</li>
            <li><a href="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500" className="text-indigo-600 hover:underline">IRS, 2027 401(k) and IRA limits</a> (Notice 2026-66)</li>
            <li><a href="https://www.irs.gov/pub/irs-drop/rp-26-24.pdf" className="text-indigo-600 hover:underline">IRS Rev. Proc. 2026-24, 2027 HSA limits</a>, and <a href="https://www.irs.gov/pub/irs-drop/rp-25-19.pdf" className="text-indigo-600 hover:underline">IRS Rev. Proc. 2025-19, 2026 HSA limits</a></li>
            <li><a href="https://www.irs.gov/pub/irs-drop/n-26-05.pdf" className="text-indigo-600 hover:underline">IRS Notice 2026-5</a> (bronze and catastrophic plans and HSAs)</li>
            <li><a href="https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-exceptions-to-tax-on-early-distributions" className="text-indigo-600 hover:underline">IRS, exceptions to the 10% early distribution tax</a> and <a href="https://www.irs.gov/taxtopics/tc558" className="text-indigo-600 hover:underline">IRS Topic 558, early distributions from plans other than IRAs</a></li>
            <li><a href="https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill" className="text-indigo-600 hover:underline">IRS, 2026 tax brackets and standard deduction</a> (Rev. Proc. 2025-32)</li>
            <li><a href="https://www.govinfo.gov/content/pkg/FR-2025-01-17/html/2025-01377.htm" className="text-indigo-600 hover:underline">HHS 2025 poverty guidelines</a> and <a href="https://www.govinfo.gov/content/pkg/FR-2026-01-15/html/2026-00755.htm" className="text-indigo-600 hover:underline">HHS 2026 poverty guidelines</a></li>
          </ul>
          <p className="text-sm text-slate-500 italic">
            This guide is educational and not individualized financial, tax, or investment advice.
          </p>
        </section>

        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-black mb-4">Calculate Your FIRE Number</h2>
          <p className="text-xl mb-6 text-indigo-100">
            Try a 3.5% and a 4% withdrawal rate, and see how the target and the age change.
          </p>
          <button
            onClick={() => onNavigate?.(ToolType.FIRE_PLANNER)}
            className="bg-white text-indigo-600 font-bold py-4 px-8 rounded-xl hover:bg-indigo-50 transition text-lg"
          >
            Use FIRE Calculator →
          </button>
        </section>

        {/* Ad Placement */}
        <div className="my-12">
          <AdPlacement size="responsive" position="middle" lazy={true} />
        </div>

      </article>
    </div>
  );
};

export default FIRECalculatorGuide2025;
