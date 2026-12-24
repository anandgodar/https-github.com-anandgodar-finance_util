'use client';

import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const NetWorthPercentileByAge2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>💎 Net Worth</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Net Worth Percentile by Age: New 2025 Federal Reserve Numbers
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Half of US families aged 35 to 44 have less than $155,600. For under 35 the midpoint is $33,000, lower than three years ago. These figures come from the Federal Reserve survey released in October 2026. Below: the full table, how to find your place in it, and why owning or renting changes the comparison more than age does.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Get your own number first</h3>
              <p className="text-sm text-slate-600">Enter what you own and what you owe, then come back and find your row in the table.</p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.NET_WORTH)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Net Worth Calculator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('the-table')} className="text-indigo-600 hover:underline">1. Net worth by age: 2025 Federal Reserve data</button></li>
          <li><button onClick={() => scrollToSection('changes')} className="text-indigo-600 hover:underline">2. What changed since the 2022 survey</button></li>
          <li><button onClick={() => scrollToSection('the-real-split')} className="text-indigo-600 hover:underline">3. The bigger gap: homeowners and renters</button></li>
          <li><button onClick={() => scrollToSection('your-number')} className="text-indigo-600 hover:underline">4. Work out your own number</button></li>
          <li><button onClick={() => scrollToSection('adjusted')} className="text-indigo-600 hover:underline">5. What the headline number hides</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">6. FAQ</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">7. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="the-table" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Net worth by age: 2025 Federal Reserve data</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The table below uses the <strong>2025 Survey of Consumer Finances</strong>, which the Federal Reserve published on October 9, 2026. It is the standard source for US household wealth and runs every three years, so these are the newest official figures. Pages still quoting $39,000 for under 35 or $410,000 for ages 65 to 74 are using the old 2022 survey.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Age</th>
                  <th className="p-4 font-black text-slate-900">25th percentile</th>
                  <th className="p-4 font-black text-slate-900">Median (50th)</th>
                  <th className="p-4 font-black text-slate-900">75th percentile</th>
                  <th className="p-4 font-black text-slate-900">90th percentile</th>
                  <th className="p-4 font-black text-slate-900">Average</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Under 35</td>
                  <td className="p-4 text-slate-700">$3,100</td>
                  <td className="p-4 text-slate-700"><strong>$33,000</strong></td>
                  <td className="p-4 text-slate-700">$145,000</td>
                  <td className="p-4 text-slate-700">$351,000</td>
                  <td className="p-4 text-slate-700">$135,400</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">35 to 44</td>
                  <td className="p-4 text-slate-700">$18,000</td>
                  <td className="p-4 text-slate-700"><strong>$155,600</strong></td>
                  <td className="p-4 text-slate-700">$468,000</td>
                  <td className="p-4 text-slate-700">$1.23 million</td>
                  <td className="p-4 text-slate-700">$681,900</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">45 to 54</td>
                  <td className="p-4 text-slate-700">$54,700</td>
                  <td className="p-4 text-slate-700"><strong>$253,700</strong></td>
                  <td className="p-4 text-slate-700">$942,000</td>
                  <td className="p-4 text-slate-700">$2.56 million</td>
                  <td className="p-4 text-slate-700">$1,244,500</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">55 to 64</td>
                  <td className="p-4 text-slate-700">$71,800</td>
                  <td className="p-4 text-slate-700"><strong>$411,900</strong></td>
                  <td className="p-4 text-slate-700">$1.42 million</td>
                  <td className="p-4 text-slate-700">$3.46 million</td>
                  <td className="p-4 text-slate-700">$1,878,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">65 to 74</td>
                  <td className="p-4 text-slate-700">$118,000</td>
                  <td className="p-4 text-slate-700"><strong>$431,300</strong></td>
                  <td className="p-4 text-slate-700">$1.31 million</td>
                  <td className="p-4 text-slate-700">$3.66 million</td>
                  <td className="p-4 text-slate-700">$1,897,600</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">75 and older</td>
                  <td className="p-4 text-slate-700">$144,000</td>
                  <td className="p-4 text-slate-700"><strong>$504,900</strong></td>
                  <td className="p-4 text-slate-700">$1.42 million</td>
                  <td className="p-4 text-slate-700">$4.19 million</td>
                  <td className="p-4 text-slate-700">$1,962,200</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">All ages</td>
                  <td className="p-4 text-slate-700">$28,000</td>
                  <td className="p-4 text-slate-700"><strong>$215,900</strong></td>
                  <td className="p-4 text-slate-700">$813,000</td>
                  <td className="p-4 text-slate-700">$2.54 million</td>
                  <td className="p-4 text-slate-700">$1,241,500</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">Medians and averages: Federal Reserve report, Table 2. The Fed&apos;s report does not print the 25th, 75th and 90th percentiles by age. Those columns are independent calculations from the Fed&apos;s public data file, rounded; we compared four published versions and they agreed to within about 1%.</p>
          <p className="text-lg text-slate-700 leading-relaxed">
            To place yourself, find your age row and see which two columns your number falls between. A 40-year-old with $250,000 is above the median ($155,600) and below the 75th percentile ($468,000), so in the third quarter of families in that band, counting from the bottom. Going finer than that from published tables is guesswork.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Three things to know before you compare. The figures are per <strong>family</strong>, not per person. Age is that of one &quot;reference person&quot; in the family. And the average sits far above the median because a small number of very wealthy families pull it up, so the median is the fairer yardstick.
          </p>
        </section>

        <section id="changes" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What changed since the 2022 survey</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Measured in 2025 dollars, the overall median rose only 2% in three years. The age groups moved in different directions:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Age</th>
                  <th className="p-4 font-black text-slate-900">2022 median (in 2025 dollars)</th>
                  <th className="p-4 font-black text-slate-900">2025 median</th>
                  <th className="p-4 font-black text-slate-900">Change</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Under 35</td>
                  <td className="p-4 text-slate-700">$42,700</td>
                  <td className="p-4 text-slate-700">$33,000</td>
                  <td className="p-4 text-slate-700">-23%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">35 to 44</td>
                  <td className="p-4 text-slate-700">$148,400</td>
                  <td className="p-4 text-slate-700">$155,600</td>
                  <td className="p-4 text-slate-700">+5%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">45 to 54</td>
                  <td className="p-4 text-slate-700">$270,600</td>
                  <td className="p-4 text-slate-700">$253,700</td>
                  <td className="p-4 text-slate-700">-6%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">55 to 64</td>
                  <td className="p-4 text-slate-700">$398,900</td>
                  <td className="p-4 text-slate-700">$411,900</td>
                  <td className="p-4 text-slate-700">+3%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">65 to 74</td>
                  <td className="p-4 text-slate-700">$448,600</td>
                  <td className="p-4 text-slate-700">$431,300</td>
                  <td className="p-4 text-slate-700">-4%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">75 and older</td>
                  <td className="p-4 text-slate-700">$367,300</td>
                  <td className="p-4 text-slate-700">$504,900</td>
                  <td className="p-4 text-slate-700">+37%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            In 2022 the median peaked at 65 to 74 and then fell. In 2025 the oldest group is the highest. The survey interviewed 4,367 families, so a single age band rests on a few hundred households and some of these swings are sampling noise.
          </p>
        </section>

        <section id="the-real-split" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The bigger gap: homeowners and renters</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The same Fed table splits families by housing status, and that gap is far wider than any gap between ages. In 2025 the median homeowner family had <strong>$458,900</strong>; the median family that rents or otherwise does not own had <strong>$10,600</strong>. That is about 43 times as much, up from about 38 times in 2022.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Family</th>
                  <th className="p-4 font-black text-slate-900">2022 median (2025 dollars)</th>
                  <th className="p-4 font-black text-slate-900">2025 median</th>
                  <th className="p-4 font-black text-slate-900">2025 average</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Homeowner</td>
                  <td className="p-4 text-slate-700">$433,600</td>
                  <td className="p-4 text-slate-700">$458,900</td>
                  <td className="p-4 text-slate-700">$1,812,900</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Renter or other</td>
                  <td className="p-4 text-slate-700">$11,400</td>
                  <td className="p-4 text-slate-700">$10,600</td>
                  <td className="p-4 text-slate-700">$153,500</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            This does not show that buying a home creates that much wealth. Owners tend to be older, and people with savings are the ones able to buy. What it does show is that an age-only table blends two very different groups. About 65.6% of families owned their home in 2025, and the median owner had $230,000 of home equity after mortgage debt. If you rent, the blended median contains a lot of home equity you do not have.
          </p>
        </section>

        <section id="your-number" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Work out your own number</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Net worth is everything you own minus everything you owe on one date. These choices match how the survey counts:
          </p>
          <ul className="list-disc list-inside space-y-2 text-lg text-slate-700">
            <li><strong>Home:</strong> list what it would sell for today as an asset and the full mortgage balance as a debt. Do not list the equity and the mortgage together, which counts the loan twice.</li>
            <li><strong>Retirement accounts:</strong> count the full 401(k) and IRA balance. Future Social Security and a traditional pension paid as income are not counted.</li>
            <li><strong>Vehicles:</strong> resale value, not what you paid.</li>
            <li><strong>Debts:</strong> today&apos;s payoff balance, including car loans, student loans, buy now pay later plans and money owed to the IRS.</li>
            <li><strong>Furniture, clothes, electronics:</strong> leave them out unless there is a real resale market.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Example (hypothetical):</strong> a couple in their late thirties.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">They own</th>
                  <th className="p-4 font-black text-slate-900"></th>
                  <th className="p-4 font-black text-slate-900">They owe</th>
                  <th className="p-4 font-black text-slate-900"></th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Checking and savings</td>
                  <td className="p-4 text-slate-700">$18,000</td>
                  <td className="p-4 text-slate-700">Mortgage</td>
                  <td className="p-4 text-slate-700">$290,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">401(k) balances</td>
                  <td className="p-4 text-slate-700">$145,000</td>
                  <td className="p-4 text-slate-700">Student loans</td>
                  <td className="p-4 text-slate-700">$28,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Roth IRAs</td>
                  <td className="p-4 text-slate-700">$32,000</td>
                  <td className="p-4 text-slate-700">Car loan</td>
                  <td className="p-4 text-slate-700">$12,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Brokerage account</td>
                  <td className="p-4 text-slate-700">$20,000</td>
                  <td className="p-4 text-slate-700">Credit card</td>
                  <td className="p-4 text-slate-700">$3,500</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Home (sale value)</td>
                  <td className="p-4 text-slate-700">$400,000</td>
                  <td className="p-4 text-slate-700"></td>
                  <td className="p-4 text-slate-700"></td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Car (resale value)</td>
                  <td className="p-4 text-slate-700">$15,000</td>
                  <td className="p-4 text-slate-700"></td>
                  <td className="p-4 text-slate-700"></td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50 font-bold">
                  <td className="p-4 text-slate-900">Total</td>
                  <td className="p-4 text-slate-900">$630,000</td>
                  <td className="p-4 text-slate-900">Total</td>
                  <td className="p-4 text-slate-900">$333,500</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Net worth: $630,000 - $333,500 = <strong>$296,500</strong>. In the 35 to 44 row that is above the median and below the 75th percentile.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            In our calculator, put 401(k) and IRA balances under marketable securities and enter the <em>full</em> home value in the real estate box, because the mortgage is subtracted separately.
          </p>
        </section>

        <section id="adjusted" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What the headline number hides</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Two families can share a percentile and be in very different positions. These checks take five minutes:
          </p>
          <ul className="list-disc list-inside space-y-2 text-lg text-slate-700">
            <li><strong>Tax on pre-tax accounts.</strong> A traditional 401(k) is taxed when withdrawn. If the couple assume 22%, their $145,000 carries about $31,900 of future tax.</li>
            <li><strong>Cost of selling the home.</strong> At an assumed 6%, selling a $400,000 home costs about $24,000.</li>
            <li><strong>What you could spend.</strong> Taking both off, $296,500 becomes about <strong>$240,600</strong>. The survey does not make this adjustment, so use the headline number for the percentile and this one for planning.</li>
            <li><strong>How much is reachable.</strong> A renter with $250,000 in savings and a brokerage account can reach nearly all of it within days. An owner with $200,000 of home equity and $50,000 in a 401(k) has the same net worth and almost nothing available without borrowing, selling or an early withdrawal.</li>
          </ul>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">FAQ: net worth percentiles</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">What net worth puts me in the top 10% for my age?</h3>
              <p className="text-slate-700">In the 2025 data, roughly $351,000 under 35, $1.23 million at 35 to 44, $2.56 million at 45 to 54, $3.46 million at 55 to 64 and $3.66 million at 65 to 74. Those cut-offs include home equity and retirement accounts.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Is there newer data than 2025?</h3>
              <p className="text-slate-700">Not from this survey. It has run every three years, so the next wave would normally cover 2028. Anyone showing a &quot;2026&quot; or &quot;2027&quot; percentile is adjusting or relabelling these numbers.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Should I include home equity?</h3>
              <p className="text-slate-700">Yes, if you want to compare with this table, because the survey includes it. Then look at the total without it as a second number.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Does the Net Worth Calculator show my percentile?</h3>
              <p className="text-slate-700">No. It totals your assets and debts and shows the share of assets that is liquid and your debt-to-asset ratio. Take the net worth figure back to the table above.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Is a negative net worth unusual for a young family?</h3>
              <p className="text-slate-700">No. A quarter of families under 35 had about $3,100 or less in 2025. Student loans and a car loan are often larger than early savings.</p>
            </div>
          </div>
          <p className="text-sm text-slate-500">This article is educational and is not individualized financial advice.</p>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li>Federal Reserve, <a href="https://www.federalreserve.gov/publications/files/scf26.pdf" className="text-indigo-600 font-semibold hover:underline">Changes in U.S. Family Finances from 2022 to 2025</a> (October 2026), Table 2 for medians and averages by age and housing status</li>
            <li>Federal Reserve, <a href="https://www.federalreserve.gov/econres/scfindex.htm" className="text-indigo-600 font-semibold hover:underline">Survey of Consumer Finances data page</a></li>
            <li>Federal Reserve, <a href="https://www.federalreserve.gov/newsevents/pressreleases/other20261009a.htm" className="text-indigo-600 font-semibold hover:underline">press release, October 9, 2026</a></li>
            <li>Percentiles by age from the public file: <a href="https://ofdollarsanddata.com/average-net-worth-by-age/" className="text-indigo-600 font-semibold hover:underline">Of Dollars And Data</a> (independent calculation, not a Federal Reserve table)</li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default NetWorthPercentileByAge2026;
