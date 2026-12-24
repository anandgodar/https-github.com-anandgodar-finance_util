import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const CoastFireGuide2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>🌊 Coast FIRE</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Coast FIRE: How to &quot;Retire&quot; at 30 Without Stopping Work Completely
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Coast FIRE means you invest aggressively early, then let compounding carry you to retirement while you work in
          lower-stress roles. You stop saving, but your portfolio keeps growing. Here is the formula, a table of coast
          targets by age, and the risks that are easy to overlook.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">See your Coast FIRE number</h3>
              <p className="text-sm text-slate-600">
                The FIRE Planner shows the amount you need today to coast to 65. It uses an after-inflation return, set to 5% unless you change it.
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.FIRE_PLANNER)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use FIRE Planner →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('definition')} className="text-indigo-600 hover:underline">1. What Coast FIRE means</button></li>
          <li><button onClick={() => scrollToSection('math')} className="text-indigo-600 hover:underline">2. The math behind coasting</button></li>
          <li><button onClick={() => scrollToSection('table')} className="text-indigo-600 hover:underline">3. Coast targets by age</button></li>
          <li><button onClick={() => scrollToSection('timeline')} className="text-indigo-600 hover:underline">4. Example timeline</button></li>
          <li><button onClick={() => scrollToSection('risks')} className="text-indigo-600 hover:underline">5. Risks and when it doesn&apos;t fit</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">6. Frequently asked questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">7. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="definition" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Coast FIRE is about timing</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            You save hard early, then stop adding money and let growth do the rest.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Coast FIRE is a milestone, not a full retirement. Once you reach it, your existing investments are projected to
            grow into your full{' '}
            <a href="/blog/fire-calculator-guide-2025/" className="text-indigo-600 font-semibold hover:underline">FI number</a>{' '}
            by a traditional retirement age, even if you never add another dollar. You still need to earn enough to pay
            your current bills, but you no longer need to earn enough to save on top of them. That freedom is what lets some
            people switch to part-time work, a lower-paying career they enjoy, or longer breaks between jobs.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Milestone</th>
                  <th className="text-left p-4 font-black text-slate-900">What it means</th>
                  <th className="text-left p-4 font-black text-slate-900">Still need a paycheck?</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Coast FIRE</td>
                  <td className="p-4 text-slate-700">Investments can grow to your FI number by your target age with no new contributions</td>
                  <td className="p-4 font-bold text-slate-900">Yes, enough to cover living costs</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Full FIRE</td>
                  <td className="p-4 text-slate-700">Portfolio is already about 25x annual spending</td>
                  <td className="p-4 font-bold text-slate-900">No, withdrawals can cover spending</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="math" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How the math works</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            One formula does the work. It takes your final target and discounts it back to today.
          </p>
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white text-center">
            <p className="text-3xl font-black mb-2">Coast Number = FI Number ÷ (1 + r)<sup>years</sup></p>
            <p className="text-indigo-100 text-lg">r = expected annual return after inflation; years = time until you plan to retire</p>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Use a <strong>real</strong> (inflation-adjusted) return if your FI number is in today&apos;s dollars. This is the
            easiest mistake to make in Coast FIRE math: a 10% return set against a target in today&apos;s money makes the coast number look far too small. From 1928 to 2025 the S&amp;P 500 returned about 10.0% a year with dividends. Consumer prices rose about 3.0% a year, which leaves about 6.8% after inflation for a portfolio held entirely in stocks. Ten-year Treasuries returned about 4.5%, or 1.5% after inflation. A mix of the two lands lower than stocks alone, which is why the table below uses 4% to 6%.
          </p>
          <h3 className="text-2xl font-black text-slate-900 mt-8">Four steps to your coast number</h3>
          <ol className="list-decimal list-inside space-y-2 text-lg text-slate-700">
            <li>Estimate your annual retirement spending in today&apos;s dollars.</li>
            <li>Turn it into an FI number, for example spending × 25 at a 4% withdrawal rate.</li>
            <li>Pick a retirement age and count the years between now and then.</li>
            <li>Divide the FI number by (1 + real return) raised to that number of years, then compare the result with what you have invested today.</li>
          </ol>
        </section>

        <section id="table" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Coast targets by age</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The table shows how much you would need invested today to reach a <strong>$1.5 million FI number (in today&apos;s
            dollars) at age 65</strong>, assuming no further contributions and a steady real return. These are hypothetical
            projections, not predictions.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Current age</th>
                  <th className="text-left p-4 font-black text-slate-900">4% real</th>
                  <th className="text-left p-4 font-black text-slate-900">5% real</th>
                  <th className="text-left p-4 font-black text-slate-900">6% real</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">25</td>
                  <td className="p-4 text-slate-700">$312,434</td>
                  <td className="p-4 text-slate-700">$213,069</td>
                  <td className="p-4 text-slate-700">$145,833</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">30</td>
                  <td className="p-4 text-slate-700">$380,123</td>
                  <td className="p-4 text-slate-700">$271,935</td>
                  <td className="p-4 text-slate-700">$195,158</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">35</td>
                  <td className="p-4 text-slate-700">$462,478</td>
                  <td className="p-4 text-slate-700">$347,066</td>
                  <td className="p-4 text-slate-700">$261,165</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">40</td>
                  <td className="p-4 text-slate-700">$562,675</td>
                  <td className="p-4 text-slate-700">$442,954</td>
                  <td className="p-4 text-slate-700">$349,498</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">45</td>
                  <td className="p-4 text-slate-700">$684,580</td>
                  <td className="p-4 text-slate-700">$565,334</td>
                  <td className="p-4 text-slate-700">$467,707</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Waiting ten years, from 25 to 35, raises the 5% coast number by about 63%. The return assumption matters just as much: at 30, the gap between 4% and 6% is nearly $185,000. Our post on the{' '}
            <a href="/blog/cost-of-waiting-compound-interest/" className="text-indigo-600 font-semibold hover:underline">cost of waiting to invest</a>{' '}
            explores the same effect.
          </p>
        </section>

        <section id="timeline" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Example timeline</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Is $200,000 at age 30 enough to coast to $1.5 million by 60? Only if you earn about 7% after inflation, slightly better than the all-stock record above: that grows to about $1.52 million. At 5% it reaches about $864,000 in today&apos;s dollars, and the coast number is about $347,000.
          </p>
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl">
            <p className="text-emerald-900 font-semibold text-lg">
              📊 <strong>Hypothetical example:</strong> A 32-year-old has $150,000 invested and an FI target of $1.2 million
              (today&apos;s dollars) at 65. At a 5% real return, today&apos;s coast number is $1,200,000 ÷ 1.05<sup>33</sup> ≈
              <strong> $239,800</strong>, so they are not there yet. If they keep investing $15,000 a year, after 8 years
              (age 40) their balance is about $364,900, while the coast number for the remaining 25 years has risen to about
              $354,400. At that point they could, in theory, stop contributing and let the portfolio grow to roughly
              $1.2 million by 65.
            </p>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Run your own version in the{' '}
            <a href="/early-retirement-fire-planner/" className="text-indigo-600 font-semibold hover:underline">FIRE planner</a>. It assumes you coast to 65.
          </p>
        </section>

        <section id="risks" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Risks and when Coast FIRE doesn&apos;t fit</h2>
          <ul className="list-disc list-inside space-y-2 text-lg text-slate-700">
            <li><strong>Return risk:</strong> Coasting relies on decades of growth. A weak decade near the end can leave you short, so many people keep making small contributions as a buffer.</li>
            <li><strong>Lifestyle creep:</strong> If your spending rises, your FI number rises with it and the coast number you hit is no longer enough.</li>
            <li><strong>Lower income, fewer benefits:</strong> Part-time or lower-paid work may mean losing an employer 401(k) match or employer health coverage. Marketplace premium credits stop at 400% of the poverty level ($63,840 for a single person for 2027 coverage). Estimate yours with our{' '}
              <a href="/aca-health-insurance-subsidy-calculator/" className="text-indigo-600 font-semibold hover:underline">ACA subsidy calculator</a>.</li>
            <li><strong>Social Security effects:</strong> Your benefit is based on your highest 35 years of indexed earnings, so years of lower pay can reduce it.</li>
            <li><strong>No emergency cushion:</strong> Coasting with no cash reserve can force you to sell investments in a downturn. Keep an emergency fund separate from the coast portfolio.</li>
          </ul>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently asked questions</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Do I stop investing completely once I hit Coast FIRE?</h3>
              <p className="text-slate-700">
                You can, but you don&apos;t have to. Small contributions, at least enough to get any employer match, give you a margin against below-average returns.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">What return should I assume?</h3>
              <p className="text-slate-700">
                Test 4%, 5% and 6% after inflation. If the plan only works at the highest rate, treat it as unfinished.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Does money in a 401(k) count?</h3>
              <p className="text-slate-700">
                Yes. Retirement accounts are often the main coast portfolio because they are meant for later life anyway.
                Remember that traditional balances will be taxed when withdrawn.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Is Coast FIRE the same as Barista FIRE?</h3>
              <p className="text-slate-700">
                They overlap. Both are informal community terms. Coast FIRE usually means you don&apos;t touch the portfolio
                until retirement age; Barista FIRE usually means you withdraw some money now and cover the rest with
                part-time income.
              </p>
            </div>
          </div>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li><a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html" className="text-indigo-600 hover:underline">Aswath Damodaran, NYU Stern: annual returns on stocks, bonds and bills</a> (averages are our calculation)</li>
            <li><a href="https://www.bls.gov/cpi/tables/supplemental-files/historical-cpi-u-202412.pdf" className="text-indigo-600 hover:underline">BLS, historical CPI-U index</a> and <a href="https://www.bls.gov/regions/mid-atlantic/data/consumerpriceindexhistorical_us_table.htm" className="text-indigo-600 hover:underline">2016 to 2026 table</a></li>
            <li><a href="https://www.ssa.gov/oact/cola/Benefits.html" className="text-indigo-600 hover:underline">Social Security Administration, how benefit amounts are figured</a> (35 years of earnings)</li>
            <li><a href="https://www.govinfo.gov/content/pkg/FR-2026-01-15/html/2026-00755.htm" className="text-indigo-600 hover:underline">HHS 2026 poverty guidelines</a></li>
          </ul>
          <p className="text-sm text-slate-500 italic">
            This article is educational and not individualized financial or investment advice.
          </p>
        </section>
      </article>
    </div>
  );
};

export default CoastFireGuide2026;
