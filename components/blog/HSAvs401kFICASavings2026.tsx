import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const HSAvs401kFICASavings2026: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>⏱️ 8 min read</span>
          <span>•</span>
          <span>🩹 Salary & Taxes</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          401(k) vs. HSA: Why the Same $500 Doesn&apos;t Save You the Same Amount of Tax
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          An HSA contribution made through your employer&apos;s payroll runs through a Section 125 cafeteria plan,
          which keeps it out of Social Security and Medicare wages as well as income tax. A 401(k) contribution only
          skips the income tax. So the same $500, in the same federal bracket, saves $38.25 more in an HSA for most
          workers. Here is the gap at two income levels, for a full year&apos;s limit, and the one thing you give up.
        </p>

        <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-6">
          <p className="text-amber-900 font-semibold">
            Our salary calculator has no separate HSA field. Add a payroll HSA contribution to its
            &quot;Pre-Tax Health Premiums&quot; box: money entered there comes off federal tax and FICA, which is
            how a payroll HSA works. California residents need one extra step, covered below.
          </p>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">See your federal + FICA baseline first</h3>
              <p className="text-sm text-slate-600">
                Run it once with $4,400 as a 401(k) contribution and once with $4,400 in the pre-tax health premiums box.
                The difference in take-home pay is the FICA saving explained here.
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
          <li><button onClick={() => scrollToSection('the-mechanism')} className="text-indigo-600 hover:underline">1. Why HSA and 401(k) aren&apos;t treated the same way</button></li>
          <li><button onClick={() => scrollToSection('worked-example')} className="text-indigo-600 hover:underline">2. Worked example: the same $500, two accounts</button></li>
          <li><button onClick={() => scrollToSection('above-the-cap')} className="text-indigo-600 hover:underline">3. What changes once you're above the Social Security wage base</button></li>
          <li><button onClick={() => scrollToSection('the-catch')} className="text-indigo-600 hover:underline">4. The catch: this only works through payroll</button></li>
          <li><button onClick={() => scrollToSection('how-to-adjust')} className="text-indigo-600 hover:underline">5. How to check it in our calculator, and the state catch</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">6. FAQ</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="the-mechanism" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Why HSA and 401(k) aren&apos;t treated the same way</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Both accounts let you defer income tax on the dollars you contribute. That part is identical, and it&apos;s
            the part most paycheck-deduction guides stop at. The difference is what each type of deduction does to
            your <strong>FICA wages</strong> — the number Social Security (6.2%) and Medicare (1.45%) are actually
            calculated from:
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="font-black text-slate-900 mb-2">401(k) elective deferral</h3>
              <p className="text-slate-700 text-sm leading-relaxed">
                Excluded from <strong>Box 1</strong> (federal taxable wages) on your W-2. Still fully included in{' '}
                <strong>Box 3</strong> (Social Security wages) and <strong>Box 5</strong> (Medicare wages). You pay
                full FICA on every 401(k) dollar, the same as if you&apos;d taken it as cash.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="font-black text-slate-900 mb-2">HSA contribution via payroll</h3>
              <p className="text-slate-700 text-sm leading-relaxed">
                Made through your employer&apos;s <strong>Section 125 cafeteria plan</strong>, the same pre-tax
                mechanism that exempts your health insurance premium from payroll tax. Excluded from Box 1{' '}
                <em>and</em> Box 3 <em>and</em> Box 5. You pay no FICA on it at all.
              </p>
            </div>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The tax code treats the two differently on purpose. The FICA rules count a 401(k)
            deferral as wages in the year you earn it, even though income tax waits until you take the money out.
            IRC §3121(a)(5)(G) leaves payments under a §125 cafeteria plan, HSA contributions among them, out of FICA wages.
          </p>
        </section>

        <section id="worked-example" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Worked example: the same $500, two accounts</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Take a single filer with $70,000 in wages — squarely in the 2026 22% federal bracket ($50,401–$105,700)
            and well under the $184,500 Social Security wage base, so the full 7.65% FICA rate applies to every
            additional dollar. Contribute $500 one of two ways:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Where the $500 goes</th>
                  <th className="text-left p-4 font-black text-slate-900">Federal savings (22%)</th>
                  <th className="text-left p-4 font-black text-slate-900">FICA savings (7.65%)</th>
                  <th className="text-left p-4 font-black text-slate-900">Total tax saved</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">401(k)</td>
                  <td className="p-4 font-mono text-slate-900">$110.00</td>
                  <td className="p-4 font-mono text-slate-900">$0.00</td>
                  <td className="p-4 font-mono font-bold text-slate-900">$110.00</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">HSA (via payroll)</td>
                  <td className="p-4 font-mono text-slate-900">$110.00</td>
                  <td className="p-4 font-mono text-slate-900">$38.25</td>
                  <td className="p-4 font-mono font-bold text-indigo-600">$148.25</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            Identical contribution, identical bracket, identical intent — and the HSA route saves{' '}
            <strong>$38.25 more</strong>, or 35% more in combined tax savings, purely because of the FICA
            exemption. Scale that to a full year&apos;s HSA contribution and the gap becomes real money: maxing
            the 2026 self-only HSA limit of <strong>$4,400</strong> (IRS Revenue Procedure 2025-19) instead of
            putting the same $4,400 into a 401(k) saves an extra <strong>$336.60</strong> in FICA alone, on top of
            whatever federal and state savings both accounts share equally. Family-coverage filers maxing the
            $8,750 family HSA limit the same way save an extra <strong>$669.38</strong> in FICA.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            For 2027 the limits rise to <strong>$4,500</strong> self-only and <strong>$9,000</strong> family (Revenue
            Procedure 2026-24), which puts the extra FICA saving at $344.25 and $688.50. Two things shrink what you can
            put in yourself: money your employer adds to the HSA counts toward the same limit, and you must be covered by
            an HSA-eligible health plan. People aged 55 or older can add $1,000 a year.
          </p>
          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-xl">
            <p className="text-amber-900 font-semibold">
              What you give up: wages that skip Social Security tax also skip your Social Security earnings record. Below
              the wage base, a payroll HSA contribution lowers the earnings your future benefit is figured on by the same
              amount. For $4,400 a year the effect is small, but it isn&apos;t zero.
            </p>
          </div>
        </section>

        <section id="above-the-cap" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">What changes once you&apos;re above the Social Security wage base</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The 7.65% edge above assumes every dollar is still subject to the full Social Security rate. Once your
            wages cross the <strong>$184,500</strong> Social Security wage base for 2026 ($192,300 for 2027), the 6.2% portion stops
            applying to further income — Social Security is done taking its cut for the year, 401(k) or not. Only
            the uncapped <strong>1.45% Medicare</strong> portion is still live, so the HSA edge shrinks from 7.65%
            to 1.45% of the contribution. If you&apos;re also already past the $200,000 Additional Medicare Tax
            withholding threshold, it&apos;s actually 2.35% (1.45% + 0.9%), since Medicare wages in that band carry
            the extra levy too. Same $500 contribution, single filer at $250,000 in wages — squarely in the 2026
            32% bracket ($201,776–$256,225) and already well past both the Social Security cap and the $200,000
            Additional Medicare Tax threshold:
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Where the $500 goes</th>
                  <th className="text-left p-4 font-black text-slate-900">Federal savings (32%)</th>
                  <th className="text-left p-4 font-black text-slate-900">Medicare savings (2.35%)</th>
                  <th className="text-left p-4 font-black text-slate-900">Total tax saved</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">401(k)</td>
                  <td className="p-4 font-mono text-slate-900">$160.00</td>
                  <td className="p-4 font-mono text-slate-900">$0.00</td>
                  <td className="p-4 font-mono font-bold text-slate-900">$160.00</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 text-slate-700">HSA (via payroll)</td>
                  <td className="p-4 font-mono text-slate-900">$160.00</td>
                  <td className="p-4 font-mono text-slate-900">$11.75</td>
                  <td className="p-4 font-mono font-bold text-indigo-600">$171.75</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            The edge is smaller in dollar terms at this income ($11.75 instead of $38.25) but doesn&apos;t
            disappear — it just tracks whichever FICA rate is still live on your next dollar of wages. The one
            group for whom the gap is largest: anyone whose wages sit entirely below the Social Security wage base,
            where the full 7.65% applies to the whole contribution.
          </p>
        </section>

        <section id="the-catch" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">The catch: this only works through payroll</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            The FICA exemption is specifically a payroll mechanic, not a property of HSAs in general. If you
            contribute to your HSA directly — writing a check or transferring money yourself, then taking the
            above-the-line deduction on Schedule 1 when you file — you still get the federal (and usually state)
            income-tax deduction, but <strong>you already paid FICA on that money when it was withheld from your
            paycheck as regular wages</strong>. There&apos;s no mechanism to claim it back. The FICA savings this
            piece describes exist only for contributions made by payroll deduction into an employer-sponsored HSA,
            under your employer&apos;s Section 125 plan — the same channel a 401(k) deferral or a pre-tax health
            insurance premium runs through, just with a wider tax exemption attached.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            One more wrinkle worth naming: an employer HSA <em>match</em> or direct employer contribution is
            already outside both employee wages and FICA wages entirely — it was never yours to be taxed on in the
            first place, so it doesn&apos;t factor into either side of this comparison.
          </p>
        </section>

        <section id="how-to-adjust" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">How to check it in our calculator, and the state catch</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Add your yearly payroll HSA contribution to any health premiums in the &quot;Pre-Tax Health Premiums&quot; box.
            Don&apos;t enter HSA money you transfer yourself: you have already paid FICA on that.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            If your pay straddles the wage base, the saving is a mix. On $184,700 of wages, a $500 contribution takes $300
            off the part still under the $184,500 cap (7.65%) and $200 off the part above it (1.45%), for{' '}
            <strong>$25.85</strong> of FICA.
          </p>
          <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-6">
            <p className="text-amber-900 font-semibold">
              Two states don&apos;t give the income-tax break. California&apos;s return instructions say its law
              &quot;does not conform&quot; to the federal HSA deduction. New Jersey taxes pay you give up through a cafeteria
              plan, with 401(k) deferrals the exception. The federal and FICA savings still count there. Our calculator
              already keeps this box out of New Jersey&apos;s tax break. For California it doesn&apos;t, so its state tax
              figure will be a little low if you add an HSA contribution.
            </p>
          </div>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">FAQ: HSA vs. 401(k) FICA savings</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">Does this mean I should put an HSA before my 401(k)?</h3>
              <p className="text-lg text-slate-700">On tax alone, a payroll HSA dollar beats a traditional 401(k) dollar that gets no employer match: it saves FICA as well, and withdrawals for qualified medical costs are tax-free. A 401(k) match is worth more than either, so take that first. The HSA also has a much lower limit, and before age 65 a withdrawal for anything other than medical costs is taxed and carries a 20% penalty. Money you may need for other things belongs elsewhere.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Does a Roth 401(k) change this?</h3>
              <p className="text-lg text-slate-700">No. Roth 401(k) contributions are already after-tax for federal income tax, and like traditional 401(k) contributions, they were never exempt from FICA either way. The FICA comparison in this piece is specifically about pre-tax payroll deductions, which only the HSA (and a traditional 401(k), for federal tax only) qualifies as.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">What about an FSA — does it get the same FICA break?</h3>
              <p className="text-lg text-slate-700">Yes. A Flexible Spending Account also runs through the Section 125 cafeteria plan, so payroll FSA contributions are exempt from FICA wages the same way an HSA is. The mechanism in this piece applies to any true Section 125 benefit, not HSAs specifically — HSA is simply the one most often compared directly against a 401(k) in &quot;where should my next dollar go&quot; advice.</p>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Is it too late to add to my HSA for 2026?</h3>
              <p className="text-lg text-slate-700">No. You can contribute for 2026 yourself until the April 15, 2027 filing deadline. That money gets the federal income-tax deduction but not the FICA saving, which only comes through payroll.</p>
            </div>
          </div>
        </section>
        <section id="sources" className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="space-y-2 text-slate-700">
            <li>• IRS Publication 969, Health Savings Accounts: <a href="https://www.irs.gov/publications/p969" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">irs.gov/publications/p969</a></li>
            <li>• IRS Topic no. 424, 401(k) plans (deferrals stay in Social Security and Medicare wages): <a href="https://www.irs.gov/taxtopics/tc424" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">irs.gov/taxtopics/tc424</a></li>
            <li>• 26 U.S. Code § 3121, FICA wages (cafeteria plan exclusion): <a href="https://www.law.cornell.edu/uscode/text/26/3121" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">law.cornell.edu/uscode/text/26/3121</a></li>
            <li>• California FTB, Schedule CA (540) instructions (HSA): <a href="https://www.ftb.ca.gov/forms/2025/2025-540-ca-instructions.html" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">ftb.ca.gov</a></li>
            <li>• New Jersey Division of Taxation, TB-39(R), Cafeteria Plans: <a href="https://www.nj.gov/treasury/taxation/pdf/pubs/tb/tb39r.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">nj.gov</a></li>
            <li>• IRS Rev. Proc. 2026-24 (2027 HSA limits): <a href="https://www.irs.gov/pub/irs-drop/rp-26-24.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">irs.gov/pub/irs-drop/rp-26-24.pdf</a></li>
            <li>• IRS Rev. Proc. 2025-19 (2026 HSA limits): <a href="https://www.irs.gov/pub/irs-drop/rp-25-19.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">irs.gov/pub/irs-drop/rp-25-19.pdf</a></li>
            <li>• Social Security Administration, 2026 and 2027 wage base: <a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">ssa.gov/news/en/cola/factsheets/2027.html</a></li>
          </ul>
        </section>
      </article>
    </div>
  );
};

export default HSAvs401kFICASavings2026;
