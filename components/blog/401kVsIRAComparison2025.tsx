'use client';


import React from 'react';
import { ToolType } from '../../types';
import AdPlacement from '../AdPlacement';

interface BlogProps {
  onNavigate?: (tool: ToolType) => void;
}

const FourZeroOneKVsIRAComparison2025: React.FC<BlogProps> = ({ onNavigate }) => {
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
          <span>🎯 Retirement Planning</span>
        </div>

        <h1 className="text-5xl font-black text-slate-900 leading-tight">
          401(k) vs. IRA: 2026 and 2027 Limits, Match, and Which to Fund First
        </h1>

        <p className="text-xl text-slate-600 leading-relaxed">
          You can use both in the same year. A 401(k) takes <strong>$24,500</strong> of your pay in 2026 and <strong>$25,500</strong> in 2027, and may come with a match. An IRA takes <strong>$7,500</strong> in either year and lets you pick the investments. For most people the order is: 401(k) up to the match, then the IRA, then more 401(k).
        </p>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Compare Retirement Accounts
              </h3>
              <p className="text-sm text-slate-600">
                The optimizer projects a 401(k) with a match, a traditional IRA and a Roth IRA from the same contribution
              </p>
            </div>
            <button
              onClick={() => onNavigate?.(ToolType.RETIREMENT_OPTIMIZER)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition whitespace-nowrap"
            >
              Use Retirement Calculator →
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-lg font-black text-slate-900 mb-4">📋 Table of Contents</h2>
        <ol className="space-y-2 text-sm">
          <li><button onClick={() => scrollToSection('overview')} className="text-indigo-600 hover:underline">1. 401(k) vs IRA: Quick Comparison Overview</button></li>
          <li><button onClick={() => scrollToSection('contribution-limits')} className="text-indigo-600 hover:underline">2. Contribution limits for 2026 and 2027</button></li>
          <li><button onClick={() => scrollToSection('employer-match')} className="text-indigo-600 hover:underline">3. Employer Match: The 401(k) Advantage</button></li>
          <li><button onClick={() => scrollToSection('tax-benefits')} className="text-indigo-600 hover:underline">4. Tax Benefits: Traditional vs Roth</button></li>
          <li><button onClick={() => scrollToSection('withdrawal-rules')} className="text-indigo-600 hover:underline">5. Withdrawal Rules: 401(k) vs IRA</button></li>
          <li><button onClick={() => scrollToSection('which-better')} className="text-indigo-600 hover:underline">6. Which is Better? 401(k) vs IRA Decision Guide</button></li>
          <li><button onClick={() => scrollToSection('can-have-both')} className="text-indigo-600 hover:underline">7. Can You Have Both? Using 401(k) and IRA Together</button></li>
          <li><button onClick={() => scrollToSection('faq')} className="text-indigo-600 hover:underline">8. Frequently Asked Questions</button></li>
          <li><button onClick={() => scrollToSection('sources')} className="text-indigo-600 hover:underline">9. Sources</button></li>
        </ol>
      </nav>

      <article className="prose prose-lg max-w-none space-y-12">
        <section id="overview" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">401(k) vs IRA: Quick Comparison Overview</h2>

          <p className="text-lg text-slate-700 leading-relaxed">
            The main differences in one table: </p>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Feature</th>
                  <th className="text-left p-4 font-black text-slate-900">401(k)</th>
                  <th className="text-left p-4 font-black text-slate-900">IRA</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">2026 Contribution Limit</td>
                  <td className="p-4 text-slate-700">$24,500 ($32,500 if 50+; $35,750 at ages 60 to 63)</td>
                  <td className="p-4 text-slate-700">$7,500 ($8,600 if 50+)</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">2027 Contribution Limit</td>
                  <td className="p-4 text-slate-700">$25,500 ($34,000 if 50+; $37,250 at ages 60 to 63)</td>
                  <td className="p-4 text-slate-700">$7,500 ($8,600 if 50+)</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Employer Match</td>
                  <td className="p-4 text-slate-700">✅ Yes (common)</td>
                  <td className="p-4 text-slate-700">❌ No</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Income Limits</td>
                  <td className="p-4 text-slate-700">None</td>
                  <td className="p-4 text-slate-700">Roth contributions and the Traditional deduction both phase out</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Investment Options</td>
                  <td className="p-4 text-slate-700">Limited (employer chooses)</td>
                  <td className="p-4 text-slate-700">Broad (most stocks, bonds, and funds at your chosen provider)</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Early Withdrawal Penalty</td>
                  <td className="p-4 text-slate-700">10% (before 59½; age 55 exception after leaving your job)</td>
                  <td className="p-4 text-slate-700">10% (before 59½, with some IRA-only exceptions)</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Required Minimum Distributions</td>
                  <td className="p-4 text-slate-700">Traditional: from 73, or 75 if born in 1960 or later; Roth 401(k): none (since 2024)</td>
                  <td className="p-4 text-slate-700">Traditional: from 73, or 75 if born in 1960 or later; Roth: none</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="contribution-limits" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Contribution limits for 2026 and 2027</h2>

          <p className="text-lg text-slate-700 leading-relaxed">
            The two limits are separate, so using one does not reduce the other. </p>

          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-xl">
            <p className="text-indigo-900 font-semibold text-lg mb-2">💡 Limits for 2026, with 2027 in brackets</p>
            <ul className="space-y-2 text-indigo-800">
              <li>• <strong>401(k), your own pay:</strong> $24,500 [2027: $25,500], plus $8,000 from age 50 [$8,500], or $11,250 at 60 to 63 [$11,750]</li>
              <li>• <strong>IRA:</strong> $7,500, plus $1,100 from age 50 [same for 2027]</li>
              <li>• <strong>401(k), you and your employer together:</strong> $72,000, not counting catch-up [2027: $75,000]</li>
              
            </ul>
          </div>

          <h3 className="text-2xl font-black text-slate-900 mt-8">401(k) Contribution Limits</h3>

          <p className="text-lg text-slate-700 leading-relaxed">
            The employee limit covers only what comes out of your pay. The match does not count toward it. If you have more than one 401(k) or 403(b) in a year, one limit is shared across all of them. The higher catch-up at 60 to 63 is for people who turn 60, 61, 62 or 63 during the year. </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Starting in 2026, some catch-up contributions must go in as Roth. The rule applies if you earned more than <strong>$150,000</strong> from the same employer in 2025 (for 2026 catch-ups), or more than <strong>$155,000</strong> in 2026 (for 2027 catch-ups).
          </p>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h4 className="font-bold text-slate-900 text-lg mb-3">401(k) Contribution Example</h4>
            <p className="text-slate-700 mb-3">
              Hypothetical example: if you earn $100,000 and contribute $24,500 to your 401(k), plus your employer matches $5,000:
            </p>
            <ul className="space-y-1 text-slate-700">
              <li>• Your contribution: $24,500 (counts toward the employee limit)</li>
              <li>• Employer match: $5,000 (doesn't count toward the employee limit)</li>
              <li>• Total added this year: $29,500</li>
            </ul>
          </div>

          <h3 className="text-2xl font-black text-slate-900 mt-8">IRA Contribution Limits</h3>

          <p className="text-lg text-slate-700 leading-relaxed">
            The $7,500 covers all your IRAs combined, Traditional and Roth. It can&apos;t exceed your taxable compensation, although a working spouse&apos;s income can support a spousal IRA on a joint return. You have until April 15, 2027 to contribute for 2026. Your 401(k) has no such grace period: 2026 deferrals come from 2026 pay.
          </p>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-xl">
            <p className="text-yellow-900 font-semibold text-lg mb-2">⚠️ Roth IRA Income Limits</p>
            <p className="text-yellow-800">
              Roth IRA contributions phase out based on modified AGI:
            </p>
            <ul className="mt-2 space-y-1 text-yellow-800">
              <li>• Single or head of household: $153,000 to $168,000 in 2026; $158,000 to $173,000 in 2027</li>
              <li>• Married filing jointly: $242,000 to $252,000 in 2026; $250,000 to $260,000 in 2027</li>
            </ul>
            <p className="mt-3 text-yellow-800">
              Above the range you can still contribute to a Traditional IRA, but with a 401(k) at work you will not get a deduction at that income.
            </p>
          </div>
        </section>

        <section id="employer-match" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Employer Match: The 401(k) Advantage</h2>

          <p className="text-lg text-slate-700 leading-relaxed">
            A match is part of your pay that you only receive if you contribute. No IRA offers one.
          </p>

          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl">
            <p className="text-emerald-900 font-semibold text-lg mb-2">✅ Always Get the Full Match</p>
            <p className="text-emerald-800">
              If your employer offers a match, contribute at least enough to get the full match. A 50% match is an immediate 50% return on those dollars, and a dollar-for-dollar match is 100%, before any market growth. Check your
              plan's vesting schedule: you may need to stay a certain number of years to keep all of the employer money.
            </p>
          </div>

          <h3 className="text-2xl font-black text-slate-900 mt-8">Two match formulas, worked out</h3>
          <p className="text-lg text-slate-700 leading-relaxed">
            Fifty cents per dollar on the first 6% of pay is the most common formula in the plans Vanguard runs, and the average promised match there was worth 4.7% of pay in 2025.
          </p>

          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h4 className="font-bold text-slate-900 text-lg mb-2">50% Match Up to 6%</h4>
              <p className="text-slate-700 mb-3">
                Employer matches 50% of your contributions up to 6% of your salary.
              </p>
              <p className="text-sm text-slate-600 italic">
                Example: If you earn $100,000 and contribute $6,000 (6%), employer adds $3,000 (50% match).
                Total: $9,000 in your 401(k).
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h4 className="font-bold text-slate-900 text-lg mb-2">100% Match Up to 3%</h4>
              <p className="text-slate-700 mb-3">
                Employer matches 100% of your contributions up to 3% of your salary.
              </p>
              <p className="text-sm text-slate-600 italic">
                Example: If you earn $100,000 and contribute $3,000 (3%), employer adds $3,000 (100% match).
                Total: $6,000 in your 401(k).
              </p>
            </div>
          </div>
        </section>

        <section id="tax-benefits" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Tax Benefits: Traditional vs Roth</h2>

          <p className="text-lg text-slate-700 leading-relaxed">
            Both accounts come in Traditional and Roth versions, so choosing Roth is not a reason to prefer an IRA: 98% of the plans Vanguard runs offered a Roth option at the end of 2025. </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-indigo-200 rounded-xl p-6">
              <h4 className="font-bold text-indigo-700 text-lg mb-3">Traditional (Pre-Tax)</h4>
              <ul className="space-y-2 text-slate-700">
                <li>✅ Contributions reduce taxable income (IRA: only if you qualify to deduct)</li>
                <li>✅ Tax-deferred growth</li>
                <li>❌ Withdrawals taxed as ordinary income</li>
                <li>❌ Required minimum distributions (RMDs)</li>
              </ul>
              <p className="mt-4 text-sm text-slate-600 italic">
                Best for: High earners who expect lower tax rates in retirement.
              </p>
            </div>

            <div className="bg-white border border-emerald-200 rounded-xl p-6">
              <h4 className="font-bold text-emerald-700 text-lg mb-3">Roth (After-Tax)</h4>
              <ul className="space-y-2 text-slate-700">
                <li>❌ Contributions don't reduce taxable income</li>
                <li>✅ Tax-free growth</li>
                <li>✅ Withdrawals tax-free in retirement</li>
                <li>✅ No RMDs</li>
              </ul>
              <p className="mt-4 text-sm text-slate-600 italic">
                Best for: Young earners or those who expect higher tax rates in retirement.
              </p>
            </div>
          </div>

          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-xl">
            <p className="text-indigo-900 font-semibold text-lg mb-2">💡 Learn More</p>
            <p className="text-indigo-800">
              For a detailed comparison of Roth vs Traditional, see our
              <button onClick={() => onNavigate?.(ToolType.BLOG_ROTH_TRADITIONAL)} className="text-indigo-600 hover:underline font-semibold mx-1">
                Roth IRA vs Traditional IRA guide
              </button>
              or use our
              <button onClick={() => onNavigate?.(ToolType.RETIREMENT_OPTIMIZER)} className="text-indigo-600 hover:underline font-semibold mx-1">
                Retirement Account Optimizer
              </button>
              to project the balances.
            </p>
          </div>
        </section>

        <section id="withdrawal-rules" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Withdrawal Rules: 401(k) vs IRA</h2>

          <p className="text-lg text-slate-700 leading-relaxed">
            The 59½ rule is the same for both. The exceptions are not, which matters before you roll one into the other. </p>

          <h3 className="text-2xl font-black text-slate-900 mt-8">Early Withdrawal Penalties</h3>

          <p className="text-lg text-slate-700 leading-relaxed">
            A withdrawal before 59½ usually costs a <strong>10% additional tax</strong> on top of ordinary income tax, unless an exception fits:
          </p>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h4 className="font-bold text-slate-900 text-lg mb-3">Exceptions to Early Withdrawal Penalty</h4>
            <ul className="space-y-2 text-slate-700">
              <li>• <strong>401(k) only:</strong> Leaving your job in or after the year you turn 55 (the &quot;Rule of 55&quot;), for that employer&apos;s plan. Roll the money to an IRA and you lose it</li>
              <li>• <strong>IRA only:</strong> First-time home purchase (up to $10,000 lifetime), qualified higher education expenses, and health insurance premiums while unemployed</li>
              <li>• <strong>Both:</strong> Disability, a series of substantially equal periodic payments (72(t)), unreimbursed medical expenses above 7.5% of AGI, up to $5,000 per child for a birth or adoption, and one emergency withdrawal a year of up to $1,000 (a 401(k) plan has to allow it)</li>
              <li>• <strong>Roth IRA:</strong> Your contributions (not earnings) can be withdrawn tax-free and penalty-free at any time</li>
            </ul>
          </div>

          <h3 className="text-2xl font-black text-slate-900 mt-8">Required Minimum Distributions (RMDs)</h3>

          <p className="text-lg text-slate-700 leading-relaxed">
            Traditional 401(k)s and Traditional IRAs generally require you to start taking distributions at age 73 (rising
            to 75 for people born in 1960 or later). Since 2024, Roth 401(k)s no longer have lifetime RMDs, matching Roth
            IRAs. If you're still working, many 401(k) plans let you delay RMDs from that employer's plan until you
            retire, unless you own more than 5% of the company.
          </p>
        </section>

        <section id="which-better" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Which is Better? 401(k) vs IRA Decision Guide</h2>

          <p className="text-lg text-slate-700 leading-relaxed">
            A common order for each dollar you can save: </p>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h4 className="font-bold text-slate-900 text-lg mb-4">Priority Order for Retirement Savings</h4>
            <ol className="space-y-3 text-slate-700">
              <li>
                <strong>1. 401(k) up to the full match.</strong> An immediate 50% or 100% return on those dollars, depending on the formula.
              </li>
              <li>
                <strong>2. IRA up to $7,500.</strong> Wider choice of funds, and you control the fees. Check the income limits first.
              </li>
              <li>
                <strong>3. 401(k) up to the limit.</strong> $24,500 for 2026, $25,500 for 2027.
              </li>
              <li>
                <strong>4. Taxable brokerage account.</strong> No limits and no age rules.
              </li>
            </ol>
          </div>

          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl">
            <p className="text-emerald-900 font-semibold text-lg mb-2">📊 Hypothetical Example: Putting the Order to Work</p>
            <p className="text-emerald-800 mb-3">
              A single filer earning $90,000 wants to save $15,000 of their own money in 2026. The employer matches 100%
              of contributions up to 4% of pay.
            </p>
            <ul className="space-y-1 text-emerald-800">
              <li>• Step 1: $3,600 to the 401(k) (4% of pay) → employer adds $3,600</li>
              <li>• Step 2: $7,500 to an IRA (the 2026 maximum)</li>
              <li>• Step 3: the remaining $3,900 back into the 401(k)</li>
              <li>• <strong>Result: $15,000 saved by the employee + $3,600 match = $18,600 added for the year</strong></li>
            </ul>
          </div>

          <p className="text-lg text-slate-700 leading-relaxed">
            This order is a starting point, not a rule. If your 401(k) offers low-cost index funds, simply raising your
            401(k) contribution can be simpler than opening an IRA. If you have a high-deductible health plan, an HSA
            may deserve a spot near the top; see{' '}
            <a href="/blog/hsa-vs-401k-fica-tax-savings-2026/" className="text-indigo-600 font-semibold hover:underline">HSA vs 401(k) and the FICA advantage</a>.
            For the bigger picture, including emergency savings and high-interest debt, read our{' '}
            <a href="/blog/financial-order-of-operations/" className="text-indigo-600 font-semibold hover:underline">financial order of operations</a>,
            and to see what a larger deferral does to your paycheck, read{' '}
            <a href="/blog/max-out-401k-take-home-pay/" className="text-indigo-600 font-semibold hover:underline">how maxing out your 401(k) affects take-home pay</a>.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
              <h4 className="font-bold text-emerald-700 text-lg mb-3">✅ Choose 401(k) If:</h4>
              <ul className="space-y-2 text-slate-700">
                <li>• Your employer offers a match</li>
                <li>• You want to save more than $7,500/year</li>
                <li>• You have good investment options in your 401(k)</li>
                <li>• You want automatic payroll deductions</li>
              </ul>
            </div>

            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6">
              <h4 className="font-bold text-indigo-700 text-lg mb-3">✅ Choose IRA If:</h4>
              <ul className="space-y-2 text-slate-700">
                <li>• Your 401(k) has high fees or poor investment options</li>
                <li>• You want more investment flexibility</li>
                <li>• You already get the full match</li>
                <li>• You need one of the IRA-only exceptions, such as a first home or college costs</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="can-have-both" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Can You Have Both? Using 401(k) and IRA Together</h2>

          <p className="text-lg text-slate-700 leading-relaxed">
            <strong>Yes, you can contribute to both a 401(k) and an IRA</strong> in the same year. The limits do not affect each other, but a 401(k) at work can shrink your Traditional IRA deduction.
          </p>

          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-xl">
            <p className="text-indigo-900 font-semibold text-lg mb-2">💡 The most you can put in yourself</p>
            <p className="text-indigo-800 mb-3">
              Both accounts, not counting any employer money: </p>
            <ul className="space-y-1 text-indigo-800">
              <li>• <strong>Under 50:</strong> $32,000 for 2026, $33,000 for 2027</li>
              <li>• <strong>50 and over:</strong> $41,100 for 2026, $42,600 for 2027</li>
              <li>• <strong>60 to 63:</strong> $44,350 for 2026, $45,850 for 2027</li>
            </ul>
            
          </div>

          <h3 className="text-2xl font-black text-slate-900 mt-8">Tax Deduction Limits for Traditional IRA</h3>

          <p className="text-lg text-slate-700 leading-relaxed">
            If you have a 401(k) at work, your ability to deduct Traditional IRA contributions may be limited based on
            your income:
          </p>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto mt-6">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left p-4 font-black text-slate-900">Your situation</th>
                  <th className="text-left p-4 font-black text-slate-900">2026 deduction phases out</th>
                  <th className="text-left p-4 font-black text-slate-900">2027 deduction phases out</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Neither you nor your spouse has a workplace plan</td>
                  <td className="p-4 text-slate-700">No limit: full deduction at any income</td>
                  <td className="p-4 text-slate-700">No limit</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Single or head of household, covered at work</td>
                  <td className="p-4 text-slate-700">$81,000 to $91,000</td>
                  <td className="p-4 text-slate-700">$83,000 to $93,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Married filing jointly, you are covered at work</td>
                  <td className="p-4 text-slate-700">$129,000 to $149,000</td>
                  <td className="p-4 text-slate-700">$133,000 to $153,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Married filing jointly, only your spouse is covered</td>
                  <td className="p-4 text-slate-700">$242,000 to $252,000</td>
                  <td className="p-4 text-slate-700">$250,000 to $260,000</td>
                </tr>
                <tr className="border-t border-slate-100">
                  <td className="p-4 font-bold text-slate-900">Married filing separately, covered at work</td>
                  <td className="p-4 text-slate-700">$0 to $10,000</td>
                  <td className="p-4 text-slate-700">$0 to $10,000</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-slate-500 p-4 italic">Ranges are modified AGI. Below the range you deduct the full contribution; above it, nothing. You can still contribute without a deduction and report it on Form 8606.</p>
          </div>
          <p className="text-lg text-slate-700 leading-relaxed">
            If you can&apos;t deduct, a Roth IRA is usually the better home for the money when your income allows it. Above the Roth range, some people contribute without a deduction and convert to Roth (a backdoor Roth). Watch the pro-rata rule: if you hold other pre-tax IRA money, part of the conversion is taxable.
          </p>
        </section>

        <section id="faq" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Frequently Asked Questions</h2>

          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h4 className="font-bold text-slate-900 text-lg mb-2">Should I contribute to 401(k) or IRA first?</h4>
              <p className="text-slate-700">
                The 401(k) up to the full match, then the IRA, then back to the 401(k). If your plan has low-cost index funds, staying in the 401(k) for all of it is a reasonable shortcut. With no match, start with whichever has lower fees.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h4 className="font-bold text-slate-900 text-lg mb-2">Can I have both a 401(k) and IRA?</h4>
              <p className="text-slate-700">
                Yes. Under 50, that is $24,500 plus $7,500 for 2026 ($32,000) and $25,500 plus $7,500 for 2027 ($33,000).
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h4 className="font-bold text-slate-900 text-lg mb-2">Should I roll an old 401(k) into an IRA?</h4>
              <p className="text-slate-700">
                It widens your investment choice, but check two things first. If you left that job at 55 or later, the rollover gives up penalty-free access before 59½. And pre-tax money in an IRA makes a backdoor Roth partly taxable.
              </p>
            </div>
          </div>
        </section>

        <section id="sources" className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900">Sources</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li><a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" className="text-indigo-600 hover:underline">IRS, 2026 401(k) and IRA limits</a> (Notice 2025-67)</li>
            <li><a href="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500" className="text-indigo-600 hover:underline">IRS, 2027 401(k) and IRA limits</a> (Notice 2026-66)</li>
            <li><a href="https://www.irs.gov/pub/irs-drop/n-25-67.pdf" className="text-indigo-600 hover:underline">IRS Notice 2025-67</a> and <a href="https://www.irs.gov/pub/irs-drop/n-26-66.pdf" className="text-indigo-600 hover:underline">IRS Notice 2026-66</a> (overall plan limits and Roth catch-up wage thresholds)</li>
            <li><a href="https://www.irs.gov/publications/p590a" className="text-indigo-600 hover:underline">IRS Publication 590-A, Contributions to IRAs</a></li>
            <li><a href="https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-exceptions-to-tax-on-early-distributions" className="text-indigo-600 hover:underline">IRS, exceptions to the 10% early distribution tax</a> and <a href="https://www.irs.gov/taxtopics/tc558" className="text-indigo-600 hover:underline">IRS Topic 558, early distributions from plans other than IRAs</a></li>
            <li><a href="https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs" className="text-indigo-600 hover:underline">IRS, required minimum distribution FAQs</a> and <a href="https://www.govinfo.gov/content/pkg/FR-2024-07-19/html/2024-14542.htm" className="text-indigo-600 hover:underline">Treasury final RMD regulations, July 2024</a> (age 75 for people born in 1960 or later)</li>
            <li><a href="https://workplace.vanguard.com/content/dam/inst/iig-transformation/has/2026/pdf/HowAmericaSaves2026.pdf" className="text-indigo-600 hover:underline">Vanguard, How America Saves 2026</a> (match formulas, Roth availability)</li>
          </ul>
          <p className="text-sm text-slate-500 italic">
            This article is educational and is not individualized tax or investment advice. Examples are hypothetical.
          </p>
        </section>
      </article>


      <AdPlacement size="responsive" position="bottom" />

      <div className="mt-12 space-y-6">
        <h3 className="text-2xl font-black text-slate-900">Related Calculators & Guides</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate?.(ToolType.RETIREMENT_OPTIMIZER)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">🎯 Retirement Account Optimizer</h4>
            <p className="text-sm text-slate-600">Project a 401(k), traditional IRA and Roth IRA from the same contribution</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.BLOG_ROTH_TRADITIONAL)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">📖 Roth IRA vs Traditional IRA</h4>
            <p className="text-sm text-slate-600">Deduction and Roth income limits for 2026 and 2027, with examples</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.INVESTMENT_CALC)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">📈 Investment Calculator</h4>
            <p className="text-sm text-slate-600">See how your 401(k) and IRA contributions grow over time</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.FIRE_PLANNER)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h4 className="font-bold text-slate-900 mb-2">🔥 FIRE Planner</h4>
            <p className="text-sm text-slate-600">Plan for early retirement using 401(k) and IRA accounts</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FourZeroOneKVsIRAComparison2025;
