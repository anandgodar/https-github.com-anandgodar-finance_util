import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const PmiMathGuide2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>📉 Mortgages</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          The Mathematics of PMI: How to Get Rid of It Faster
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Private mortgage insurance (PMI) is the monthly fee for putting less than 20% down on a conventional loan. Federal law lets you
          cancel it at 80% of the home&apos;s original value, but <strong>you have to ask</strong>. If you wait, it ends at 78%.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Check your LTV and PMI drop-off date</h3>
              <p className="text-sm text-slate-600">
                Enter your price, down payment and rate to see the month your scheduled balance reaches the PMI cutoff.
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.MORTGAGE_CALC)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Mortgage Pro →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('pmi')} className="text-indigo-600 hover:underline">1. What PMI costs</button></li>
          <li><button onClick={() => scrollToSection('ltv')} className="text-indigo-600 hover:underline">2. The three ways PMI ends by law</button></li>
          <li><button onClick={() => scrollToSection('strategies')} className="text-indigo-600 hover:underline">3. Four ways to reach the line sooner</button></li>
          <li><button onClick={() => scrollToSection('timeline')} className="text-indigo-600 hover:underline">4. Example timeline</button></li>
          <li><button onClick={() => scrollToSection('tax-deduction')} className="text-indigo-600 hover:underline">5. PMI is deductible again for 2026</button></li>
          <li><button onClick={() => scrollToSection('fha')} className="text-indigo-600 hover:underline">6. FHA loans work differently</button></li>
          <li><button onClick={() => scrollToSection('mistakes')} className="text-indigo-600 hover:underline">7. Common mistakes</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">8. Frequently asked questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">9. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="pmi" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What PMI costs</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            PMI protects the lender, not you. Freddie Mac says it typically runs <strong>$30 to $70 a month for every $100,000 borrowed</strong>, or
            about 0.36% to 0.84% of the loan a year. Your price depends mainly on your credit score and loan-to-value ratio, and it can fall
            outside that range.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            PMI is not always a bad deal. If saving 20% would take years of extra rent, paying it for a while can be a fair trade. Know the cost
            and the date it can end.
          </p>
        </section>

        <section id="ltv" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The three ways PMI ends by law</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Loan-to-value (LTV) is the loan balance divided by the home&apos;s value. On a $400,000 purchase, 80% is a $320,000 balance and 78% is
            $312,000. The Homeowners Protection Act sets three exits for loans on a single-family main home closed on or after July 29, 1999:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Exit</th>
                  <th className="text-left p-4 font-black text-slate-900">When</th>
                  <th className="text-left p-4 font-black text-slate-900">What you do</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Cancel on request</td>
                  <td className="p-4 text-slate-700">Balance reaches 80% of the original value, on schedule or early through extra payments</td>
                  <td className="p-4 text-slate-700">Ask in writing. You must be current with a good payment history, certify there is no second lien, and show that the home has not lost value if the lender asks.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Automatic termination</td>
                  <td className="p-4 text-slate-700">The date the balance is <em>scheduled</em> to reach 78% of the original value</td>
                  <td className="p-4 text-slate-700">Nothing, as long as you are current. Extra payments do not move this date.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Final termination</td>
                  <td className="p-4 text-slate-700">The month after the midpoint of the loan term, which is after year 15 on a 30-year loan</td>
                  <td className="p-4 text-slate-700">Nothing, as long as you are current.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            &quot;Original value&quot; generally means the purchase price or the appraisal at purchase, whichever is lower. FHA and VA loans follow
            different rules.
          </p>
        </section>

        <section id="strategies" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Four ways to reach the line sooner</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Pay extra principal each month.</strong> Every extra dollar moves the balance toward 80%. Mark it as principal, then send the written request when you get there.</li>
            <li>• <strong>Make a lump-sum payment.</strong> A bonus or tax refund applied to principal can take you straight to 80%.</li>
            <li>• <strong>Use today&apos;s value.</strong> If prices have risen, Fannie Mae lets the servicer drop PMI on a one-unit main home when the balance is <strong>75% or less of the current value</strong> after two to five years, or <strong>80% or less</strong> after five years. If you added value through improvements, the two-year wait can be waived and the limit is 80%. You need a clean payment record: nothing 30 days late in the past 12 months or 60 days late in the past 24. Ask the servicer how it wants the home valued before you pay for an appraisal.</li>
            <li>• <strong>Refinance.</strong> This only makes sense if the new rate and closing costs work without counting the PMI savings alone.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            Since September 2026, Fannie Mae has allowed servicers to contact borrowers who may qualify under the current-value rule. They are not
            required to, so check your own numbers. Other loan owners set their own rules.
          </p>
        </section>

        <section id="timeline" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Example: ending PMI more than two years early</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Hypothetical: a $400,000 home bought with 10% down, so a $360,000 30-year loan at 7.21%, Freddie Mac&apos;s average for the week of
            December 24, 2026. Principal and interest are $2,446 a month. Assume PMI of 0.5% a year, or $150 a month.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Extra principal a month</th>
                  <th className="text-left p-4 font-black text-slate-900">Balance reaches 80% ($320,000)</th>
                  <th className="text-left p-4 font-black text-slate-900">Balance reaches 78% ($312,000)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$0</td>
                  <td className="p-4 text-slate-700">Month 103 (8.6 years)</td>
                  <td className="p-4 text-slate-700">Month 118 (9.8 years), automatic</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$150</td>
                  <td className="p-4 text-slate-700">Month 74 (6.2 years)</td>
                  <td className="p-4 text-slate-700">Month 86, but still ends automatically at month 118</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">$300</td>
                  <td className="p-4 text-slate-700">Month 58 (4.8 years)</td>
                  <td className="p-4 text-slate-700">Month 68, but still ends automatically at month 118</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Paying $150 extra moves the 80% date up by 29 months. Asking at month 74 instead of month 103 saves about $4,350 of premiums. Compared
            with waiting for the automatic date at month 118, it saves about $6,600. The $11,100 of extra principal is not a cost: it is
            equity, and it cuts future interest.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The current-value route can be faster. After three years the scheduled balance is about $348,700. At Fannie Mae&apos;s 75% limit, the home
            would need to be worth about <strong>$465,000</strong>, up 16% from the purchase price, even though the balance is still 87% of
            the original value.
          </p>
        </section>

        <section id="tax-deduction" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">PMI is deductible again for 2026</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The deduction for mortgage insurance premiums came back with tax year 2026, the return you file in early 2027. It covers PMI and also
            FHA, VA and Rural Housing Service mortgage insurance on contracts issued after 2006.
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• You must itemize. The 2026 standard deduction is $16,100 single, $24,150 head of household and $32,200 married filing jointly.</li>
            <li>• The deduction shrinks once adjusted gross income passes $100,000 ($50,000 if married filing separately).</li>
            <li>• It is gone above $109,000 ($54,500 if married filing separately).</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            In the example above, a year of PMI is $1,800. For someone who itemizes in the 22% bracket with income under $100,000, deducting it is
            worth about $396. Cancelling it is worth $1,800.
          </p>
        </section>

        <section id="fha" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">FHA loans work differently</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            FHA loans have a government mortgage insurance premium (MIP) instead of PMI. There is a one-time premium of <strong>1.75%</strong> of the
            loan, usually added to the balance, plus an annual premium paid monthly. Reaching 80% LTV does not cancel it.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">30-year FHA loan (standard loan sizes)</th>
                  <th className="text-left p-4 font-black text-slate-900">Annual premium</th>
                  <th className="text-left p-4 font-black text-slate-900">How long it lasts</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Less than 5% down</td>
                  <td className="p-4 text-slate-700">0.55%</td>
                  <td className="p-4 text-slate-700">Life of the loan</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">5% to under 10% down</td>
                  <td className="p-4 text-slate-700">0.50%</td>
                  <td className="p-4 text-slate-700">Life of the loan</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">10% or more down</td>
                  <td className="p-4 text-slate-700">0.50%</td>
                  <td className="p-4 text-slate-700">11 years</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Hypothetical: 3.5% down on a $400,000 home is a $386,000 base loan. The upfront premium is $6,755 and the first year&apos;s annual premium is
            roughly $177 a month. The usual exit is to refinance into a conventional loan once you have enough equity, which only pays off if
            the new rate is not much higher.
          </p>
        </section>

        <section id="mistakes" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Common mistakes</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Waiting for automatic removal after prepaying.</strong> The 78% date follows the original schedule, so you have to ask.</li>
            <li>• <strong>Starving your emergency fund to kill PMI.</strong> Home equity is hard to tap in a crisis; keep a cushion first. Our <a href="/emergency-fund-guard/" className="text-indigo-600 font-semibold hover:underline">emergency fund calculator</a> can help size it.</li>
            <li>• <strong>Ignoring higher-interest debt.</strong> Card interest averaged 22.36% in the third quarter of 2026. Paying that down usually beats prepaying a mortgage to remove PMI.</li>
            <li>• <strong>Paying for an appraisal without checking the rules.</strong> Confirm the servicer&apos;s seasoning and LTV requirements and its approved appraisal process first.</li>
          </ul>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently asked questions</h2>
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Do home improvements count toward PMI removal?</h3>
              <p className="text-slate-700">
                Yes, through the current-value rule. On Fannie Mae loans, improvements that raise the value can waive the two-year wait, and the limit is then 80% of the
                new value. The 80%-of-original-value right under federal law ignores improvements.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Is lender-paid PMI better?</h3>
              <p className="text-slate-700">
                With lender-paid mortgage insurance you pay a higher interest rate instead of a monthly premium. It can&apos;t be
                cancelled. The higher rate stays until you sell or refinance, so it tends to fit people who expect to move or
                refinance soon.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Does PMI apply to VA loans?</h3>
              <p className="text-slate-700">
                No. VA loans don&apos;t charge monthly mortgage insurance, though most borrowers pay a one-time VA funding fee.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">How do I estimate my own removal date?</h3>
              <p className="text-slate-700">
                Find the month your balance reaches 80% of the original value on an amortization schedule. The{' '}
                <a href="/mortgage-payment-calculator/" className="text-indigo-600 font-semibold hover:underline">mortgage payment calculator</a>{' '}
                shows the month, and the{' '}
                <a href="/blog/piti-explained-mortgage-payment-breakdown/" className="text-indigo-600 font-semibold hover:underline">PITI breakdown guide</a>{' '}
                shows how PMI fits into the full payment.
              </p>
            </div>
          </div>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <a href="https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/" className="text-indigo-600 font-semibold hover:underline">CFPB: removing private mortgage insurance</a>: 80%, 78% and midpoint rules</li>
            <li>• <a href="https://guide-servicing.fanniemae.com/svc/b-8.1-04/termination-conventional-mortgage-insurance" className="text-indigo-600 font-semibold hover:underline">Fannie Mae Servicing Guide B-8.1-04</a>: current-value rules and payment record</li>
            <li>• <a href="https://singlefamily.fanniemae.com/media/document/pdf/lender-letter-ll-2026-07-updates-mortgage-insurance-termination-requirements" className="text-indigo-600 font-semibold hover:underline">Fannie Mae Lender Letter LL-2026-07</a>: servicers may contact borrowers</li>
            <li>• <a href="https://myhome.freddiemac.com/buying/breaking-down-pmi" className="text-indigo-600 font-semibold hover:underline">Freddie Mac My Home</a>: typical PMI cost</li>
            <li>• <a href="https://archives.hud.gov/news/2024/2023-05hsgml.pdf" className="text-indigo-600 font-semibold hover:underline">HUD Mortgagee Letter 2023-05</a>: FHA premium rates and duration</li>
            <li>• <a href="https://www.irs.gov/pub/irs-dft/p936--dft.pdf" className="text-indigo-600 font-semibold hover:underline">IRS Publication 936, 2026 draft</a>: mortgage interest, points and mortgage insurance premiums</li>
            <li>• <a href="https://www.irs.gov/pub/irs-dft/i1040sca--dft.pdf" className="text-indigo-600 font-semibold hover:underline">IRS Schedule A instructions, 2026 draft</a>: income limits for the mortgage insurance deduction and the state and local tax cap</li>
            <li>• <a href="https://www.federalreserve.gov/releases/g19/20261207/" className="text-indigo-600 font-semibold hover:underline">Federal Reserve G.19, December 7, 2026</a>: credit card interest rate</li>
            <li>• <a href="https://www.freddiemac.com/pmms" className="text-indigo-600 font-semibold hover:underline">Freddie Mac Primary Mortgage Market Survey</a>: average mortgage rates</li>
          </ul>
          <p className="text-sm text-slate-500">Examples are hypothetical and computed with the standard amortization formula. This article is educational and is not individualized financial, tax or lending advice.</p>
        </section>
      </article>
    </div>
  );
};

export default PmiMathGuide2026;
