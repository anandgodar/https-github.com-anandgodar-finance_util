import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const InflationMillionWorth2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>📉 Inflation</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          What $1 Million Will Be Worth When You Retire: Inflation Table and Formula
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          At 3% inflation, $1,000,000 in 25 years buys what about $478,000 buys today. That is close to what happened: $1,000,000 in November 2026 bought about what $528,000 did in November 2001.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Project a balance in today&apos;s dollars</h3>
              <p className="text-sm text-slate-600">
                The Wealth Projector shows the future balance and, at the inflation rate you enter, what it is worth in today&apos;s dollars.
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.INVESTMENT_CALC)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Wealth Projector →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('erosion')} className="text-indigo-600 hover:underline">1. How inflation erodes wealth</button></li>
          <li><button onClick={() => scrollToSection('formula')} className="text-indigo-600 hover:underline">2. The formula behind any inflation calculator</button></li>
          <li><button onClick={() => scrollToSection('example')} className="text-indigo-600 hover:underline">3. $1 million example</button></li>
          <li><button onClick={() => scrollToSection('target')} className="text-indigo-600 hover:underline">4. Setting an inflation-adjusted retirement target</button></li>
          <li><button onClick={() => scrollToSection('real')} className="text-indigo-600 hover:underline">5. Nominal vs. real projections</button></li>
          <li><button onClick={() => scrollToSection('protect')} className="text-indigo-600 hover:underline">6. Protecting purchasing power</button></li>
          <li><button onClick={() => scrollToSection('mistakes')} className="text-indigo-600 hover:underline">7. Common mistakes</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">8. Frequently asked questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">9. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="erosion" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Inflation is a slow leak</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            
            The quick shortcut is the <strong>Rule of 72</strong>: divide 72 by the inflation rate to estimate how many
            years it takes prices to double (and a dollar&apos;s buying power to halve). At 2% that&apos;s about 36 years; at
            3%, 24 years; at 4%, just 18 years. The rate you plug in matters, so here is what U.S. prices did, measured by the Consumer Price Index (CPI-U) to November 2026:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Period to November 2026</th>
                  <th className="text-left p-4 font-black text-slate-900">Average inflation per year</th>
                  <th className="text-left p-4 font-black text-slate-900">What $1,000,000 now bought at the start</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Last 10 years (from 2016)</td>
                  <td className="p-4 text-slate-700">3.4%</td>
                  <td className="p-4 text-slate-700">$718,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Last 20 years (from 2006)</td>
                  <td className="p-4 text-slate-700">2.6%</td>
                  <td className="p-4 text-slate-700">$600,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Last 25 years (from 2001)</td>
                  <td className="p-4 text-slate-700">2.6%</td>
                  <td className="p-4 text-slate-700">$528,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Last 30 years (from 1996)</td>
                  <td className="p-4 text-slate-700">2.5%</td>
                  <td className="p-4 text-slate-700">$472,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Last 40 years (from 1986)</td>
                  <td className="p-4 text-slate-700">2.8%</td>
                  <td className="p-4 text-slate-700">$329,000</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-slate-500 p-4 italic">Our calculation from the BLS index: 336.040 in November 2026, against 241.353, 201.5, 177.4, 158.6 and 110.4.</p>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Prices rose 3.7% over the 12 months to November 2026, and 9.1% over the 12 months to June 2022. The Federal Reserve aims
            for 2% over the longer run, but on a different index (personal consumption expenditures). A base case of 2.5% to 3% matches
            the long record; 3.5% to 4% is a fair stress test.
          </p>
        </section>

        <section id="formula" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The formula behind any inflation calculator</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Converting a future amount into today&apos;s dollars takes one line of math:
          </p>
          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-xl mt-6">
            <div className="text-indigo-900 font-semibold">
              💡 <strong>Today&apos;s value = Future amount ÷ (1 + inflation rate)<sup>years</sup></strong>
              <ul className="mt-2 space-y-1 text-sm">
                <li>• Going the other way: Future cost = Today&apos;s cost × (1 + inflation rate)<sup>years</sup></li>
                <li>• Real (after-inflation) return ≈ (1 + nominal return) ÷ (1 + inflation) − 1</li>
                <li>• Example: a 7% nominal return with 3% inflation is a real return of about 3.9%</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="example" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What $1 million might feel like</h2>
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <p className="text-lg text-slate-700">
              At 3% inflation for 25 years, $1,000,000 is worth about $478,000 in today&apos;s dollars.
            </p>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Here is the same $1,000,000 at different inflation rates and horizons, expressed in today&apos;s purchasing power:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Years until you spend it</th>
                  <th className="text-left p-4 font-black text-slate-900">2% inflation</th>
                  <th className="text-left p-4 font-black text-slate-900">3% inflation</th>
                  <th className="text-left p-4 font-black text-slate-900">4% inflation</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">10 years</td>
                  <td className="p-4 text-slate-700">$820,000</td>
                  <td className="p-4 text-slate-700">$744,000</td>
                  <td className="p-4 text-slate-700">$676,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">20 years</td>
                  <td className="p-4 text-slate-700">$673,000</td>
                  <td className="p-4 text-slate-700">$554,000</td>
                  <td className="p-4 text-slate-700">$456,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">25 years</td>
                  <td className="p-4 text-slate-700">$610,000</td>
                  <td className="p-4 text-slate-700">$478,000</td>
                  <td className="p-4 text-slate-700">$375,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">30 years</td>
                  <td className="p-4 text-slate-700">$552,000</td>
                  <td className="p-4 text-slate-700">$412,000</td>
                  <td className="p-4 text-slate-700">$308,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl mt-6">
            <div className="text-emerald-900 font-semibold">
              📊 <strong>What it means for income:</strong> with the common 4% starting-withdrawal guideline, $1,000,000
              supports about $40,000 in the first year of retirement. If that retirement starts 25 years from now and
              inflation averages 3%, that $40,000 buys roughly what <strong>$19,100</strong> buys today.
            </div>
          </div>
        </section>

        <section id="target" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Setting an inflation-adjusted retirement target</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Rather than picking a round number, work from spending:
          </p>
          <div className="space-y-6 mt-6">
            <div className="bg-white border-2 border-indigo-200 rounded-xl p-6">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">1</div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">Estimate spending in today&apos;s dollars</h3>
                  <p className="text-slate-700">Hypothetical example: a 40-year-old wants $60,000 a year of spending power, in today&apos;s dollars, starting at 65.</p>
                </div>
              </div>
            </div>
            <div className="bg-white border-2 border-indigo-200 rounded-xl p-6">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">2</div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">Inflate it to your start date</h3>
                  <p className="text-slate-700">$60,000 × 1.03<sup>25</sup> ≈ $125,600 a year in future dollars (assuming 3% inflation).</p>
                </div>
              </div>
            </div>
            <div className="bg-white border-2 border-indigo-200 rounded-xl p-6">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg">3</div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">Apply a withdrawal rate</h3>
                  <p className="text-slate-700">At 4%: $125,600 ÷ 0.04 ≈ $3.14 million in future dollars, the same as $1.5 million in today&apos;s dollars.</p>
                </div>
              </div>
            </div>
            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-6">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-lg">4</div>
                <div>
                  <h3 className="font-bold text-emerald-900 text-lg mb-2">Subtract other income</h3>
                  <p className="text-emerald-800">Social Security rises with prices each year (3.6% for 2027), so your expected benefit, in today&apos;s dollars on your SSA statement, reduces how much the portfolio must cover.</p>
                </div>
              </div>
            </div>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The 4% figure comes from William Bengen&apos;s 1994 research on 30-year retirements. A longer retirement needs a lower rate. See{' '}
            <a href="/blog/4-percent-rule-dead-safe-withdrawal-rates/" className="text-indigo-600 font-semibold hover:underline">is the 4% rule dead?</a>{' '}
            and{' '}
            <a href="/blog/fire-calculator-guide-2025/" className="text-indigo-600 font-semibold hover:underline">how to calculate your FIRE number</a>.
          </p>
        </section>

        <section id="real" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Nominal vs. real projections: a worked example</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Most investment calculators show <strong>nominal</strong> balances, the number that will appear on a future statement.
          </p>
          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-xl mt-6">
            <div className="text-indigo-900 font-semibold">
              💡 <strong>Hypothetical example:</strong> $500,000 invested today, no further contributions, 7% average
              nominal return, 3% average inflation, 25 years.
              <ul className="mt-2 space-y-1 text-sm">
                <li>• Nominal balance: $500,000 × 1.07<sup>25</sup> ≈ $2.71 million</li>
                <li>• In today&apos;s dollars: $2.71 million ÷ 1.03<sup>25</sup> ≈ $1.30 million</li>
                <li>• Same answer, computed with the ~3.9% real return directly</li>
              </ul>
            </div>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Both figures are right. The first is what the account will say, the second is what it will buy. Compare a projection to a goal only when both are in the same kind of dollar. Taxes add another layer: withdrawals from pre-tax accounts are
            taxed as income, so a $2.71 million Traditional 401(k) balance is worth less to you than the same balance in
            a Roth.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>When this doesn&apos;t apply cleanly:</strong> fixed obligations such as a fixed-rate mortgage don&apos;t
            rise with inflation, so a paid-down mortgage can make retirement cheaper in real terms. On the other hand, a
            pension without cost-of-living adjustments loses buying power every year, so it should be discounted when
            you count it toward your target.
          </p>
        </section>

        <section id="protect" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Protecting purchasing power</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            What has helped, and what adjusts by design: </p>
          <ul className="space-y-3 text-slate-700">
            <li>• <strong>Growth assets:</strong> From 1928 to 2025 the S&amp;P 500 returned about 10.0% a year with dividends, about 6.8% after inflation, with large losses along the way. Ten-year Treasuries returned about 1.5% after inflation.</li>
            <li>• <strong>Inflation-linked bonds:</strong> Treasury Inflation-Protected Securities (TIPS) and Series I savings bonds adjust with consumer prices.</li>
            <li>• <strong>Delaying Social Security:</strong> A larger inflation-adjusted benefit acts like an inflation-protected annuity.</li>
            <li>• <strong>Plan in real terms:</strong> Enter an after-inflation return (about 3.9% for a 7% return and 3% inflation) in our{' '}<a href="/early-retirement-fire-planner/" className="text-indigo-600 font-semibold hover:underline">FIRE planner</a>{' '}or any other calculator, and the result comes out in today&apos;s dollars.</li>
          </ul>
        </section>

        <section id="mistakes" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Common mistakes</h2>
          <ul className="space-y-3 text-slate-700">
            <li>• <strong>Mixing nominal and real numbers.</strong> Pair a nominal return with nominal goals, or a real return with today&apos;s-dollar goals.</li>
            <li>• <strong>Assuming inflation stops at retirement.</strong> A 30-year retirement needs rising withdrawals.</li>
            <li>• <strong>Using one national average for every expense.</strong> Healthcare and housing costs can rise at different rates than overall CPI.</li>
            <li>• <strong>Holding too much cash long-term.</strong> Cash is useful for emergencies, but a savings yield below inflation loses purchasing power.</li>
          </ul>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">What inflation rate should I use for retirement planning?</h3>
              <p className="text-slate-700">
                Consumer prices rose 2.5% to 2.8% a year over the last 20, 25, 30 and 40 years, and 3.4% over the last 10. Test 2.5% or 3% as a base and 4% as a stress case.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Is $1 million enough to retire?</h3>
              <p className="text-slate-700">
                It depends on your spending, other income, and timeline. At a 4% withdrawal rate it supports about
                $40,000 a year to start, before taxes. The average retired worker&apos;s Social Security benefit adds about $26,000 a year in 2027 ($2,170 a month).
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">How much do I need to match $1 million of today&apos;s buying power in 30 years?</h3>
              <p className="text-slate-700">
                At 3% average inflation, about $2.43 million ($1,000,000 × 1.03<sup>30</sup>).
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Where does official inflation data come from?</h3>
              <p className="text-slate-700">
                The Bureau of Labor Statistics publishes the Consumer Price Index every month. The headline number is CPI-U. Social Security raises use a close relative, CPI-W, which covers wage earners.
              </p>
            </div>
          </div>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li><a href="https://www.bls.gov/news.release/archives/cpi_12102026.htm" className="text-indigo-600 hover:underline">BLS, Consumer Price Index for November 2026</a></li>
            <li><a href="https://www.bls.gov/cpi/tables/supplemental-files/historical-cpi-u-202412.pdf" className="text-indigo-600 hover:underline">BLS, historical CPI-U index</a> and <a href="https://www.bls.gov/regions/mid-atlantic/data/consumerpriceindexhistorical_us_table.htm" className="text-indigo-600 hover:underline">2016 to 2026 table</a></li>
            <li><a href="https://www.federalreserve.gov/faqs/economy_14400.htm" className="text-indigo-600 hover:underline">Federal Reserve, why it aims for 2% inflation</a></li>
            <li><a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" className="text-indigo-600 hover:underline">Social Security Administration, 2027 cost-of-living adjustment</a></li>
            <li><a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html" className="text-indigo-600 hover:underline">Aswath Damodaran, NYU Stern: annual returns on stocks, bonds and bills</a> (averages are our calculation)</li>
            <li><a href="https://www.financialplanningassociation.org/sites/default/files/2021-04/MAR04%20Determining%20Withdrawal%20Rates%20Using%20Historical%20Data.pdf" className="text-indigo-600 hover:underline">Bengen, &quot;Determining Withdrawal Rates Using Historical Data&quot;</a> (Journal of Financial Planning, 1994; 2004 reprint)</li>
          </ul>
          <p className="text-sm text-slate-500 italic">
            This article is educational and is not individualized financial advice. All examples are hypothetical and use assumed rates.
          </p>
        </section>
      </article>
    </div>
  );
};

export default InflationMillionWorth2026;
