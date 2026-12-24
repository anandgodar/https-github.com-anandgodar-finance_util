import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const StatePayrollTaxGap2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>⏱️ 7 min read</span>
          <span>•</span>
          <span>🩺 Salary & Taxes</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          State Disability &amp; Paid Leave Payroll Taxes: 2026 and 2027 Rates by State
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          In thirteen states a paycheck carries one more deduction after federal tax, state tax and FICA: a contribution
          to state disability insurance or paid family and medical leave. It ranges from about $320 to $1,110 a year on an
          $80,000 salary. Maryland becomes the fourteenth on January 1, 2027, and California, New York, New Jersey,
          Washington and Rhode Island all raise their rates that day. Here is each state&apos;s employee rate and wage cap
          for both years.
        </p>

        <div className="bg-slate-50 border-l-4 border-indigo-500 rounded-r-xl p-6">
          <p className="text-slate-800 font-semibold">
            Our salary calculator already includes these deductions at 2026 rates for all thirteen states. They sit inside
            its state figure, labelled &quot;State Tax + Payroll Contributions&quot;, so don&apos;t subtract them a second
            time. It doesn&apos;t use the 2027 rates or Maryland&apos;s new contribution yet.
          </p>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">See the whole paycheck, contribution included</h3>
              <p className="text-sm text-slate-600">
                Pick your state and salary to see 2026 take-home pay after federal tax, state tax, FICA and the state
                contributions listed below.
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.SALARY_CALC)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use the Salary Calculator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('the-six-states')} className="text-indigo-600 hover:underline">1. Employee rates and wage caps, 2026 and 2027</button></li>
          <li><button onClick={() => scrollToSection('worked-example')} className="text-indigo-600 hover:underline">2. What it costs at $80,000, $150,000 and $250,000</button></li>
          <li><button onClick={() => scrollToSection('maryland')} className="text-indigo-600 hover:underline">3. Maryland&apos;s new deduction in January 2027</button></li>
          <li><button onClick={() => scrollToSection('washington-two-deductions')} className="text-indigo-600 hover:underline">4. Washington is two separate deductions</button></li>
          <li><button onClick={() => scrollToSection('two-employers')} className="text-indigo-600 hover:underline">5. Two employers in one year: who can get money back</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">6. FAQ</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="the-six-states" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Employee rates and wage caps, 2026 and 2027</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            These are the shares that can come out of <strong>your</strong> pay, not the total premium. Where it says
            &quot;up to&quot;, the employer may choose to cover some or all of it. The arrow in the last column is the cap for
            2026, then 2027.
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">State</th>
                  <th className="text-left p-4 font-black text-slate-900">Program</th>
                  <th className="text-left p-4 font-black text-slate-900">Employee rate, 2026</th>
                  <th className="text-left p-4 font-black text-slate-900">Employee rate, 2027</th>
                  <th className="text-left p-4 font-black text-slate-900">Wage cap</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">California</td><td className="p-4 text-slate-700">SDI (disability and paid family leave together)</td><td className="p-4 font-mono text-slate-900">1.3%</td><td className="p-4 font-mono text-slate-900">1.4%</td><td className="p-4 font-mono text-slate-900">No cap</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">New York</td><td className="p-4 text-slate-700">Paid Family Leave</td><td className="p-4 font-mono text-slate-900">0.432%, max $411.91</td><td className="p-4 font-mono text-slate-900">0.452%, max $451.81</td><td className="p-4 font-mono text-slate-900">Dollar maximum</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">New York</td><td className="p-4 text-slate-700">Disability benefits (DBL)</td><td className="p-4 font-mono text-slate-900">0.5%, max 60¢ a week</td><td className="p-4 font-mono text-slate-900">Not found</td><td className="p-4 font-mono text-slate-900">Dollar maximum</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">New Jersey</td><td className="p-4 text-slate-700">Temporary disability (TDI)</td><td className="p-4 font-mono text-slate-900">0.19%</td><td className="p-4 font-mono text-slate-900">0.24%</td><td className="p-4 font-mono text-slate-900">$171,100 → $177,100</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">New Jersey</td><td className="p-4 text-slate-700">Family leave (FLI)</td><td className="p-4 font-mono text-slate-900">0.23%</td><td className="p-4 font-mono text-slate-900">0.24%</td><td className="p-4 font-mono text-slate-900">$171,100 → $177,100</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Washington</td><td className="p-4 text-slate-700">Paid Family &amp; Medical Leave</td><td className="p-4 font-mono text-slate-900">0.807%</td><td className="p-4 font-mono text-slate-900">0.848%</td><td className="p-4 font-mono text-slate-900">$184,500 → $192,300</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Washington</td><td className="p-4 text-slate-700">WA Cares (long-term care)</td><td className="p-4 font-mono text-slate-900">0.58%</td><td className="p-4 font-mono text-slate-900">0.58%*</td><td className="p-4 font-mono text-slate-900">No cap</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Colorado</td><td className="p-4 text-slate-700">FAMLI</td><td className="p-4 font-mono text-slate-900">0.44%</td><td className="p-4 font-mono text-slate-900">0.43%</td><td className="p-4 font-mono text-slate-900">$184,500 → $192,300</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Massachusetts</td><td className="p-4 text-slate-700">PFML</td><td className="p-4 font-mono text-slate-900">Up to 0.46%</td><td className="p-4 font-mono text-slate-900">Up to 0.46%</td><td className="p-4 font-mono text-slate-900">$184,500 → $192,300</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Connecticut</td><td className="p-4 text-slate-700">CT Paid Leave</td><td className="p-4 font-mono text-slate-900">0.5%</td><td className="p-4 font-mono text-slate-900">0.5%</td><td className="p-4 font-mono text-slate-900">$184,500 → $192,300</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Oregon</td><td className="p-4 text-slate-700">Paid Leave Oregon</td><td className="p-4 font-mono text-slate-900">0.6%</td><td className="p-4 font-mono text-slate-900">0.6%</td><td className="p-4 font-mono text-slate-900">$184,500 → $192,300</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Minnesota</td><td className="p-4 text-slate-700">Minnesota Paid Leave</td><td className="p-4 font-mono text-slate-900">Up to 0.44%</td><td className="p-4 font-mono text-slate-900">Up to 0.44%</td><td className="p-4 font-mono text-slate-900">$184,500 → $192,300</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Maine</td><td className="p-4 text-slate-700">Paid Family &amp; Medical Leave</td><td className="p-4 font-mono text-slate-900">Up to 0.5%</td><td className="p-4 font-mono text-slate-900">Up to 0.5%</td><td className="p-4 font-mono text-slate-900">$184,500 → $192,300</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Delaware</td><td className="p-4 text-slate-700">Delaware Paid Leave</td><td className="p-4 font-mono text-slate-900">Up to 0.4%</td><td className="p-4 font-mono text-slate-900">Not found</td><td className="p-4 font-mono text-slate-900">Social Security base</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Rhode Island</td><td className="p-4 text-slate-700">TDI (includes caregiver leave)</td><td className="p-4 font-mono text-slate-900">1.1%</td><td className="p-4 font-mono text-slate-900">1.2%</td><td className="p-4 font-mono text-slate-900">$100,000 both years</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Hawaii</td><td className="p-4 text-slate-700">Temporary disability (TDI)</td><td className="p-4 font-mono text-slate-900">Up to 0.5%, max $7.50 a week</td><td className="p-4 font-mono text-slate-900">Not found</td><td className="p-4 font-mono text-slate-900">$1,500.21 a week (2026)</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Maryland</td><td className="p-4 text-slate-700">FAMLI, starts January 1, 2027</td><td className="p-4 font-mono text-slate-900">None</td><td className="p-4 font-mono text-slate-900">Up to 0.45%</td><td className="p-4 font-mono text-slate-900">$192,300 (2027)</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-500 text-sm">
            Checked December 24, 2026. &quot;Not found&quot; means we could not find the state&apos;s 2027 figure on its own site
            that day. *WA Cares lists 0.58% with no end date. Employers can use an approved private plan in several of these
            states, and the deduction may then differ. New Jersey workers also pay 0.425% of the first $44,800 of 2026 wages
            ($46,400 in 2027) for unemployment and workforce funds. The District of Columbia&apos;s paid family leave is funded
            by employers, so nothing comes out of a DC paycheck for it.
          </p>
        </section>

        <section id="worked-example" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What it costs at $80,000, $150,000 and $250,000</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Each figure is the employee rate times wages up to the cap, for a full year at one job:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">State</th>
                  <th className="text-right p-4 font-black text-slate-900">2026, $80,000</th>
                  <th className="text-right p-4 font-black text-slate-900">2026, $150,000</th>
                  <th className="text-right p-4 font-black text-slate-900">2026, $250,000</th>
                  <th className="text-right p-4 font-black text-slate-900">2027, $80,000</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Washington</td><td className="p-4 font-mono text-slate-900 text-right">$1,110</td><td className="p-4 font-mono text-slate-900 text-right">$2,081</td><td className="p-4 font-mono text-slate-900 text-right">$2,939</td><td className="p-4 font-mono text-slate-900 text-right">$1,143</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">California</td><td className="p-4 font-mono text-slate-900 text-right">$1,040</td><td className="p-4 font-mono text-slate-900 text-right">$1,950</td><td className="p-4 font-mono text-slate-900 text-right">$3,250</td><td className="p-4 font-mono text-slate-900 text-right">$1,120</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Rhode Island</td><td className="p-4 font-mono text-slate-900 text-right">$880</td><td className="p-4 font-mono text-slate-900 text-right">$1,100</td><td className="p-4 font-mono text-slate-900 text-right">$1,100</td><td className="p-4 font-mono text-slate-900 text-right">$960</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Oregon</td><td className="p-4 font-mono text-slate-900 text-right">$480</td><td className="p-4 font-mono text-slate-900 text-right">$900</td><td className="p-4 font-mono text-slate-900 text-right">$1,107</td><td className="p-4 font-mono text-slate-900 text-right">$480</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Connecticut</td><td className="p-4 font-mono text-slate-900 text-right">$400</td><td className="p-4 font-mono text-slate-900 text-right">$750</td><td className="p-4 font-mono text-slate-900 text-right">$923</td><td className="p-4 font-mono text-slate-900 text-right">$400</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Maine (employee maximum)</td><td className="p-4 font-mono text-slate-900 text-right">$400</td><td className="p-4 font-mono text-slate-900 text-right">$750</td><td className="p-4 font-mono text-slate-900 text-right">$923</td><td className="p-4 font-mono text-slate-900 text-right">$400</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Hawaii (employee maximum)</td><td className="p-4 font-mono text-slate-900 text-right">$390</td><td className="p-4 font-mono text-slate-900 text-right">$390</td><td className="p-4 font-mono text-slate-900 text-right">$390</td><td className="p-4 font-mono text-slate-900 text-right">not found</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">New York (PFL plus DBL)</td><td className="p-4 font-mono text-slate-900 text-right">$377</td><td className="p-4 font-mono text-slate-900 text-right">$443</td><td className="p-4 font-mono text-slate-900 text-right">$443</td><td className="p-4 font-mono text-slate-900 text-right">$393</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Massachusetts (employee maximum)</td><td className="p-4 font-mono text-slate-900 text-right">$368</td><td className="p-4 font-mono text-slate-900 text-right">$690</td><td className="p-4 font-mono text-slate-900 text-right">$849</td><td className="p-4 font-mono text-slate-900 text-right">$368</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Colorado</td><td className="p-4 font-mono text-slate-900 text-right">$352</td><td className="p-4 font-mono text-slate-900 text-right">$660</td><td className="p-4 font-mono text-slate-900 text-right">$812</td><td className="p-4 font-mono text-slate-900 text-right">$344</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Minnesota (employee maximum)</td><td className="p-4 font-mono text-slate-900 text-right">$352</td><td className="p-4 font-mono text-slate-900 text-right">$660</td><td className="p-4 font-mono text-slate-900 text-right">$812</td><td className="p-4 font-mono text-slate-900 text-right">$352</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">New Jersey (TDI plus FLI)</td><td className="p-4 font-mono text-slate-900 text-right">$336</td><td className="p-4 font-mono text-slate-900 text-right">$630</td><td className="p-4 font-mono text-slate-900 text-right">$719</td><td className="p-4 font-mono text-slate-900 text-right">$384</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Delaware (employee maximum)</td><td className="p-4 font-mono text-slate-900 text-right">$320</td><td className="p-4 font-mono text-slate-900 text-right">$600</td><td className="p-4 font-mono text-slate-900 text-right">$738</td><td className="p-4 font-mono text-slate-900 text-right">not found</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Maryland (from 2027)</td><td className="p-4 font-mono text-slate-900 text-right">$0</td><td className="p-4 font-mono text-slate-900 text-right">$0</td><td className="p-4 font-mono text-slate-900 text-right">$0</td><td className="p-4 font-mono text-slate-900 text-right">$360</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The cap matters more than the rate once pay is high. At $250,000 a California worker pays $3,250 for 2026,
            because SDI has had no wage limit since 2024. A New York worker on the same salary pays $443, because both New
            York deductions stop at a dollar maximum.
          </p>
        </section>

        <section id="maryland" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Maryland&apos;s new deduction in January 2027</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Maryland employers start payroll deductions for the state&apos;s Family and Medical Leave Insurance program
            (FAMLI) on January 1, 2027. The total rate is 0.9% of wages up to the Social Security cap, and an employer may
            take up to half, 0.45%, from your pay. On $80,000 that is $360 a year, or $13.85 on a biweekly check. An employer
            with fewer than 15 employees doesn&apos;t owe the employer half, but can still withhold yours. An employer may
            also pay your half for you, so ask before you assume the full amount.
          </p>
        </section>

        <section id="washington-two-deductions" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Washington is two separate deductions</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Washington has two programs on one paycheck. <strong>Paid Family &amp; Medical Leave</strong> charges a total
            premium of 1.13% of wages in 2026, and employees pay 71.43% of it, about 0.807% of wages, up to the Social Security
            cap. For 2027 the premium is 1.2% and the employee share 70.7%, about 0.848%. The <strong>WA Cares Fund</strong>{' '}
            charges a flat 0.58%, all from the employee, with no cap. On $80,000 in 2026 that is $646 plus $464. Workers with an
            approved WA Cares exemption don&apos;t pay the second one, but only after they give their employer the approval letter.
          </p>
        </section>

        <section id="two-employers" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Two employers in one year: who can get money back</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Each employer applies the cap to its own wages only, so changing jobs can take you past a state cap the same way it
            does for <a href="/blog/excess-social-security-tax-refund-multiple-employers/" className="text-indigo-600 font-semibold hover:underline">Social Security tax</a>.
            The rules for getting it back differ by state:
          </p>
          <ul className="list-disc pl-6 space-y-3 text-lg text-slate-700">
            <li>
              <strong>New Jersey:</strong> claim it on Form NJ-2450 with your NJ-1040. By our calculation from the 2026 rates
              and wage bases, the most one person should pay is $325.09 for disability, $393.53 for family leave and $190.40
              for unemployment and workforce funds. If a single employer took more than that, the form sends you back to that
              employer.
            </li>
            <li>
              <strong>California:</strong> there is nothing to claim any more. The wage limit ended on January 1, 2024, so
              every dollar of wages is subject to SDI, and the Franchise Tax Board removed the &quot;excess SDI&quot; line from
              the state return. Guides that still describe that credit are out of date.
            </li>
            <li>
              <strong>Other capped states:</strong> we have not confirmed a refund route for each one. Ask the program, with
              both W-2s in hand.
            </li>
          </ul>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">FAQ: state disability &amp; paid-leave payroll tax</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">Is this the same thing as FICA?</h3>
              <p className="text-lg text-slate-700">No. FICA is the federal Social Security and Medicare tax and applies in every state. These contributions go to a state program, at a state rate, and show up as their own line on your pay stub.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Do I get this money back at tax time?</h3>
              <p className="text-lg text-slate-700">Usually not. It works like an insurance premium: you pay it whether or not you claim. The exception is over-withholding across two or more employers in a state with a cap, covered above.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">What are these called on a pay stub?</h3>
              <p className="text-lg text-slate-700">Common labels are CASDI, NY PFL and NY DBL or SDI, NJ TDI or DI and FLI, WA PFML and WA Cares, CO FAMLI, MA PFML, CT PFL, OR PFML and RI TDI. If you work in one of these states and see no such line, your employer may be covering your share or using a private plan. Ask payroll.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Does it depend on where I live or where I work?</h3>
              <p className="text-lg text-slate-700">These programs follow the state your work is based in, not the state on your driver&apos;s license. Someone who lives in New Hampshire and works in Massachusetts pays the Massachusetts contribution.</p>
            </div>
          </div>
        </section>
        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• California EDD, contribution rates (SDI 2026 and 2027, no wage limit): <a href="https://edd.ca.gov/en/Payroll_Taxes/Rates_and_Withholding" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">edd.ca.gov</a></li>
            <li>• California FTB, excess SDI line removed from the return: <a href="https://www.ftb.ca.gov/forms/whats-new.html" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">ftb.ca.gov</a></li>
            <li>• New York DFS, 2027 Paid Family Leave rate decision: <a href="https://www.dfs.ny.gov/apps-and-licensing/health-insurers/pfl-rate-decision-2027-page" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">dfs.ny.gov</a></li>
            <li>• New Jersey Department of Labor, 2026 and 2027 worker rates and wage bases: <a href="https://www.nj.gov/labor/ea/employer-services/rate-info" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">nj.gov/labor</a></li>
            <li>• New Jersey Division of Taxation, Form NJ-2450: <a href="https://www.nj.gov/treasury/taxation/pdf/current/2450.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">nj.gov/treasury</a></li>
            <li>• Washington ESD, 2027 Paid Leave premium: <a href="https://esd.wa.gov/node/3525" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">esd.wa.gov</a></li>
            <li>• WA Cares Fund, employer information: <a href="https://wacaresfund.wa.gov/employers" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">wacaresfund.wa.gov</a></li>
            <li>• Colorado FAMLI Division, 2027 premium notice: <a href="https://content.govdelivery.com/accounts/CODLE/bulletins/42ffc1a" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">content.govdelivery.com</a></li>
            <li>• Massachusetts DFML, 2026 and 2027 contribution rates: <a href="https://www.mass.gov/info-details/calculate-employer-paid-family-and-medical-leave-contributions" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">mass.gov</a></li>
            <li>• CT Paid Leave Authority, contributions: <a href="https://www.ctpaidleave.org/how-ct-paid-leave-works/contributions" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">ctpaidleave.org</a></li>
            <li>• Oregon Employment Department, 2027 rates: <a href="https://www.oregon.gov/employ/NewsAndMedia/Documents/2026-11-16-Press-Release-UI-tax-rates-decreasing-in-2027.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">oregon.gov/employ</a></li>
            <li>• Minnesota DEED, 2027 Paid Leave premium: <a href="https://content.govdelivery.com/accounts/MNDEED/bulletins/422fdf7" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">content.govdelivery.com</a></li>
            <li>• Maine Paid Family and Medical Leave, employer FAQ: <a href="https://www.maine.gov/paidleave/docs/2026/employers/faq/employerFAQenglish.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">maine.gov/paidleave</a></li>
            <li>• Delaware Department of Labor, Paid Leave employer guide: <a href="https://laborfiles.delaware.gov/main/pfl/Employer_and_TPAs_Guide_to_DPL.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">laborfiles.delaware.gov</a></li>
            <li>• Rhode Island DLT, 2027 TDI rate: <a href="https://dlt.ri.gov/press-releases/2027-tax-rates-unemployment-insurance-and-temporary-disability-insurance" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">dlt.ri.gov</a></li>
            <li>• Hawaii DLIR, 2026 maximum weekly wage base: <a href="https://labor.hawaii.gov/dcd/files/2025/12/2026-Maximum-Weekly-Wage-Base.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">labor.hawaii.gov</a></li>
            <li>• Maryland Department of Labor, FAMLI contributions: <a href="https://paidleave.maryland.gov/employers/make-contributions/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">paidleave.maryland.gov</a></li>
            <li>• Social Security Administration, 2027 wage base: <a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">ssa.gov</a></li>
            <li>• DC Office of Paid Family Leave, FAQ (nothing taken from workers&apos; pay): <a href="https://dcpaidfamilyleave.dc.gov/frequently-asked-questions/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">dcpaidfamilyleave.dc.gov</a></li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default StatePayrollTaxGap2026;
