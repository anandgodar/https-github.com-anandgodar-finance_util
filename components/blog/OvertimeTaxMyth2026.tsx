import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const OvertimeTaxMyth2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>💸 Salary & Taxes</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          Why Your Overtime Paycheck Got Hit So Hard (It&apos;s Not a Higher Tax Rate)
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          Overtime pay is taxed at the same rates as your regular wages. There is no &quot;overtime tax bracket.&quot; What shrinks that check is <strong>withholding</strong>, plus the fact that every extra dollar is taxed at your top rate. Below: the 2026 withholding math on two real-size overtime checks, and what the new overtime deduction does and does not change.
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">See your real effective tax rate</h3>
              <p className="text-sm text-slate-600">
                Add your overtime earnings to your annual gross and see your true effective tax rate, separate from what any one paycheck withholds.
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.SALARY_CALC)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Salary Tax Calculator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('the-myth')} className="text-indigo-600 hover:underline">1. The myth: overtime has its own tax rate</button></li>
          <li><button onClick={() => scrollToSection('annualizing')} className="text-indigo-600 hover:underline">2. How payroll withholds on overtime</button></li>
          <li><button onClick={() => scrollToSection('worked-example')} className="text-indigo-600 hover:underline">3. Worked example: 12 vs. 30 hours of overtime at $26/hr</button></li>
          <li><button onClick={() => scrollToSection('qualified-deduction')} className="text-indigo-600 hover:underline">4. The 2025-2028 &quot;no tax on overtime&quot; deduction</button></li>
          <li><button onClick={() => scrollToSection('w2-reporting')} className="text-indigo-600 hover:underline">5. What to look for on your 2026 W-2</button></li>
          <li><button onClick={() => scrollToSection('bonus-vs-overtime')} className="text-indigo-600 hover:underline">6. How this differs from bonus withholding</button></li>
          <li><button onClick={() => scrollToSection('reconciliation')} className="text-indigo-600 hover:underline">7. How it reconciles at tax time</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">8. FAQ</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">9. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="the-myth" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Overtime doesn&apos;t have its own tax rate</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Federal income tax is figured on your total income for the year, and overtime dollars go through the same brackets as any other wage dollar. What changes from check to check is how much your employer <strong>withholds</strong>. That is a prepayment, settled when you file, not a separate tax.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Extra dollars do still keep less than your average dollar. The $16,100 standard deduction and the 10% bracket are already used up by your regular pay, so overtime is taxed at your marginal rate from the first hour. That is true of a raise or a bonus too.
          </p>
        </section>

        <section id="annualizing" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How payroll withholds on overtime</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            IRS regulations list overtime as a type of <strong>supplemental wages</strong>, but they also let employers treat it as regular wages. In practice that gives payroll two routes:
          </p>
          <ul className="space-y-2 text-lg text-slate-700">
            <li>• <strong>Combined with regular pay (the usual case).</strong> The whole check goes through the IRS percentage-method tables. The formula annualizes it: a biweekly check is multiplied by 26, a weekly check by 52, as if every check this year looked like this one.</li>
            <li>• <strong>Flat 22%.</strong> Allowed when the overtime is paid separately, or listed separately in the payroll records, and income tax was withheld from your regular wages this year or last year.</li>
          </ul>
          <p className="text-lg text-slate-700 leading-relaxed">
            The first route only over-withholds when the annualized figure crosses into a higher bracket than your real annual income does. For a single filer in 2026 with a standard W-4, the 22% line on a biweekly check is about <strong>$2,558</strong> gross (the $50,400 top of the 12% bracket plus the $16,100 standard deduction, divided by 26). Below that, overtime is withheld at 12%, the same rate you will actually owe.
          </p>
        </section>

        <section id="worked-example" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Worked example: 12 vs. 30 hours of overtime at $26/hr</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Hypothetical worker: single, paid biweekly at $26 an hour, a standard W-4 with nothing extra on it, overtime at time-and-a-half ($39). Withholding below is computed with the 2026 percentage method in IRS Publication 15-T.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">This paycheck</th>
                  <th className="text-left p-4 font-black text-slate-900">Gross</th>
                  <th className="text-left p-4 font-black text-slate-900">Annualized (× 26)</th>
                  <th className="text-left p-4 font-black text-slate-900">Federal withholding</th>
                  <th className="text-left p-4 font-black text-slate-900">Rate on the overtime dollars</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">80 regular hours</td>
                  <td className="p-4 text-slate-700">$2,080</td>
                  <td className="p-4 text-slate-700">$54,080</td>
                  <td className="p-4 text-slate-700">$165.75</td>
                  <td className="p-4 text-slate-700">n/a</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">+ 12 overtime hours ($468)</td>
                  <td className="p-4 text-slate-700">$2,548</td>
                  <td className="p-4 text-slate-700">$66,248</td>
                  <td className="p-4 text-slate-700">$221.91</td>
                  <td className="p-4 text-slate-700">12.0% ($56.16)</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">+ 30 overtime hours ($1,170)</td>
                  <td className="p-4 text-slate-700">$3,250</td>
                  <td className="p-4 text-slate-700">$84,500</td>
                  <td className="p-4 text-slate-700">$375.38</td>
                  <td className="p-4 text-slate-700">17.9% ($209.63)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The 12-hour check has <strong>no</strong> withholding distortion at all. Its annualized pay, less the standard deduction, is $50,148, still inside the 12% bracket. The 30-hour check does: annualized, it lands in the 22% bracket, so part of the overtime is withheld at 22%.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            If the 30-hour check happens once, real income for the year is $54,080 + $1,170 = $55,250. The overtime adds $140.40 of actual federal income tax (12%). Payroll withheld $209.63, so <strong>$69.23</strong> comes back at filing, before counting the overtime deduction below.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Social Security and Medicare take another 7.65%: $35.80 on the 12 hours, $89.51 on the 30 hours. That part is a real tax, not an estimate, and it does not come back.
          </p>
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl">
            <p className="text-emerald-900 font-semibold">
              What reaches the bank from the overtime, before any state tax: $376.04 of $468 (80%) on the 12-hour check, and $870.86 of $1,170 (74%) on the 30-hour check. The regular 80 hours keep about 84%, because the standard deduction shelters part of them.
            </p>
          </div>
        </section>

        <section id="qualified-deduction" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The 2025-2028 &quot;no tax on overtime&quot; deduction</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            For tax years 2025 through 2028 you can deduct qualified overtime when you file. What qualifies is the <strong>premium</strong>: the extra &quot;half&quot; of time-and-a-half that the federal Fair Labor Standards Act (FLSA) requires for hours over 40 in a workweek. The cap is <strong>$12,500</strong> per return, or <strong>$25,000</strong> on a joint return.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Rule</th>
                  <th className="text-left p-4 font-black text-slate-900">What it means</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Phase-out</td>
                  <td className="p-4 text-slate-700">The cap for your return shrinks by $100 for each full $1,000 of modified AGI above $150,000 ($300,000 joint). A full $12,500 deduction is gone at $275,000; a full $25,000 joint deduction at $550,000.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Who can claim</td>
                  <td className="p-4 text-slate-700">You need a Social Security number valid for employment. If you are married, you generally must file jointly.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">What does not count</td>
                  <td className="p-4 text-slate-700">Overtime owed only under state law, a union contract or company policy, such as daily overtime after 8 hours or the second half of double time. Pay to FLSA-exempt employees does not count either.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">What it does not touch</td>
                  <td className="p-4 text-slate-700">Social Security and Medicare still apply to every overtime dollar. State income tax depends on your state.</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-indigo-600">Where it goes</td>
                  <td className="p-4 text-slate-700">Schedule 1-A, then Form 1040. It is taken after adjusted gross income, so it lowers taxable income but not AGI. You can use it with the standard deduction.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Example: the $26/hr worker averages 5 overtime hours a week all year. That is $10,140 of overtime pay on top of $54,080. The premium is one third of it, 260 hours × $13 = <strong>$3,380</strong>. Deducting it cuts 2026 federal income tax from $5,526.40 to $5,120.80, a saving of <strong>$405.60</strong>. The other $6,760 of overtime pay is taxed as usual.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Paychecks do not adjust on their own.</strong> Your employer keeps withholding on overtime unless you hand in a new Form W-4 with the expected deduction in Step 4(b). If you expect steady overtime in 2027, January is the time to do it. Our <a href="/blog/w4-multiple-jobs-worksheet-decoded/" className="text-indigo-600 font-semibold hover:underline">W-4 walkthrough</a> covers the form. Estimate low, because a deduction you don&apos;t earn leaves you owing.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>States differ.</strong> The National Conference of State Legislatures lists Arizona, Idaho, Iowa, Montana, North Dakota and Oregon as following the federal overtime deduction for 2025-2028. Colorado requires the deduction to be added back from 2026, and Alabama, Georgia, Indiana and Michigan have their own versions. Check your state&apos;s 2026 instructions before you count on it.
          </p>
        </section>

        <section id="w2-reporting" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What to look for on your 2026 W-2</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Starting with 2026 wages, employers must report the total qualified overtime in <strong>Box 12 with code TT</strong>. (For 2025 the IRS did not require it.) The figure is the premium only, and it is shown in full even when it is above the deduction cap.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            The amount you deduct cannot exceed what is on the W-2. If you worked FLSA overtime in 2026 and there is no code TT, or the number looks low, ask the employer for a corrected Form W-2c. The IRS says Form 4852, the usual substitute for a missing W-2, cannot be used for this. A quick check from your pay stubs: hours over 40 in each workweek × half your regular rate.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Each workweek stands alone. Fifty hours one week and 30 the next is 10 overtime hours, even though the two weeks average 40.
          </p>
        </section>

        <section id="bonus-vs-overtime" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How this differs from bonus withholding</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            A bonus is usually a separate, one-off payment, so many employers withhold a flat 22% on it whatever your bracket. Overtime normally rides on your regular check and is withheld through the tables. If your employer does pay overtime separately, the flat 22% can apply to it too, and someone in the 12% bracket gets the difference back at filing. See <button onClick={() => onNavigate?.(ToolType.BLOG_BONUS_TAX)} className="text-indigo-600 hover:underline font-semibold">the bonus tax myth</button> for that math.
          </p>
        </section>

        <section id="reconciliation" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How it reconciles at tax time</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Your return is figured on what you earned for the whole year. If a heavy check was over-withheld, the difference comes back in your refund or reduces what you owe. Overtime that continues all year raises your real income and your real tax bill, at ordinary marginal rates. Only the dollars above a bracket line are taxed at the higher rate, so more overtime never lowers your federal after-tax pay by itself.
          </p>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">FAQ: overtime tax myths</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">Is overtime pay taxed at a higher rate?</h3>
              <p className="text-lg text-slate-700">No. It goes through the same brackets as regular wages, based on your total income for the year. It is taxed at your marginal rate, which is higher than your average rate.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Why did my overtime check show a much bigger deduction?</h3>
              <p className="text-lg text-slate-700">Payroll annualizes each check as if it repeated all year. If that pushes the annualized figure into a higher bracket, part of the check is withheld at the higher rate. In 2026 that starts at about $2,558 gross on a biweekly check for a single filer with a standard W-4.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Will regular overtime push me into a higher tax bracket?</h3>
              <p className="text-lg text-slate-700">It can, but only the dollars above the threshold are taxed at the higher rate. The 22% bracket starts at $50,400 of taxable income for a single filer in 2026, and at $52,025 in 2027.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Is overtime pay tax-free now?</h3>
              <p className="text-lg text-slate-700">No. For 2025 through 2028 you can deduct the overtime premium, up to $12,500 ($25,000 on a joint return), subject to an income phase-out. Social Security and Medicare still apply, state rules vary, and your paycheck changes only if you update your W-4.</p>
            </div>
          </div>
        </section>

        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• IRS Fact Sheet 2026-13, questions and answers on the qualified overtime deduction: <a href="https://www.irs.gov/pub/taxpros/fs-2026-13.pdf" className="text-indigo-600 font-semibold hover:underline">fs-2026-13.pdf</a></li>
            <li>• IRS, 2026 Schedule 1-A (draft): <a href="https://www.irs.gov/pub/irs-dft/f1040s1a--dft.pdf" className="text-indigo-600 font-semibold hover:underline">Schedule 1-A</a></li>
            <li>• IRS Publication 15-T, 2026 withholding tables (percentage method, Worksheet 1A): <a href="https://www.irs.gov/pub/irs-prior/p15t--2026.pdf" className="text-indigo-600 font-semibold hover:underline">p15t 2026</a></li>
            <li>• Treasury regulation on supplemental wages, 26 CFR 31.3402(g)-1: <a href="https://www.law.cornell.edu/cfr/text/26/31.3402(g)-1" className="text-indigo-600 font-semibold hover:underline">law.cornell.edu</a></li>
            <li>• IRS, 2026 instructions for Forms W-2 and W-3 (code TT): <a href="https://www.irs.gov/pub/irs-pdf/iw2w3.pdf" className="text-indigo-600 font-semibold hover:underline">iw2w3.pdf</a></li>
            <li>• IRS, 2027 tax brackets and standard deduction (Rev. Proc. 2026-35): <a href="https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" className="text-indigo-600 font-semibold hover:underline">rp-26-35.pdf</a></li>
            <li>• National Conference of State Legislatures, state treatment of the tips and overtime deductions: <a href="https://www.ncsl.org/state-legislatures-news/details/artmid/1052/articleid/7596/states-weigh-tough-questions-on-deductions-for-tips-and-overtime" className="text-indigo-600 font-semibold hover:underline">ncsl.org</a></li>
          </ul>
          <p className="text-sm text-slate-600">
            This article is educational and is not individualized tax advice.
          </p>
        </section>
      </article>
    </div>
  );
};

export default OvertimeTaxMyth2026;
