import React from 'react';

const InvestmentAcademy: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-700 pb-24">
      <header className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
        <p className="text-sm text-slate-500 mb-3">Updated December 2026</p>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight">
          Fund <span className="text-indigo-600">Academy</span>: Index Funds, ETFs, Active Funds and REITs
        </h1>
        <p className="text-slate-600 text-lg mt-4 leading-relaxed">
          Four ways to own a lot of investments in one purchase. This page shows what each one costs, how it is taxed and
          how it has done, then puts them together in a simple portfolio.
        </p>
      </header>

      <article className="space-y-12">
        <section id="compare" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The four types side by side</h2>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900"></th>
                  <th className="p-4 font-black text-slate-900">Index mutual fund</th>
                  <th className="p-4 font-black text-slate-900">Index ETF</th>
                  <th className="p-4 font-black text-slate-900">Active mutual fund</th>
                  <th className="p-4 font-black text-slate-900">REIT or REIT fund</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">What it does</td>
                  <td className="p-4 text-slate-700">Holds everything in an index</td>
                  <td className="p-4 text-slate-700">Same, but trades like a stock</td>
                  <td className="p-4 text-slate-700">A manager picks the holdings</td>
                  <td className="p-4 text-slate-700">Owns income-producing property</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">When you can trade</td>
                  <td className="p-4 text-slate-700">Once a day, at the closing value</td>
                  <td className="p-4 text-slate-700">Any time the market is open</td>
                  <td className="p-4 text-slate-700">Once a day, at the closing value</td>
                  <td className="p-4 text-slate-700">Any time, if listed</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Average yearly fee, 2025</td>
                  <td className="p-4 text-slate-700">0.05%</td>
                  <td className="p-4 text-slate-700">0.14%</td>
                  <td className="p-4 text-slate-700">0.64% (US stock funds)</td>
                  <td className="p-4 text-slate-700">Varies; one large index fund charges 0.13%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Tax in a regular account</td>
                  <td className="p-4 text-slate-700">Some capital gains payouts</td>
                  <td className="p-4 text-slate-700">Usually fewer payouts</td>
                  <td className="p-4 text-slate-700">Often the most payouts</td>
                  <td className="p-4 text-slate-700">Dividends mostly taxed as ordinary income</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Smallest purchase</td>
                  <td className="p-4 text-slate-700">Some funds set a minimum</td>
                  <td className="p-4 text-slate-700">One share, or less at many brokers</td>
                  <td className="p-4 text-slate-700">Often a minimum</td>
                  <td className="p-4 text-slate-700">One share</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">Fees: Investment Company Institute, asset-weighted averages for stock funds in 2025. Inside a 401(k) or IRA the tax row does not matter.</p>
        </section>

        <section id="types" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What each one is for, with real fees</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-2xl font-black text-slate-900">⚓ Index funds</h3>
              <p className="text-slate-700 leading-relaxed">An index fund buys what is in a published list, such as the S&P 500, and does not try to beat it. You get the market return minus a very small fee.</p>
              <div className="overflow-x-auto"><table className="w-full text-left text-sm">
                <tbody>
                  <tr className="border-t border-slate-100"><td className="py-2 pr-2 text-slate-700">Fidelity Total Market Index (FSKAX)</td><td className="py-2 font-bold text-slate-900 text-right">0.015%</td></tr>
                  <tr className="border-t border-slate-100"><td className="py-2 pr-2 text-slate-700">Schwab S&P 500 Index (SWPPX)</td><td className="py-2 font-bold text-slate-900 text-right">0.02%</td></tr>
                  <tr className="border-t border-slate-100"><td className="py-2 pr-2 text-slate-700">Vanguard 500 Index Admiral (VFIAX)</td><td className="py-2 font-bold text-slate-900 text-right">0.04%</td></tr>
                </tbody>
              </table></div>
              <p className="text-sm text-slate-600 leading-relaxed"><strong>Watch for:</strong> two funds that track nearly the same index. An S&P 500 fund plus a total market fund is mostly the same stocks twice.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-2xl font-black text-slate-900">⚡ ETFs</h3>
              <p className="text-slate-700 leading-relaxed">An exchange-traded fund is a wrapper. Most track an index, some are actively managed. The way ETFs swap shares with large traders means they usually pay out fewer taxable gains than a mutual fund holding the same stocks.</p>
              <div className="overflow-x-auto"><table className="w-full text-left text-sm">
                <tbody>
                  <tr className="border-t border-slate-100"><td className="py-2 pr-2 text-slate-700">Vanguard Growth (VUG)</td><td className="py-2 font-bold text-slate-900 text-right">0.03%</td></tr>
                  <tr className="border-t border-slate-100"><td className="py-2 pr-2 text-slate-700">SPDR S&P 500 (SPY)</td><td className="py-2 font-bold text-slate-900 text-right">0.0945%</td></tr>
                  <tr className="border-t border-slate-100"><td className="py-2 pr-2 text-slate-700">Invesco QQQ, Nasdaq-100 (QQQ)</td><td className="py-2 font-bold text-slate-900 text-right">0.18%</td></tr>
                </tbody>
              </table></div>
              <p className="text-sm text-slate-600 leading-relaxed"><strong>Watch for:</strong> narrow funds. QQQ and VUG lean heavily on large technology companies, so they are not a replacement for a broad fund.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-2xl font-black text-slate-900">🧠 Active mutual funds</h3>
              <p className="text-slate-700 leading-relaxed">A manager chooses stocks and charges for it. Over the 15 years to June 30, 2026, 90% of US large-company funds did worse than the S&P 500. The idea that managers do better in less-watched areas does not hold up either: 91% of small-company funds and 85% of emerging market funds trailed their index.</p>
              <div className="overflow-x-auto"><table className="w-full text-left text-sm">
                <tbody>
                  <tr className="border-t border-slate-100"><td className="py-2 pr-2 text-slate-700">Growth Fund of America A (AGTHX)</td><td className="py-2 font-bold text-slate-900 text-right">0.58%</td></tr>
                  <tr className="border-t border-slate-100"><td className="py-2 pr-2 text-slate-700">Fidelity Contrafund (FCNTX)</td><td className="py-2 font-bold text-slate-900 text-right">0.74%</td></tr>
                </tbody>
              </table></div>
              <p className="text-sm text-slate-600 leading-relaxed"><strong>Watch for:</strong> sales charges. AGTHX class A can also cost up to 5.75% when you buy, on top of the yearly fee.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-2xl font-black text-slate-900">🏢 REITs</h3>
              <p className="text-slate-700 leading-relaxed">A real estate investment trust owns or finances property and must pay out at least 90% of its taxable income. You can buy one company or a fund that holds many.</p>
              <div className="overflow-x-auto"><table className="w-full text-left text-sm">
                <tbody>
                  <tr className="border-t border-slate-100"><td className="py-2 pr-2 text-slate-700">Vanguard Real Estate ETF (VNQ), many REITs</td><td className="py-2 font-bold text-slate-900 text-right">0.13%</td></tr>
                  <tr className="border-t border-slate-100"><td className="py-2 pr-2 text-slate-700">Realty Income (O), one company</td><td className="py-2 font-bold text-slate-900 text-right">No fund fee</td></tr>
                  <tr className="border-t border-slate-100"><td className="py-2 pr-2 text-slate-700">Prologis (PLD), one company</td><td className="py-2 font-bold text-slate-900 text-right">No fund fee</td></tr>
                </tbody>
              </table></div>
              <p className="text-sm text-slate-600 leading-relaxed"><strong>Watch for:</strong> tax and interest rates. REIT dividends usually do not get the lower dividend rate, though the 20% deduction for qualified REIT dividends softens that. Higher rates raise borrowing costs and make the payout look less attractive.</p>
            </div>
          </div>
          <p className="text-sm text-slate-500">Expense ratios as listed in December 2026 (SPY: October 2026). They change, so check the fund&apos;s prospectus. These are examples of each type, not recommendations.</p>
        </section>

        <section id="fees" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What a fee costs over 30 years</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            A yearly fee comes out of your return every year, so the gap grows with the balance. <strong>Example:</strong> $10,000 invested at the start of each year for 30 years, earning 7% before fees.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Yearly fee</th>
                  <th className="p-4 font-black text-slate-900">Balance after 30 years</th>
                  <th className="p-4 font-black text-slate-900">Lost compared with 0.05%</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">0.05% (average index fund)</td>
                  <td className="p-4 text-slate-700">$1,001,000</td>
                  <td className="p-4 text-slate-700"></td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">0.14% (average index ETF)</td>
                  <td className="p-4 text-slate-700">$984,000</td>
                  <td className="p-4 text-slate-700">$17,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">0.64% (average active US stock fund)</td>
                  <td className="p-4 text-slate-700">$896,000</td>
                  <td className="p-4 text-slate-700">$105,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">1.00%</td>
                  <td className="p-4 text-slate-700">$838,000</td>
                  <td className="p-4 text-slate-700">$163,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">You put in $300,000 in every case. The 7% is an assumption used to show the effect of fees, not a forecast.</p>
        </section>

        <section id="risk" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What stocks and bonds have done</h2>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">1928 to 2025</th>
                  <th className="p-4 font-black text-slate-900">Average yearly growth</th>
                  <th className="p-4 font-black text-slate-900">2008</th>
                  <th className="p-4 font-black text-slate-900">2022</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">S&P 500, with dividends</td>
                  <td className="p-4 text-slate-700">10.0%</td>
                  <td className="p-4 text-slate-700">-36.6%</td>
                  <td className="p-4 text-slate-700">-18.0%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">10-year Treasury bonds</td>
                  <td className="p-4 text-slate-700">4.5%</td>
                  <td className="p-4 text-slate-700">+20.1%</td>
                  <td className="p-4 text-slate-700">-17.8%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">3-month Treasury bills</td>
                  <td className="p-4 text-slate-700">3.4%</td>
                  <td className="p-4 text-slate-700"></td>
                  <td className="p-4 text-slate-700"></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">Compound growth worked out from the year-by-year table kept by Aswath Damodaran, NYU Stern. Not adjusted for inflation.</p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Two lessons. Stocks can lose more than a third in a single year, so money you need within a few years should not be in them. And bonds usually cushion a fall, as in 2008, but not always, as 2022 showed.
          </p>
        </section>

        <section id="portfolio" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">A simple portfolio, and how to keep it in shape</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Many people need only three funds: a total US stock index fund, a total international stock index fund and a broad bond index fund. The main decision is how much goes into bonds. These mixes are illustrations, not advice:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Situation</th>
                  <th className="p-4 font-black text-slate-900">US stocks</th>
                  <th className="p-4 font-black text-slate-900">International stocks</th>
                  <th className="p-4 font-black text-slate-900">Bonds</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Decades to go, can sit through a big fall</td>
                  <td className="p-4 text-slate-700">60%</td>
                  <td className="p-4 text-slate-700">30%</td>
                  <td className="p-4 text-slate-700">10%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">In between</td>
                  <td className="p-4 text-slate-700">40%</td>
                  <td className="p-4 text-slate-700">20%</td>
                  <td className="p-4 text-slate-700">40%</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Near or in retirement</td>
                  <td className="p-4 text-slate-700">25%</td>
                  <td className="p-4 text-slate-700">15%</td>
                  <td className="p-4 text-slate-700">60%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Rebalancing</strong> means moving back to your mix. Say you hold $60,000 in stocks and $40,000 in bonds. Stocks gain 25% and bonds 2%, so you now have $75,000 and $40,800, and stocks are 64.8% of the total. To get back to 60%, move $5,520 from stocks to bonds. Once a year is enough for most people. In a regular account, use new money to rebalance where you can, because selling a winner can mean a tax bill.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            A target-date index fund does all of this in one fund. If you use one, hold it alone, or the extra funds undo its mix.
          </p>
        </section>

        <section id="choose" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How to check a fund in five minutes</h2>
          <ol className="list-decimal list-inside space-y-2 text-lg text-slate-700">
            <li><strong>What index does it follow?</strong> Two funds with similar names can follow different indexes.</li>
            <li><strong>What is the expense ratio?</strong> Compare only funds of the same kind.</li>
            <li><strong>Is there a sales charge?</strong> Look for &quot;load&quot; in the fee table. You rarely need to pay one.</li>
            <li><strong>Has it kept up with its index?</strong> A good index fund trails by about its fee and no more.</li>
            <li><strong>Which account will hold it?</strong> Bond funds and REITs create ordinary income, so they often fit better inside an IRA or 401(k). See <a href="/blog/401k-vs-ira-comparison-2025/" className="text-indigo-600 font-semibold hover:underline">401(k) or IRA</a> for which to fill first.</li>
          </ol>
          <p className="text-lg text-slate-700 leading-relaxed">
            If you have a lump sum and are unsure when to put it in, read <a href="/blog/lump-sum-vs-dollar-cost-averaging/" className="text-indigo-600 font-semibold hover:underline">lump sum or a bit at a time</a>. To test savings amounts and returns, use the <a href="/wealth-investment-projector/" className="text-indigo-600 font-semibold hover:underline">investment calculator</a>.
          </p>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently asked questions</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Index fund or ETF: does it matter?</h3>
              <p className="text-slate-700">Not much. They often hold the same stocks. Pick the mutual fund if you want to invest a fixed amount automatically, and the ETF if your broker charges less for it or you are investing in a regular taxable account.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Is an S&P 500 fund enough on its own?</h3>
              <p className="text-slate-700">It covers about 500 large US companies. It leaves out smaller US companies and the rest of the world, so many people add one or both.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Are index funds safe?</h3>
              <p className="text-slate-700">They remove the risk of one company failing. They do not remove the risk of the whole market falling, as in the 36.6% drop in 2008.</p>
            </div>
          </div>
          <p className="text-sm text-slate-500">Educational only, not investment advice.</p>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li>Investment Company Institute, <a href="https://www.ici.org/system/files/2026-03/per32-01.pdf" className="text-indigo-600 font-semibold hover:underline">Trends in the Expenses and Fees of Funds, 2025</a> (March 2026)</li>
            <li>S&P Dow Jones Indices, <a href="https://www.spglobal.com/spdji/en/documents/spiva/spiva-us-mid-year-2026.pdf" className="text-indigo-600 font-semibold hover:underline">SPIVA US Scorecard, mid-year 2026</a> (15-year figures: 90.49%, 91.12% and 84.97%)</li>
            <li>SEC, <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/characteristics-mutual-funds-exchange-traded-funds" className="text-indigo-600 font-semibold hover:underline">Characteristics of mutual funds and ETFs</a> and <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-65" className="text-indigo-600 font-semibold hover:underline">Publicly traded REITs</a></li>
            <li>IRS, <a href="https://www.irs.gov/newsroom/qualified-business-income-deduction" className="text-indigo-600 font-semibold hover:underline">Qualified business income deduction</a> (REIT dividends)</li>
            <li>Aswath Damodaran, <a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html" className="text-indigo-600 font-semibold hover:underline">Historical returns on stocks, bonds and bills, 1928 to 2025</a></li>
            <li>Fund fees: <a href="https://www.capitalgroup.com/individual/investments/fund/AGTHX" className="text-indigo-600 font-semibold hover:underline">Capital Group</a> for AGTHX, <a href="https://corporate.vanguard.com/content/dam/corp/articles/pdf/expense_ratio_reduction_jan2026.pdf" className="text-indigo-600 font-semibold hover:underline">Vanguard</a> for VUG, and fund pages at Schwab for the others</li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default InvestmentAcademy;
