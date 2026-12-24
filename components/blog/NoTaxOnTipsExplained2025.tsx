import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const NoTaxOnTipsExplained2025: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>⏱️ 6 min read</span>
          <span>•</span>
          <span>💸 Salary &amp; Taxes</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          No Tax on Tips 2026, Explained With a Sample Server&apos;s Paycheck
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          &quot;No tax on tips&quot; is real, but it&apos;s narrower than the name suggests: a federal
          income tax deduction, not a payroll tax exemption. Here&apos;s exactly what it shields and
          what it doesn&apos;t, worked through a hypothetical server&apos;s W-2 for both 2025 and 2026 returns.
        </p>

        <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-xl">
          <p className="text-amber-900 font-semibold">
            QuantCurb&apos;s Salary Tax Estimator doesn&apos;t currently have a
            dedicated tips input field, so this article walks the math by hand rather than linking to a
            live calculator result. Use the{' '}
            <button
              onClick={() => onNavigate?.(ToolType.SALARY_CALC)}
              className="underline font-bold hover:text-amber-950"
            >
              Salary Tax Estimator
            </button>{' '}
            for the base-wage side of your paycheck, and the worked example below for the tips side.
          </p>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('the-law')} className="text-indigo-600 hover:underline">1. What the 2025-2028 deduction actually is</button></li>
          <li><button onClick={() => scrollToSection('qualifying')} className="text-indigo-600 hover:underline">2. Which tips qualify, and which don&apos;t</button></li>
          <li><button onClick={() => scrollToSection('worked-example')} className="text-indigo-600 hover:underline">3. Worked example: $35k base + $20k in reported tips</button></li>
          <li><button onClick={() => scrollToSection('w2-reporting')} className="text-indigo-600 hover:underline">4. What to look for on your 2026 W-2</button></li>
          <li><button onClick={() => scrollToSection('fica')} className="text-indigo-600 hover:underline">5. What it doesn&apos;t touch: FICA and state tax</button></li>
          <li><button onClick={() => scrollToSection('overtime-sibling')} className="text-indigo-600 hover:underline">6. The sibling deduction: no tax on overtime</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">7. FAQ</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">8. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="the-law" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What the 2025-2028 deduction actually is</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The One Big Beautiful Bill Act (Public Law 119-21, signed July 4, 2025) lets eligible workers deduct up to <strong>$25,000</strong> of qualified tips a year from federal taxable income, for tax years 2025 through 2028. You can claim it whether you itemize or take the standard deduction. The $25,000 cap is per return: it does not double for a married couple.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The deduction phases out above <strong>$150,000</strong> of modified adjusted gross income (<strong>$300,000</strong> on a joint return). It shrinks by $100 for each full $1,000 over the line. A single filer with $160,000 can deduct at most $24,000. A full $25,000 deduction is gone at $400,000 for a single filer and $550,000 for a joint return.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            You claim it on Schedule 1-A with your Form 1040. For tips received in 2026, that is the return you file in early 2027.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Employers keep withholding income tax on tips unless you tell them otherwise, so for most workers the benefit arrives at filing. To see some of it in 2027 paychecks, put the expected deduction in Step 4(b) of a new Form W-4. Our <a href="/blog/w4-multiple-jobs-worksheet-decoded/" className="text-indigo-600 font-semibold hover:underline">W-4 worksheet walkthrough</a> explains the form. Estimate low: a deduction you end up not earning leaves you owing.
          </p>
        </section>

        <section id="qualifying" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Which tips qualify, and which don&apos;t</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The IRS published final regulations in April 2026. They settle several questions that were open when 2025 returns were filed.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Qualifies</th>
                  <th className="text-left p-4 font-black text-slate-900">Doesn&apos;t qualify</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Tips paid in cash, by check, debit or credit card, gift card, or a payment app, including your share of a tip pool</td>
                  <td className="p-4 text-slate-700">Tips paid in any digital asset, and gifts that are not cash or a cash equivalent</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">A tip the customer chose freely. An automatic gratuity counts only if the customer is clearly told they can change it, all the way down to zero</td>
                  <td className="p-4 text-slate-700">Mandatory service charges and automatic gratuities the customer cannot remove, even if the restaurant passes them on to you</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Work in an occupation on the Treasury list of jobs that customarily received tips before 2025. Each has a Treasury Tipped Occupation Code</td>
                  <td className="p-4 text-slate-700">Work in a job that is not on the list, even if you sometimes get tipped</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Tips a manager receives directly for work in a listed occupation</td>
                  <td className="p-4 text-slate-700">Amounts a manager or supervisor receives through a tip pool</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Self-employed tipped work in a listed occupation, up to the net income of that business</td>
                  <td className="p-4 text-slate-700">Married filers who file separately, and filers without a Social Security number valid for work</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The law also bars tips earned in a &quot;specified service trade or business&quot; such as health, law or performing arts. The final regulations left that rule for later. Until rules for it are issued, the IRS treats workers in listed occupations as not being in such a business (Notice 2025-69).
          </p>
        </section>

        <section id="worked-example" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Worked example: $35k base + $20k in reported tips</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Hypothetical example: say you&apos;re a single server with $35,000 in base hourly wages and $20,000 in reported cash
            tips for the year, $55,000 in total W-2 wages. Your tips are under the $25,000 cap and your
            income is nowhere near the $150,000 phase-out, so the full $20,000 is deductible. Here is how it plays out on a 2026 return, with the 2025 return below it for comparison, assuming no other income, deductions or credits.
          </p>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Line (2026 return)</th>
                  <th className="text-left p-4 font-black text-slate-900">Without the tips deduction</th>
                  <th className="text-left p-4 font-black text-slate-900">With the tips deduction</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Total W-2 wages (base + tips)</td>
                  <td className="p-4 text-slate-700">$55,000</td>
                  <td className="p-4 text-slate-700">$55,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">2026 standard deduction (single)</td>
                  <td className="p-4 text-slate-700">-$16,100</td>
                  <td className="p-4 text-slate-700">-$16,100</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">No-tax-on-tips deduction</td>
                  <td className="p-4 text-slate-700">$0</td>
                  <td className="p-4 text-slate-700">-$20,000</td>
                </tr>
                <tr className="border-t border-slate-100 bg-emerald-50">
                  <td className="p-4 font-bold text-emerald-800">Federal taxable income</td>
                  <td className="p-4 font-bold text-emerald-800">$38,900</td>
                  <td className="p-4 font-bold text-emerald-800">$18,900</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Federal income tax (2026 brackets)</td>
                  <td className="p-4 text-slate-700">$4,420</td>
                  <td className="p-4 text-slate-700">$2,020</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Line (2025 return)</th>
                  <th className="text-left p-4 font-black text-slate-900">Without the tips deduction</th>
                  <th className="text-left p-4 font-black text-slate-900">With the tips deduction</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Total W-2 wages (base + tips)</td>
                  <td className="p-4 text-slate-700">$55,000</td>
                  <td className="p-4 text-slate-700">$55,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">2025 standard deduction (single)</td>
                  <td className="p-4 text-slate-700">-$15,750</td>
                  <td className="p-4 text-slate-700">-$15,750</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">No-tax-on-tips deduction</td>
                  <td className="p-4 text-slate-700">$0</td>
                  <td className="p-4 text-slate-700">-$20,000</td>
                </tr>
                <tr className="border-t border-slate-100 bg-emerald-50">
                  <td className="p-4 font-bold text-emerald-800">Federal taxable income</td>
                  <td className="p-4 font-bold text-emerald-800">$39,250</td>
                  <td className="p-4 font-bold text-emerald-800">$19,250</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Federal income tax (2025 brackets)</td>
                  <td className="p-4 text-slate-700">$4,471.50</td>
                  <td className="p-4 text-slate-700">$2,071.50</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl">
            <p className="text-emerald-900 font-semibold">
              ✅ That $20,000 swing in taxable income sits inside the 12% federal bracket for a single
              filer at this income level, so it is $2,400 less federal income tax in either year. It shows up as a bigger refund or a smaller balance due when you file, not as a bigger paycheck, unless you update your W-4.
            </p>
          </div>
        </section>

        <section id="w2-reporting" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What to look for on your 2026 W-2</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            For 2026, employers must report the cash tips you reported to them in <strong>Box 12 with code TP</strong>, and your Treasury Tipped Occupation Code in the new <strong>Box 14b</strong>. For 2025 there was no separate code. Check both before you file: a missing or wrong occupation code is worth raising with payroll early, because the deduction depends on the job being on the list.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Tips you did not report to an employer are reported on Form 4137, where you also pay the Social Security and Medicare tax on them.
          </p>
        </section>

        <section id="fica" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What it doesn&apos;t touch: FICA and state tax</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            &quot;No tax on tips&quot; covers <strong>federal income tax</strong> only. Social Security and Medicare (7.65% together) still apply to all <strong>$20,000</strong> in this example. That is <strong>$1,530</strong> on the tip income, withheld as before.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            State income tax depends on the state, and the answers differ:
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>No state deduction:</strong> California. Its Franchise Tax Board says state law has no comparable deduction for tips.</li>
            <li>• <strong>Follow the federal rule:</strong> Arizona, Colorado, Idaho, Iowa, Montana, North Dakota and Oregon, and Hawaii from 2026.</li>
            <li>• <strong>Own version:</strong> New York (up to $25,000 for 2026-2028), Michigan (2026-2028), Indiana (2026 only) and Georgia (up to $1,750 for 2026-2028).</li>
            <li>• <strong>No state tax on wages:</strong> Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            That list comes from the National Conference of State Legislatures and is not complete. For any other state, check the 2026 return instructions.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Two more things stay the same. You still report tips to your employer, generally by the 10th of the following month when they reach $20 in a month. And the deduction is taken after adjusted gross income, so it does not lower AGI or raise credits that are figured from AGI. For the payroll-tax side of a paycheck, run your base wage through the <a href="/salary-tax-estimator/" className="text-indigo-600 font-semibold hover:underline">salary tax estimator</a>.
          </p>
        </section>

        <section id="overtime-sibling" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The sibling deduction: no tax on overtime</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The same law created a deduction for overtime, capped at $12,500 per return ($25,000 joint). It covers only the extra &quot;half&quot; of time-and-a-half that federal law requires, and uses the same $150,000 / $300,000 phase-out and the same 2025-2028 window. A worker with both tips and overtime can claim both. See <button onClick={() => onNavigate?.(ToolType.BLOG_OVERTIME_TAX)} className="text-indigo-600 hover:underline font-semibold">why your overtime paycheck got hit so hard</button> for the withholding side.
          </p>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">FAQ: no tax on tips</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">Is all tip income tax-free now?</h3>
              <p className="text-lg text-slate-700">No. Up to $25,000 of qualified tips is deductible from federal taxable income for 2025-2028, subject to an income phase-out. Social Security and Medicare tax still apply to all of it, and state income tax may too.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Will my paycheck get bigger right away?</h3>
              <p className="text-lg text-slate-700">Not automatically. The deduction is claimed on Schedule 1-A when you file. Your paycheck changes only if you give your employer a new Form W-4 that accounts for it.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Do service charges and auto-gratuities count?</h3>
              <p className="text-lg text-slate-700">Not if they are mandatory. An added gratuity counts only when the customer is expressly told it can be changed or removed. Mandatory charges are ordinary wages when the employer pays them to you.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">What if my tips are more than $25,000?</h3>
              <p className="text-lg text-slate-700">Only the first $25,000 is deductible, on a single or a joint return. The rest is taxed as ordinary income. Married taxpayers must file jointly to claim the deduction.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Does it apply after 2028?</h3>
              <p className="text-lg text-slate-700">Not under current law. Tips received in 2025 through 2028 can qualify. Unless Congress extends it, tips from 2029 on are taxed as before.</p>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            This article is educational and is not individualized tax advice. For how the deduction interacts with your bracket, see our <a href="/blog/tax-brackets-explained-2025/" className="text-indigo-600 font-semibold hover:underline">tax brackets explainer</a>.
          </p>
        </section>

        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• Final regulations on qualified tips (TD 10044), Federal Register, April 13, 2026: <a href="https://www.federalregister.gov/documents/2026/04/13/2026-07104/occupations-that-customarily-and-regularly-received-tips-definition-of-qualified-tips" className="text-indigo-600 font-semibold hover:underline">federalregister.gov</a></li>
            <li>• IRS, what the &quot;no tax on tips&quot; deduction means for you: <a href="https://www.irs.gov/newsroom/what-the-no-tax-on-tips-deduction-means-for-you" className="text-indigo-600 font-semibold hover:underline">irs.gov</a></li>
            <li>• IRS, 2026 Schedule 1-A, Additional Deductions (draft): <a href="https://www.irs.gov/pub/irs-dft/f1040s1a--dft.pdf" className="text-indigo-600 font-semibold hover:underline">Schedule 1-A</a></li>
            <li>• IRS, 2026 instructions for Forms W-2 and W-3 (codes TP and TT, box 14b): <a href="https://www.irs.gov/pub/irs-pdf/iw2w3.pdf" className="text-indigo-600 font-semibold hover:underline">iw2w3.pdf</a></li>
            <li>• IRS Publication 505 (2026), Form W-4 Step 4(b): <a href="https://www.irs.gov/publications/p505" className="text-indigo-600 font-semibold hover:underline">irs.gov/publications/p505</a></li>
            <li>• California Franchise Tax Board, analysis of SB 984 (tips): <a href="https://www.ftb.ca.gov/tax-pros/law/legislation/2025-2026/SB984-042926.pdf" className="text-indigo-600 font-semibold hover:underline">ftb.ca.gov</a></li>
            <li>• National Conference of State Legislatures, state treatment of the tips and overtime deductions: <a href="https://www.ncsl.org/state-legislatures-news/details/artmid/1052/articleid/7596/states-weigh-tough-questions-on-deductions-for-tips-and-overtime" className="text-indigo-600 font-semibold hover:underline">ncsl.org</a></li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default NoTaxOnTipsExplained2025;
