'use client';

import React from 'react';
import { ToolType } from '../../types';
import AdPlacement from '../AdPlacement';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const CryptoTaxLossHarvestingNoWashSale2025: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>🪙 Crypto Taxes</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Crypto Wash Sale Rule: Can You Sell at a Loss and Rebuy in 2026?
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Today the wash sale rule does not cover coins you own directly, so you can sell at a loss and buy straight back. But a bill already through a House committee would end that for sales after September 14, 2026. Here is what is law, what is only proposed, and what the loss is really worth.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Add up your unrealized losses</h3>
              <p className="text-sm text-slate-600">Enter each coin, what you paid and today&apos;s price to see the total loss and the most it could save.</p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.CRYPTO_TAX_LOSS)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use the Calculator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('today')} className="text-indigo-600 hover:underline">1. Where the law stands in December 2026</button></li>
          <li><button onClick={() => scrollToSection('compare')} className="text-indigo-600 hover:underline">2. Stocks, coins and crypto funds side by side</button></li>
          <li><button onClick={() => scrollToSection('example')} className="text-indigo-600 hover:underline">3. What a $50,000 loss is worth</button></li>
          <li><button onClick={() => scrollToSection('choices')} className="text-indigo-600 hover:underline">4. Three ways to handle the pending bill</button></li>
          <li><button onClick={() => scrollToSection('basis')} className="text-indigo-600 hover:underline">5. Form 1099-DA and your cost basis</button></li>
          <li><button onClick={() => scrollToSection('report')} className="text-indigo-600 hover:underline">6. How to report the loss</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">7. FAQ</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">8. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="today" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Where the law stands in December 2026</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The wash sale rule is section 1091 of the tax code. It blocks a loss when you sell &quot;stock or securities&quot; at a loss and buy substantially identical ones within 30 days before or after the sale. The IRS treats cryptocurrency as property. The staff of the Joint Committee on Taxation, which advises Congress, puts it this way: digital assets &quot;are not expressly within the scope of section 1091&quot;, and the IRS has not issued guidance on the question.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            So under the law as it stands, a loss on coins you own directly is not blocked just because you bought the same coin back. That is why people sell and rebuy the same day.
          </p>
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-xl">
            <p className="text-yellow-900 text-lg"><strong>The catch for sales made since September.</strong> H.R. 10357, the Digital Asset Tax Certainty Act, would extend the wash sale rule to traded digital assets other than qualified US dollar stablecoins. The House Ways and Means Committee approved it 38 to 5 on September 16, 2026. As approved, it would reach back to sales after <strong>September 14, 2026</strong>. The latest reports we found, from mid-December, show no vote by the full House, so it is not law. If it passes with that date, a loss you took in the last months of 2026 and rebought within 30 days could be disallowed.</p>
          </div>
        </section>

        <section id="compare" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Stocks, coins and crypto funds side by side</h2>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">What you sell at a loss</th>
                  <th className="p-4 font-black text-slate-900">Buy it back within 30 days</th>
                  <th className="p-4 font-black text-slate-900">If H.R. 10357 becomes law as written</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Stocks, mutual funds, ordinary ETFs</td>
                  <td className="p-4 text-slate-700">Loss disallowed now and added to the cost of the new shares</td>
                  <td className="p-4 text-slate-700">No change</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Shares of crypto companies</td>
                  <td className="p-4 text-slate-700">Same as any other stock: loss disallowed</td>
                  <td className="p-4 text-slate-700">No change</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Bitcoin, ether and other coins you hold directly</td>
                  <td className="p-4 text-slate-700">Loss allowed under current law</td>
                  <td className="p-4 text-slate-700">Loss disallowed for sales after September 14, 2026</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Spot bitcoin or ether funds</td>
                  <td className="p-4 text-slate-700">Not settled. They trade like shares but most are trusts holding coins. The cautious choice is to treat them like stock</td>
                  <td className="p-4 text-slate-700">Not named in the bill. Expect them to be covered</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Qualified US dollar stablecoins</td>
                  <td className="p-4 text-slate-700">Rarely a loss to claim</td>
                  <td className="p-4 text-slate-700">Excluded from the new rule</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            A disallowed loss is postponed, not destroyed. The amount is added to the cost of the replacement, so you recover it when you finally sell for good.
          </p>
        </section>

        <section id="example" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What a $50,000 loss is worth</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Example (hypothetical):</strong> you are single, bought ETH for $120,000 and it is now worth $70,000. You sell and record a $50,000 long-term loss. The tax saved depends on what else is on your return:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Your year</th>
                  <th className="p-4 font-black text-slate-900">What the loss does in 2026</th>
                  <th className="p-4 font-black text-slate-900">Federal tax saved for 2026</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">No other gains, 22% bracket</td>
                  <td className="p-4 text-slate-700">Offsets $3,000 of ordinary income; $47,000 carries forward</td>
                  <td className="p-4 text-slate-700"><strong>$660</strong></td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">$50,000 of long-term gains taxed at 15%</td>
                  <td className="p-4 text-slate-700">Cancels the whole gain</td>
                  <td className="p-4 text-slate-700"><strong>$7,500</strong></td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">$50,000 of long-term gains taxed at 20%</td>
                  <td className="p-4 text-slate-700">Cancels the whole gain</td>
                  <td className="p-4 text-slate-700"><strong>$10,000</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The $10,000 figure you often see needs a taxable income above $545,500 for a single filer in 2026 ($563,200 in 2027), because that is where the 20% rate starts. With no gains to offset, using up the other $47,000 at $3,000 a year takes more than 15 years.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            There is also a cost later. After rebuying at $70,000, that is your new cost. If ETH goes back to $120,000 you will have a $50,000 gain that you would not have had by holding, and the holding period restarts, so selling within a year means short-term rates. Harvesting mostly <strong>delays</strong> tax. It saves money outright when the loss offsets income taxed at a higher rate than the later gain.
          </p>
        </section>

        <section id="choices" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Three ways to handle the pending bill</h2>
          <ul className="list-disc list-inside space-y-2 text-lg text-slate-700">
            <li><strong>Rebuy at once.</strong> Fine under current law. If the bill passes with its September date, you would have to give up the loss for now and add it to your new cost.</li>
            <li><strong>Wait 31 days.</strong> Works under either version of the law. For a sale on December 31, 2026, the 30-day window runs through January 30, 2027. The risk is that the price moves while you are out.</li>
            <li><strong>Buy a different coin.</strong> You stay in the market, but in something that may not move the same way. The bill treats a wrapped or tokenized version with the same value as the same asset, so swapping ETH for wrapped ETH would not help.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            For the loss to count on your 2026 return, the sale has to happen by December 31, 2026. A sale on January 1 or later belongs to 2027. Moving coins between your own wallets is not a sale and creates no loss.
          </p>
        </section>

        <section id="basis" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Form 1099-DA: what your exchange reports, and what it leaves to you</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            US brokers send Form 1099-DA for digital asset sales. For 2025 sales they only had to report what you received. From 2026 sales onward, cost basis is reported for some coins but not others:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-black text-slate-900">Coins sold in 2026</th>
                  <th className="p-4 font-black text-slate-900">Does the broker have to report your cost?</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Bought after 2025 and kept in the same custodial account until sold</td>
                  <td className="p-4 text-slate-700">Yes</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Bought before 2026</td>
                  <td className="p-4 text-slate-700">No. The broker may fill it in voluntarily</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">Moved in from another exchange or your own wallet</td>
                  <td className="p-4 text-slate-700">No. You supply the cost</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            If the cost is blank, the IRS sees only the sale price, so your own records matter. Since January 1, 2025 cost is tracked <strong>wallet by wallet</strong>: you cannot sell from one account and use the purchase price of coins sitting in another. If you do not identify which units you sold, the earliest ones in that account are treated as sold first, which may not be the ones with the biggest loss.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            For 2026 sales you may pick the units in your own records, as long as you do it before or at the moment of sale. That relief (Notice 2026-20) ends on December 31, 2026. From January 1, 2027 you have to tell the exchange which units to sell, by the time of the sale, or it defaults to the oldest.
          </p>
        </section>

        <section id="report" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How to report the loss</h2>
          <ol className="list-decimal list-inside space-y-2 text-lg text-slate-700">
            <li>List each sale on <strong>Form 8949</strong>. Digital assets have their own boxes: G, H or I for coins held one year or less, J, K or L for longer.</li>
            <li>Carry the totals to <strong>Schedule D</strong>, where losses offset gains of the same type first and then the other type.</li>
            <li>Any net loss up to $3,000 ($1,500 if married filing separately) reduces other income. The rest carries forward with no expiry date.</li>
            <li>Answer the digital asset question near the top of Form 1040.</li>
          </ol>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">FAQ</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Can I sell crypto at a loss and buy it back immediately?</h3>
              <p className="text-slate-700">Under the law in force in late December 2026, yes, for coins you own directly. A pending House bill would block that for sales after September 14, 2026. If you want certainty, wait 31 days before buying back.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Does the wash sale rule count purchases before the sale?</h3>
              <p className="text-slate-700">Yes. Where the rule applies, the window is 30 days before and 30 days after the sale, 61 days in total counting the day of sale. Regular automatic purchases can trigger it.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Can crypto losses offset stock gains?</h3>
              <p className="text-slate-700">Yes. Both are capital gains and losses and meet on Schedule D.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">What does the QuantCurb calculator assume?</h3>
              <p className="text-slate-700">It multiplies your whole loss by the rate you choose. That is the saving if you have enough gains to use all of it this year. If you do not, only $3,000 counts against other income in 2026.</p>
            </div>
          </div>
          <p className="text-sm text-slate-500">Educational only, not tax advice. The status of H.R. 10357 was checked on December 24, 2026; check it again before you file.</p>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li>Joint Committee on Taxation, <a href="https://www.jct.gov/getattachment/757c3ae9-8e2e-4dbb-9d18-c3cf62a56783/x-47-26.pdf" className="text-indigo-600 font-semibold hover:underline">Description of H.R. 10357 (JCX-47-26)</a>, present law on section 1091 and the proposal</li>
            <li><a href="https://www.govinfo.gov/content/pkg/BILLS-119hr10357ih/html/BILLS-119hr10357ih.htm" className="text-indigo-600 font-semibold hover:underline">Text of H.R. 10357, section 301</a> as introduced, and the <a href="https://waysandmeans.house.gov/wp-content/uploads/2026/09/JCT-Description-of-AINS-to-HR-10357.pdf" className="text-indigo-600 font-semibold hover:underline">committee substitute that fixes the September 14, 2026 date</a>; committee vote: <a href="https://www.pwc.com/us/en/services/tax/library/ways-and-means-committee-advances-digital-asset-tax-legislation.html" className="text-indigo-600 font-semibold hover:underline">PwC summary</a></li>
            <li>IRS, <a href="https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-digital-asset-transactions" className="text-indigo-600 font-semibold hover:underline">Digital asset FAQs</a> and <a href="https://www.irs.gov/pub/irs-drop/n-26-20.pdf" className="text-indigo-600 font-semibold hover:underline">Notice 2026-20</a> (identifying which units you sold)</li>
            <li>IRS, <a href="https://www.irs.gov/pub/irs-pdf/i1099da--2026.pdf" className="text-indigo-600 font-semibold hover:underline">2026 Instructions for Form 1099-DA</a> and <a href="https://www.irs.gov/instructions/i8949" className="text-indigo-600 font-semibold hover:underline">Instructions for Form 8949</a></li>
            <li>IRS, <a href="https://www.irs.gov/taxtopics/tc409" className="text-indigo-600 font-semibold hover:underline">Topic 409, capital gains and losses</a>; <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" className="text-indigo-600 font-semibold hover:underline">Rev. Proc. 2025-32</a> and <a href="https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" className="text-indigo-600 font-semibold hover:underline">Rev. Proc. 2026-35</a> for the 2026 and 2027 rate thresholds</li>
          </ul>
        </section>
      </article>

      <AdPlacement size="responsive" position="bottom" />

      <div className="mt-12 space-y-6">
        <h3 className="text-2xl font-black text-slate-900">Related calculators and guides</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate?.(ToolType.CRYPTO_TAX_LOSS)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">🧮 Crypto Tax Loss Harvester</h4>
            <p className="text-sm text-slate-600">Add up unrealized losses and see the most they could save.</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.BLOG_CAPITAL_GAINS)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">📖 Capital Gains Tax Guide</h4>
            <p className="text-sm text-slate-600">The 0%, 15% and 20% rates your losses are measured against.</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CryptoTaxLossHarvestingNoWashSale2025;
