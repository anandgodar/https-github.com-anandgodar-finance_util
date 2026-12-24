'use client';

import React from 'react';
import { ToolType } from '../../types';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const LINK = 'text-blue-600 font-semibold hover:underline';

const TOC: [string, string][] = [
  ['what-is-se-tax', 'What self-employment tax is'],
  ['who-pays', 'Who pays it, and who does not'],
  ['how-to-calculate', 'How to calculate it'],
  ['schedule-se', 'Schedule SE line by line (2026)'],
  ['with-a-job', 'If you also have a W-2 job'],
  ['deduction', 'The deduction for half of it'],
  ['additional-medicare', 'Additional Medicare Tax'],
  ['reduce-tax', 'What lowers it and what does not'],
  ['quarterly-payments', 'Paying it during the year'],
  ['faq', 'Frequently asked questions'],
  ['sources', 'Sources'],
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'Do I owe self-employment tax if I got no 1099?',
    a: 'Yes, if your net earnings from self-employment are $400 or more. For payments made in 2026 a client only has to send Form 1099-NEC at $2,000 or more, up from $600 (and $2,100 for payments made in 2027), so more freelance income will arrive without a form. It is still taxable.',
  },
  {
    q: 'Do I owe it if I am on Social Security or over 65?',
    a: 'Yes. There is no age limit. The tax applies to self-employment profit even if you already receive Social Security or Medicare.',
  },
  {
    q: 'Can credits wipe out self-employment tax?',
    a: 'Nonrefundable credits, including the nonrefundable part of the child tax credit, only reduce income tax. Refundable credits, such as the earned income credit and the additional child tax credit, are treated like payments, so they can cover self-employment tax.',
  },
  {
    q: 'Does an LLC lower self-employment tax?',
    a: 'Not by itself. A single-member LLC is taxed like a sole proprietorship unless it elects S corporation status. With that election you pay Social Security and Medicare tax on a reasonable salary instead of on all the profit.',
  },
];

const SelfEmploymentTaxGuide2025: React.FC<BlogProps> = ({ onNavigate }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg p-8 shadow-xl">
        <h1 className="text-4xl font-bold mb-4">
          Self-Employment Tax 2026: How Schedule SE Works, With Examples
        </h1>
        <p className="text-xl mb-6 text-orange-50">
          Self-employment tax is 15.3% of 92.35% of your profit. Here is how the 2026 form gets there, what changes when you also
          have a job, and which deductions lower the bill.
        </p>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => onNavigate?.(ToolType.QUARTERLY_TAX)}
            className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
          >
            Estimate my tax →
          </button>
          <button
            onClick={() => scrollToSection('schedule-se')}
            className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-400 transition-colors"
          >
            See the form lines
          </button>
        </div>
        <p className="mt-6 text-sm text-orange-100">Updated December 2026 · By QuantCurb</p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
          <div className="text-3xl font-bold text-red-600 mb-2">15.3%</div>
          <div className="text-gray-700 font-medium">12.4% Social Security plus 2.9% Medicare</div>
        </div>
        <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
          <div className="text-3xl font-bold text-green-600 mb-2">$184,500</div>
          <div className="text-gray-700 font-medium">2026 cap on earnings for the Social Security part ($192,300 in 2027)</div>
        </div>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
          <div className="text-3xl font-bold text-blue-600 mb-2">$400</div>
          <div className="text-gray-700 font-medium">Net earnings at which the tax starts</div>
        </div>
      </div>

      {/* Table of Contents */}
      <nav className="bg-white border-2 border-gray-200 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Table of Contents</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {TOC.map(([id, label], i) => (
            <button key={id} onClick={() => scrollToSection(id)} className="text-left text-blue-600 hover:text-blue-800 hover:underline font-medium">
              {i + 1}. {label}
            </button>
          ))}
        </div>
      </nav>

      {/* What is SE Tax */}
      <section id="what-is-se-tax" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">What self-employment tax is</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-4">
            It is how self-employed people pay into Social Security and Medicare. An employee has 7.65% taken from each paycheck and
            the employer pays another 7.65%. When you work for yourself you pay both halves. It is separate from income tax and is
            due even if you owe no income tax.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-blue-50 border-2 border-blue-300 p-6 rounded-lg">
              <h3 className="font-bold text-blue-900 mb-3 text-lg">Social Security: 12.4%</h3>
              <ul className="text-gray-700 space-y-2 text-sm">
                <li>• Applies to the first $184,500 of wages and self-employment earnings combined in 2026</li>
                <li>• Most you can pay for 2026: $22,878</li>
                <li>• For 2027 the cap is $192,300, so the most is $23,845</li>
              </ul>
            </div>
            <div className="bg-green-50 border-2 border-green-300 p-6 rounded-lg">
              <h3 className="font-bold text-green-900 mb-3 text-lg">Medicare: 2.9%</h3>
              <ul className="text-gray-700 space-y-2 text-sm">
                <li>• No cap: applies to all net self-employment earnings</li>
                <li>• An extra 0.9% applies above $200,000 (single) or $250,000 (joint)</li>
              </ul>
            </div>
          </div>
          <p className="text-gray-700">
            <strong>Compared with a job:</strong> on $60,000 of wages an employee pays $4,590. On $60,000 of profit a freelancer pays
            $8,478, which is $3,888 more. The gap is what the employer would have paid, minus the 92.35% adjustment.
          </p>
        </div>
      </section>

      {/* Who pays */}
      <section id="who-pays" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Who pays it, and who does not</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-4">
            You file Schedule SE when your <strong>net earnings</strong> are $400 or more. Net earnings are 92.35% of profit, so the
            tax starts at a profit of about $434. A $500 side job with no expenses costs $71.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-bold text-green-900 mb-3 text-lg">Pays self-employment tax</h3>
              <ul className="text-gray-700 space-y-2 text-sm">
                <li>• Sole proprietors, freelancers and independent contractors</li>
                <li>• Gig workers such as drivers and couriers</li>
                <li>• Owners of single-member LLCs that have not elected corporate tax treatment</li>
                <li>• General partners, on their share of partnership business income</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold text-gray-900 mb-3 text-lg">Generally does not</h3>
              <ul className="text-gray-700 space-y-2 text-sm">
                <li>• Rental income from real estate, unless you deal in real estate or provide substantial services to guests, as a hotel does</li>
                <li>• Dividends, interest and capital gains</li>
                <li>• S corporation distributions (the owner&apos;s salary has payroll tax instead)</li>
                <li>• Limited partners, except on guaranteed payments for services</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How to Calculate */}
      <section id="how-to-calculate" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">How to calculate it</h2>
        <div className="prose prose-lg max-w-none">
          <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-6">
            <li>Income minus business expenses = net profit (Schedule C, line 31).</li>
            <li>Net profit × 92.35% = net earnings. This step gives you the same break an employee gets, whose employer share is not taxed as wages.</li>
            <li>Net earnings × 15.3% = self-employment tax, as long as you are under the Social Security cap.</li>
          </ol>
          <div className="bg-green-50 border-2 border-green-300 p-6 rounded-lg mb-6 text-gray-700">
            <h3 className="font-bold text-gray-900 mb-3">Example: $85,000 of income, $15,000 of expenses</h3>
            <p>• Net profit: $70,000</p>
            <p>• Net earnings: $70,000 × 92.35% = $64,645</p>
            <p>• Social Security: $64,645 × 12.4% = $8,016</p>
            <p>• Medicare: $64,645 × 2.9% = $1,875</p>
            <p className="font-bold mt-2">Self-employment tax: $9,891</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 font-bold text-gray-900">Net profit</th>
                  <th className="text-left p-3 font-bold text-gray-900">2026 self-employment tax</th>
                  <th className="text-left p-3 font-bold text-gray-900">Share of profit</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-t border-gray-200"><td className="p-3">$30,000</td><td className="p-3">$4,239</td><td className="p-3">14.1%</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">$60,000</td><td className="p-3">$8,478</td><td className="p-3">14.1%</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">$100,000</td><td className="p-3">$14,130</td><td className="p-3">14.1%</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">$150,000</td><td className="p-3">$21,194</td><td className="p-3">14.1%</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">$250,000</td><td className="p-3">$29,573</td><td className="p-3">11.8%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 mt-4">
            The share drops once profit passes about $199,783, because net earnings then exceed the $184,500 Social Security cap.
          </p>
        </div>
      </section>

      {/* Schedule SE */}
      <section id="schedule-se" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Schedule SE line by line (2026)</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-4">
            There is one version of the form. The old short and long versions (Sections A and B) are gone, so ignore guides that ask
            you to pick one. For a freelancer with only Schedule C income, these are the lines of Part I that matter. The right-hand
            column uses the $70,000 example.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border border-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 font-bold text-gray-900">Line</th>
                  <th className="text-left p-3 font-bold text-gray-900">What goes there</th>
                  <th className="text-left p-3 font-bold text-gray-900">Example</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-t border-gray-200"><td className="p-3">2</td><td className="p-3">Net profit from Schedule C, line 31</td><td className="p-3">$70,000</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">3</td><td className="p-3">Total of lines 1a, 1b and 2 (lines 1a and 1b are for farms)</td><td className="p-3">$70,000</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">4a, 4c, 6</td><td className="p-3">Line 3 × 92.35%. Stop if line 4c is under $400</td><td className="p-3">$64,645</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">7</td><td className="p-3">Social Security cap, printed on the form</td><td className="p-3">$184,500</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">8a to 8d</td><td className="p-3">Social Security wages and tips from your W-2s</td><td className="p-3">$0</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">9</td><td className="p-3">Line 7 minus line 8d: room left under the cap</td><td className="p-3">$184,500</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">10</td><td className="p-3">Smaller of line 6 or line 9 × 12.4%</td><td className="p-3">$8,016</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">11</td><td className="p-3">Line 6 × 2.9%</td><td className="p-3">$1,875</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3 font-semibold">12</td><td className="p-3 font-semibold">Self-employment tax. Goes to Schedule 2, line 4</td><td className="p-3 font-semibold">$9,891</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3 font-semibold">13</td><td className="p-3 font-semibold">Half of line 12. Goes to Schedule 1, line 15</td><td className="p-3 font-semibold">$4,945</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700">
            Part II has optional methods for people with a loss or very low profit. They can raise the Social Security credit you earn
            for the year, at the price of more self-employment tax.
          </p>
        </div>
      </section>

      {/* W-2 plus side income */}
      <section id="with-a-job" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">If you also have a W-2 job</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-4">
            Your wages use up the Social Security cap first. Example: $130,000 of wages plus $80,000 of freelance profit in 2026.
          </p>
          <div className="bg-gray-50 border border-gray-200 p-6 rounded-lg text-gray-700">
            <p>• Net earnings: $80,000 × 92.35% = $73,880</p>
            <p>• Room under the cap: $184,500 − $130,000 = $54,500</p>
            <p>• Social Security: $54,500 × 12.4% = $6,758</p>
            <p>• Medicare: $73,880 × 2.9% = $2,143</p>
            <p className="font-bold mt-2">Self-employment tax: $8,901, instead of $11,304 without the job</p>
          </div>
          <p className="text-gray-700 mt-4">
            The cap is per person. A spouse&apos;s wages do not use up yours.
          </p>
        </div>
      </section>

      {/* Deduction */}
      <section id="deduction" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">The deduction for half of it</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-4">
            You deduct half of your self-employment tax on Schedule 1, line 15, whether or not you itemize. It lowers income tax, not
            the self-employment tax itself. With $70,000 of profit the deduction is $4,945, so adjusted gross income is $65,055.
          </p>
          <p className="text-gray-700">
            That is also why adding 15.3% to your tax bracket overstates what you pay. For a single freelancer with $120,000 of profit
            and the 20% qualified business income deduction, one more $1,000 of profit costs about $305 in federal tax, not the $373
            that 22% plus 15.3% suggests.
          </p>
        </div>
      </section>

      {/* Additional Medicare */}
      <section id="additional-medicare" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Additional Medicare Tax</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-4">
            An extra 0.9% applies when wages plus net self-employment earnings pass $200,000 (single or head of household), $250,000
            (married filing jointly) or $125,000 (married filing separately). These limits do not rise with inflation. It is figured
            on Form 8959, not Schedule SE, and half of it is <strong>not</strong> deductible.
          </p>
          <p className="text-gray-700">
            Example: a single consultant with $250,000 of profit has net earnings of $230,875. The part above $200,000 is $30,875, so
            the extra tax is $278, on top of $29,573 of self-employment tax.
          </p>
        </div>
      </section>

      {/* Reduce */}
      <section id="reduce-tax" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">What lowers it and what does not</h2>
        <div className="prose prose-lg max-w-none">
          <div className="overflow-x-auto mb-4">
            <table className="w-full border border-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 font-bold text-gray-900">Move</th>
                  <th className="text-left p-3 font-bold text-gray-900">Self-employment tax</th>
                  <th className="text-left p-3 font-bold text-gray-900">Income tax</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-t border-gray-200"><td className="p-3">Schedule C expenses (software, mileage, equipment, home office)</td><td className="p-3 font-semibold text-green-700">Lower</td><td className="p-3">Lower</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">S corporation election with a reasonable salary</td><td className="p-3 font-semibold text-green-700">Replaced by payroll tax on the salary</td><td className="p-3">Usually higher (smaller QBI deduction)</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">SEP-IRA or Solo 401(k) contribution</td><td className="p-3 font-semibold text-red-700">No change</td><td className="p-3">Lower</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">Self-employed health insurance deduction</td><td className="p-3 font-semibold text-red-700">No change</td><td className="p-3">Lower</td></tr>
                <tr className="border-t border-gray-200"><td className="p-3">QBI deduction, standard deduction</td><td className="p-3 font-semibold text-red-700">No change</td><td className="p-3">Lower</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700">
            Each $1,000 of extra Schedule C expense saves $141 of self-employment tax while you are under the Social Security cap. See{' '}
            <a href="/blog/tax-deductions-freelancers-2025/" className={LINK}>tax deductions for freelancers</a> for what counts and{' '}
            <a href="/blog/llc-vs-sole-proprietor-2025/" className={LINK}>LLC vs sole proprietor</a> for S corporation numbers after the
            extra costs.
          </p>
        </div>
      </section>

      {/* Quarterly */}
      <section id="quarterly-payments" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Paying it during the year</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700">
            Self-employment tax is part of your estimated payments. The last one for 2026 is due January 15, 2027, and the first for
            2027 is due April 15, 2027. Paying 100% of last year&apos;s total tax (110% if last year&apos;s AGI was over $150,000)
            avoids the underpayment penalty. The{' '}
            <a href="/blog/quarterly-estimated-taxes-complete-guide/" className={LINK}>quarterly estimated tax guide</a> has the
            worked numbers.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {FAQS.map(({ q, a }) => (
            <details key={q} className="border border-gray-200 rounded-lg overflow-hidden">
              <summary className="p-6 bg-gray-50 hover:bg-gray-100 transition-colors font-semibold text-gray-900 cursor-pointer">{q}</summary>
              <p className="p-6 bg-white border-t border-gray-200 text-gray-700">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Sources */}
      <section id="sources" className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Sources</h2>
        <ul className="text-gray-700 space-y-2 text-sm">
          <li>• IRS, 2026 Schedule SE (Form 1040): <a href="https://www.irs.gov/pub/irs-prior/f1040sse--2026.pdf" className={LINK} target="_blank" rel="noopener noreferrer">irs.gov/pub/irs-prior/f1040sse--2026.pdf</a></li>
          <li>• IRS, 2026 Instructions for Schedule SE: <a href="https://www.irs.gov/pub/irs-pdf/i1040sse.pdf" className={LINK} target="_blank" rel="noopener noreferrer">irs.gov/pub/irs-pdf/i1040sse.pdf</a></li>
          <li>• Social Security Administration, Contribution and benefit base (2026 and 2027): <a href="https://www.ssa.gov/oact/cola/cbb.html" className={LINK} target="_blank" rel="noopener noreferrer">ssa.gov/oact/cola/cbb.html</a></li>
          <li>• IRS, Rev. Proc. 2026-35 (2027 figures, including the $2,100 reporting threshold): <a href="https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" className={LINK} target="_blank" rel="noopener noreferrer">irs.gov/pub/irs-drop/rp-26-35.pdf</a></li>
        </ul>
        <p className="text-sm text-gray-600 mt-4">
          Examples are hypothetical and rounded to the dollar. This guide is educational and not individualized tax advice.
        </p>
      </section>

      {/* Final CTA */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg p-8 shadow-xl text-center">
        <h2 className="text-3xl font-bold mb-4">Estimate your own number</h2>
        <p className="text-xl mb-6 text-orange-50">
          The quarterly tax calculator adds self-employment tax and income tax for 2026 and splits the target into payments.
        </p>
        <button
          onClick={() => onNavigate?.(ToolType.QUARTERLY_TAX)}
          className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg"
        >
          Open the calculator →
        </button>
      </div>
    </div>
  );
};

export default SelfEmploymentTaxGuide2025;
