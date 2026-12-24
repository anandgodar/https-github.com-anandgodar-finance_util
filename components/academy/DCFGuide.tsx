import React from 'react';
import Link from 'next/link';
import { toolPath } from '../../lib/paths';
import { ToolType } from '../../types';

interface DCFGuideProps {
  setActiveTool: (tool: ToolType) => void;
}

const DCFGuide: React.FC<DCFGuideProps> = ({ setActiveTool }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <Link href={toolPath(ToolType.VALUATION_ACADEMY)}
             
              className="text-indigo-300 hover:text-white font-semibold text-sm"
            >
              ← Back to Academy
            </Link>
          </div>
          <h1 className="text-5xl font-black mb-6 leading-tight">
            DCF Valuation: A Worked Example You Can Check by Hand
          </h1>
          <div className="flex gap-6 text-sm text-indigo-200">
            <span>📚 7 min read</span>
            <span>📊 Intermediate</span>
            <span>Updated: December 2026</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-6 py-16">
        {/* Quick Action CTA */}
        <div className="bg-indigo-600 text-white rounded-2xl p-6 mb-12 shadow-xl">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
            <div>
              <p className="font-black text-xl mb-2">Follow along in the modeler</p>
              <p className="text-indigo-200">Set growth, margin and WACC and see the enterprise value and sensitivity grid.</p>
            </div>
            <Link href={toolPath(ToolType.EXCEL_MODELER)}
             
              className="inline-block bg-white text-indigo-900 px-6 py-3 rounded-xl font-black hover:bg-indigo-50 transition-all whitespace-nowrap text-center"
            >
              Open DCF Modeler →
            </Link>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-black text-slate-900 mb-6">What a DCF does</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            A discounted cash flow (DCF) model values a business by the cash it should produce in future years. Money due later is worth less than money today, so each future year is &quot;discounted&quot;: divided by a rate that reflects the return investors could demand elsewhere for the same risk. That rate is the company&apos;s <a href="/academy/wacc-cost-of-capital-explained/" className="text-indigo-600 font-semibold hover:underline">WACC</a>.
          </p>
          <div className="bg-slate-100 border-l-4 border-indigo-600 p-6 rounded-r-xl my-6 font-mono text-slate-900 space-y-2">
            <p>Value of the business = each year&apos;s cash flow ÷ (1 + WACC)<sup>year</sup>, added up</p>
            <p>+ terminal value ÷ (1 + WACC)<sup>last year</sup></p>
          </div>
          <p className="text-slate-700 leading-relaxed mb-4">
            The <strong>terminal value</strong> stands for every year after the forecast ends. The result is <strong>enterprise value</strong>, the worth of the whole business to lenders and shareholders together. To get to a share price you still have to take off debt and add cash.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-black text-slate-900 mb-6">The four inputs</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700 mb-4">
            <li><strong>Free cash flow (FCF).</strong> Operating profit after tax, plus depreciation, minus capital spending, minus any increase in working capital. Take three to five years of figures from the company&apos;s 10-K filings and check that capital spending rises with sales.</li>
            <li><strong>Growth.</strong> Fast growth rarely lasts. Let the rate fall toward a mature level by the last forecast year.</li>
            <li><strong>WACC.</strong> Use a current Treasury yield, not one from an old article. The 10-year yield was 5.02% on December 22, 2026.</li>
            <li><strong>Terminal growth.</strong> The rate the business grows forever after. It has to stay below WACC, and no company outgrows the whole economy forever, so 2% to 3% is the usual range.</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-black text-slate-900 mb-6">Worked example: from cash flow to a share price</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            <strong>Hypothetical company:</strong> $100 million of free cash flow last year, growing 5% a year for five years. WACC is 9% and terminal growth 2.5%. It has $250 million of debt, $50 million of cash and 100 million shares.
          </p>
          <div className="bg-white rounded-xl shadow-lg overflow-x-auto mb-6">
            <table className="w-full text-left">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-4 font-black text-slate-900">Year</th>
                  <th className="p-4 font-black text-slate-900">Free cash flow</th>
                  <th className="p-4 font-black text-slate-900">Discount factor at 9%</th>
                  <th className="p-4 font-black text-slate-900">Value today</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">1</td><td className="p-4 text-slate-700">$105.0M</td><td className="p-4 text-slate-700">0.917</td><td className="p-4 text-slate-700">$96.3M</td></tr>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">2</td><td className="p-4 text-slate-700">$110.3M</td><td className="p-4 text-slate-700">0.842</td><td className="p-4 text-slate-700">$92.8M</td></tr>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">3</td><td className="p-4 text-slate-700">$115.8M</td><td className="p-4 text-slate-700">0.772</td><td className="p-4 text-slate-700">$89.4M</td></tr>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">4</td><td className="p-4 text-slate-700">$121.6M</td><td className="p-4 text-slate-700">0.708</td><td className="p-4 text-slate-700">$86.1M</td></tr>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">5</td><td className="p-4 text-slate-700">$127.6M</td><td className="p-4 text-slate-700">0.650</td><td className="p-4 text-slate-700">$82.9M</td></tr>
              </tbody>
            </table>
          </div>
          <ol className="list-decimal list-inside space-y-2 text-slate-700 mb-4">
            <li>Add the last column: <strong>$447.6M</strong>.</li>
            <li>Terminal value at year 5: $127.6M × 1.025 ÷ (0.09 - 0.025) = <strong>$2,012.6M</strong>.</li>
            <li>Discount it: $2,012.6M ÷ 1.09<sup>5</sup> = <strong>$1,308.1M</strong>.</li>
            <li>Enterprise value: $447.6M + $1,308.1M = <strong>$1,755.6M</strong> (rounded at the end).</li>
            <li>Take off debt, add cash: $1,755.6M - $250M + $50M = <strong>$1,555.6M</strong> of equity.</li>
            <li>Divide by 100 million shares: <strong>$15.56 a share</strong>.</li>
          </ol>
          <p className="text-slate-700 leading-relaxed mb-4">
            Net debt already means debt minus cash. If you start from net debt ($200M here), do not add the cash a second time. That is an easy way to overstate a share price.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            About 75% of the value sits in the terminal value. That is normal for a five-year forecast. It also means two inputs, WACC and terminal growth, matter more than any single year you forecast.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-black text-slate-900 mb-6">How far the answer moves</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Same company, enterprise value in millions, with only WACC and terminal growth changed:
          </p>
          <div className="bg-white rounded-xl shadow-lg overflow-x-auto mb-6">
            <table className="w-full text-left">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-4 font-black text-slate-900">WACC</th>
                  <th className="p-4 font-black text-slate-900">2.0% growth</th>
                  <th className="p-4 font-black text-slate-900">2.5% growth</th>
                  <th className="p-4 font-black text-slate-900">3.0% growth</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">8%</td><td className="p-4 text-slate-700">$1,936</td><td className="p-4 text-slate-700">$2,079</td><td className="p-4 text-slate-700">$2,249</td></tr>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">9%</td><td className="p-4 text-slate-700">$1,656</td><td className="p-4 text-slate-900 font-bold">$1,756</td><td className="p-4 text-slate-700">$1,872</td></tr>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">10%</td><td className="p-4 text-slate-700">$1,446</td><td className="p-4 text-slate-700">$1,519</td><td className="p-4 text-slate-700">$1,602</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-4">
            One point of WACC moves the value by 13% to 20%. Growth in the forecast years matters as well. This second grid is the default company in our modeler ($5M of revenue, 20% margin, 21% tax, 2.5% terminal growth), with first-five-year growth down the side and WACC across the top:
          </p>
          <div className="bg-white rounded-xl shadow-lg overflow-x-auto mb-6">
            <table className="w-full text-left">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-4 font-black text-slate-900">Growth</th>
                  <th className="p-4 font-black text-slate-900">8%</th>
                  <th className="p-4 font-black text-slate-900">9%</th>
                  <th className="p-4 font-black text-slate-900">10%</th>
                  <th className="p-4 font-black text-slate-900">11%</th>
                  <th className="p-4 font-black text-slate-900">12%</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">11%</td><td className="p-4 text-slate-700">$21.2M</td><td className="p-4 text-slate-700">$17.8M</td><td className="p-4 text-slate-700">$15.4M</td><td className="p-4 text-slate-700">$13.5M</td><td className="p-4 text-slate-700">$12.0M</td></tr>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">13%</td><td className="p-4 text-slate-700">$23.0M</td><td className="p-4 text-slate-700">$19.3M</td><td className="p-4 text-slate-700">$16.6M</td><td className="p-4 text-slate-700">$14.6M</td><td className="p-4 text-slate-700">$13.0M</td></tr>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">15%</td><td className="p-4 text-slate-700">$24.9M</td><td className="p-4 text-slate-700">$20.9M</td><td className="p-4 text-slate-900 font-bold">$18.0M</td><td className="p-4 text-slate-700">$15.8M</td><td className="p-4 text-slate-700">$14.0M</td></tr>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">17%</td><td className="p-4 text-slate-700">$27.0M</td><td className="p-4 text-slate-700">$22.7M</td><td className="p-4 text-slate-700">$19.5M</td><td className="p-4 text-slate-700">$17.0M</td><td className="p-4 text-slate-700">$15.1M</td></tr>
                <tr className="border-t border-slate-200"><td className="p-4 text-slate-700">19%</td><td className="p-4 text-slate-700">$29.2M</td><td className="p-4 text-slate-700">$24.5M</td><td className="p-4 text-slate-700">$21.0M</td><td className="p-4 text-slate-700">$18.4M</td><td className="p-4 text-slate-700">$16.3M</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-700 leading-relaxed mb-4">
            The headline is $18.0M. The corners are $12.0M and $29.2M, a spread of 2.4 times, and neither corner uses an extreme input. Use the grid as a decision tool: if the market price is below nearly every cell you find believable, that is a real signal. If your view flips from &quot;cheap&quot; to &quot;expensive&quot; inside the grid, the honest answer is that you cannot tell.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-black text-slate-900 mb-6">Turn it around: what is the price assuming?</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            A reverse DCF starts from the share price. Keep WACC and terminal growth fixed and change the growth rate until the model matches the market.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            For the company above, a $20 share price (instead of $15.56) needs free cash flow to grow about <strong>10.4% a year</strong> for five years, twice the 5% we assumed. Now you have a question you can research: has this company ever grown that fast, and what would have to happen for it to do so again?
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-black text-slate-900 mb-6">What our DCF modeler does, and what it leaves out</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            The modeler projects five years from revenue, growth and margin, applies your WACC and terminal growth, and draws a grid like the one above, rounded to whole millions. Two things to know before you rely on it:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-700 mb-4">
            <li><strong>It stops at enterprise value.</strong> You take off debt, add cash and divide by shares yourself, as in steps 5 and 6.</li>
            <li><strong>It treats EBITDA minus tax as free cash flow.</strong> Capital spending and working capital are not subtracted, so a company that has to invest heavily will look worth more than it is. Enter a margin that is already net of capital spending to correct for that.</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-black text-slate-900 mb-6">Common mistakes</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700 mb-4">
            <li><strong>Using net income.</strong> It leaves out capital spending and includes non-cash charges.</li>
            <li><strong>Mixing cash flows and rates.</strong> Cash flow before interest goes with WACC. Cash flow after interest goes with the cost of equity.</li>
            <li><strong>Terminal growth close to WACC.</strong> The formula divides by the gap between them, so a small gap gives a huge number.</li>
            <li><strong>Basic instead of diluted shares.</strong> Options and stock grants count too.</li>
            <li><strong>Valuing a bank this way.</strong> Banks, insurers and companies with no profit yet need other methods.</li>
          </ul>
        </section>

        {/* Try It Now CTA */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-black mb-4">Build the grid for your own inputs</h2>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              The modeler runs in your browser, with a WACC wizard and a five-by-five sensitivity grid. No spreadsheet
              needed.
            </p>
            <Link href={toolPath(ToolType.EXCEL_MODELER)}
             
              className="inline-block bg-white text-indigo-900 px-10 py-5 rounded-xl font-black text-xl hover:bg-indigo-50 transition-all shadow-2xl text-center"
            >
              Launch DCF Modeler →
            </Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-black text-slate-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <details className="bg-white rounded-xl p-6 shadow-lg">
              <summary className="font-black text-lg text-slate-900 cursor-pointer">
                What discount rate should I use for a tech company?
              </summary>
              <p className="text-slate-600 mt-3">
                Work out the company&apos;s own WACC. As a check, NYU Stern&apos;s January 2026 averages were 9.34% for US software companies and 10.55% for semiconductor companies.
              </p>
            </details>
            <details className="bg-white rounded-xl p-6 shadow-lg">
              <summary className="font-black text-lg text-slate-900 cursor-pointer">
                How many years should I forecast?
              </summary>
              <p className="text-slate-600 mt-3">
                Five to ten. Five is enough for a steady business. Use ten when growth is still well above the economy&apos;s, so that it has time to slow down before the terminal value takes over.
              </p>
            </details>
            <details className="bg-white rounded-xl p-6 shadow-lg">
              <summary className="font-black text-lg text-slate-900 cursor-pointer">
                Is it a problem if the terminal value is 75% of the total?
              </summary>
              <p className="text-slate-600 mt-3">
                Not by itself. It becomes one when terminal growth is set too high or when nobody has tested other values. In the modeler grid above the share runs from 68% to 82%.
              </p>
            </details>
            <details className="bg-white rounded-xl p-6 shadow-lg">
              <summary className="font-black text-lg text-slate-900 cursor-pointer">
                What if free cash flow is negative?
              </summary>
              <p className="text-slate-600 mt-3">
                Forecast until it turns positive and discount every year, including the negative ones. The result will depend almost entirely on guesses about distant years, so treat it as a story with numbers, not a valuation.
              </p>
            </details>
          </div>
          <p className="text-slate-500 text-sm mt-6">
            Educational only, not investment advice. The companies are invented. Sources:{' '}
            <a href="https://www.sec.gov/search-filings/edgar-search-assistance/using-edgar-research-investments" className="text-indigo-600 font-semibold hover:underline">SEC, how to find 10-K filings on EDGAR</a>,{' '}
            <a href="https://www.federalreserve.gov/releases/h15/" className="text-indigo-600 font-semibold hover:underline">Federal Reserve H.15 (Treasury yields)</a>,{' '}
            <a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/wacc.html" className="text-indigo-600 font-semibold hover:underline">Damodaran, NYU Stern (cost of capital by industry, January 2026)</a>.
          </p>
        </section>

        {/* Next Steps */}
        <section>
          <h2 className="text-3xl font-black text-slate-900 mb-6">Continue Your Learning</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href={toolPath(ToolType.ACADEMY_WACC_GUIDE)}
             
              className="block bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all text-left border-2 border-transparent hover:border-indigo-500"
            >
              <div className="text-3xl mb-3">📊</div>
              <h3 className="font-black text-slate-900 mb-2">WACC Deep Dive</h3>
              <p className="text-slate-600 text-sm">Where the discount rate comes from</p>
            </Link>
            <Link href={toolPath(ToolType.ACADEMY_GREEKS_GUIDE)}
             
              className="block bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all text-left border-2 border-transparent hover:border-indigo-500"
            >
              <div className="text-3xl mb-3">📈</div>
              <h3 className="font-black text-slate-900 mb-2">Options Greeks</h3>
              <p className="text-slate-600 text-sm">Delta, theta, vega and gamma</p>
            </Link>
            <Link href={toolPath(ToolType.VALUATION_ACADEMY)}
             
              className="block bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all text-left border-2 border-transparent hover:border-indigo-500"
            >
              <div className="text-3xl mb-3">🎓</div>
              <h3 className="font-black text-slate-900 mb-2">All Guides</h3>
              <p className="text-slate-600 text-sm">Back to Valuation Academy</p>
            </Link>
          </div>
        </section>
      </article>
    </div>
  );
};

export default DCFGuide;
