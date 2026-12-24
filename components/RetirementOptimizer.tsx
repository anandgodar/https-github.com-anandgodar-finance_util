
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { toolPath } from '../lib/paths';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import CalculatorFAQ from './CalculatorFAQ';
import { ToolType } from '../types';
import { FEDERAL_2026 } from '../lib/state-tax-2026/federal';
import { computeRetirement, type RetirementFiling } from '../lib/retirement-2026';

// Limits, phase-outs, projection and Social Security formula live in
// lib/retirement-2026.ts so this island and the server-rendered prose agree.
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const usdK = (n: number) => (n >= 999500 ? `$${(n / 1e6).toFixed(2)}M` : `$${Math.round(n / 1000).toLocaleString('en-US')}K`);

interface RetirementOptimizerProps {
  onNavigate?: (tool: ToolType) => void;
}

const RetirementOptimizer: React.FC<RetirementOptimizerProps> = ({ onNavigate }) => {
  const [age, setAge] = useState<number>(35);
  const [income, setIncome] = useState<number>(100000);
  const [currentSavings, setCurrentSavings] = useState<number>(50000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(1500);
  const [employerMatch, setEmployerMatch] = useState<number>(3);
  const [taxBracket, setTaxBracket] = useState<number>(22);
  const [filing, setFiling] = useState<RetirementFiling>('single');
  const [retirementAge, setRetirementAge] = useState<number>(65);
  const [expectedReturn, setExpectedReturn] = useState<number>(5);
  const [annualExpenses, setAnnualExpenses] = useState<number>(80000);

  const calculations = useMemo(
    () =>
      computeRetirement({
        age,
        retirementAge,
        income,
        currentSavings,
        monthlyContribution,
        matchPct: employerMatch,
        taxBracket,
        realReturn: expectedReturn,
        annualExpenses,
        filing,
      }),
    [age, income, currentSavings, monthlyContribution, employerMatch, taxBracket, retirementAge, expectedReturn, annualExpenses, filing]
  );
  const { k401, traditionalIra, rothIra, years } = calculations;

  // 2026 bracket labels (taxable income, after deductions) for the chosen status.
  const bracketOptions = FEDERAL_2026.brackets[filing].map((b, i, all) => ({
    value: Math.round(b.rate * 100),
    label:
      b.upTo === null
        ? `${Math.round(b.rate * 100)}% - over ${usd(all[i - 1].upTo ?? 0)}`
        : `${Math.round(b.rate * 100)}% - ${i === 0 ? 'up to' : `${usd((all[i - 1].upTo ?? 0) + 1)} to`} ${usd(b.upTo)}`,
  }));

  const chartData = [
    { name: '401(k) + Match', value: k401.afterTaxValue, cost: k401.netCost, match: k401.match },
    { name: 'Traditional IRA', value: traditionalIra.afterTaxValue, cost: traditionalIra.netCost, match: 0 },
    { name: 'Roth IRA', value: rothIra.afterTaxValue, cost: rothIra.netCost, match: 0 },
  ].map((a) => ({
    name: a.name,
    'After-tax value': Math.round(a.value),
    'Cost to your take-home pay': Math.round(a.cost * years),
    'Employer match paid in': Math.round(a.match * years),
  }));

  return (
    <article className="max-w-7xl mx-auto space-y-12 animate-in fade-in duration-500 pb-24">
      {/* Featured Snippet Optimization - Definition Box */}
      <section className="bg-purple-50 rounded-3xl p-8 border border-purple-200 mb-8">
        <h2 className="text-2xl font-black text-slate-900 mb-4">401(k), traditional IRA and Roth IRA in 2026</h2>
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-700 leading-relaxed font-medium mb-4">
            The choice turns on your employer match, your income and your tax rate now against your rate in retirement.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="bg-white p-6 rounded-2xl border border-purple-100">
              <h3 className="font-black text-slate-900 mb-2">401(k)</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Employee limit $24,500; $32,500 from age 50; $35,750 at 60 to 63</li>
                <li>• Match, if your employer offers one, is on top</li>
                <li>• Pre-tax or, in many plans, Roth contributions</li>
                <li>• Pre-tax money is taxed on withdrawal</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-purple-100">
              <h3 className="font-black text-slate-900 mb-2">Traditional IRA</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Limit $7,500; $8,600 from age 50</li>
                <li>• Deductible, but if a plan at work covers you the deduction phases out at $81,000 to $91,000 of income (single) or $129,000 to $149,000 (joint)</li>
                <li>• Taxed on withdrawal</li>
                <li>• No employer match</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-purple-100">
              <h3 className="font-black text-slate-900 mb-2">Roth IRA</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Shares the $7,500 / $8,600 limit with the traditional IRA</li>
                <li>• No deduction; qualified withdrawals are tax-free</li>
                <li>• Direct contributions phase out at $153,000 to $168,000 (single) or $242,000 to $252,000 (joint)</li>
                <li>• No required withdrawals in your lifetime</li>
              </ul>
            </div>
          </div>
          <p className="text-slate-600 text-sm mt-6">
            For 2027 the 401(k) limit rises to $25,500 (catch-up $8,500, or $11,750 at ages 60 to 63); the IRA limit stays at $7,500 (IRS Notice 2026-66). This calculator uses the 2026 limits.
          </p>
        </div>
      </section>

      {/* Header */}
      <header className="bg-gradient-to-br from-purple-900 via-indigo-900 to-slate-900 p-10 md:p-16 rounded-[4rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] -mr-32"></div>
        <div className="relative z-10">
          <span className="inline-block px-4 py-1.5 bg-purple-600 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8">2026 limits</span>
          <h1 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter leading-tight">
            401(k) and IRA <span className="text-purple-400">Calculator</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-medium max-w-4xl">
            See what the same monthly contribution becomes, after tax and in today&apos;s dollars, in a 401(k) with match, a traditional IRA or a Roth IRA.
          </p>
        </div>
      </header>

      {/* Input Section */}
      <div className="grid lg:grid-cols-2 gap-10">
        <section className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-8">
          <header className="border-b border-slate-50 pb-6">
            <h2 className="text-2xl font-black text-slate-900">Your Numbers</h2>
            <p className="text-slate-500 text-sm mt-2 font-medium">Results are in today&apos;s dollars</p>
          </header>

          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Current Age</label>
              <input aria-label="Current Age"
                type="number" inputMode="decimal"
                value={age}
                onChange={e => setAge(Number(e.target.value))}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-2xl text-slate-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Annual Gross Income ($)</label>
              <input aria-label="Annual Gross Income ($)"
                type="number" inputMode="decimal"
                value={income}
                onChange={e => setIncome(Number(e.target.value))}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-2xl text-slate-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Current Retirement Savings ($)</label>
              <input aria-label="Current Retirement Savings ($)"
                type="number" inputMode="decimal"
                value={currentSavings}
                onChange={e => setCurrentSavings(Number(e.target.value))}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-2xl text-slate-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Monthly Contribution ($)</label>
              <input aria-label="Monthly Contribution ($)"
                type="number" inputMode="decimal"
                value={monthlyContribution}
                onChange={e => setMonthlyContribution(Number(e.target.value))}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-2xl text-slate-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Employer Match (dollar for dollar, up to % of pay)</label>
              <input aria-label="Employer Match (dollar for dollar, up to % of pay)"
                type="number" inputMode="decimal"
                value={employerMatch}
                onChange={e => setEmployerMatch(Number(e.target.value))}
                step="0.5"
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-2xl text-slate-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Expected Annual Expenses in Retirement ($)</label>
              <input aria-label="Expected Annual Expenses in Retirement ($)"
                type="number" inputMode="decimal"
                value={annualExpenses}
                onChange={e => setAnnualExpenses(Number(e.target.value))}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-2xl text-slate-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                placeholder="80000"
              />
              <p className="text-xs text-slate-500 mt-2">In today&apos;s dollars. The savings target is 25 times this (the 4% rule)</p>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Filing Status</label>
              <select aria-label="Filing Status"
                value={filing}
                onChange={e => setFiling(e.target.value as RetirementFiling)}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-xl text-slate-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all cursor-pointer"
              >
                <option value="single">Single</option>
                <option value="married">Married filing jointly</option>
              </select>
              <p className="text-xs text-slate-500 mt-2">Sets the IRA income limits. Head of household uses the single IRA limits but wider tax brackets.</p>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Federal Tax Bracket (2026 taxable income)</label>
              <select aria-label="Federal Tax Bracket (2026 taxable income)"
                value={taxBracket}
                onChange={e => setTaxBracket(Number(e.target.value))}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-xl text-slate-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all cursor-pointer"
              >
                {bracketOptions.map((b) => (
                  <option key={b.value} value={b.value}>{b.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Target Retirement Age</label>
              <input aria-label="Target Retirement Age"
                type="number" inputMode="decimal"
                value={retirementAge}
                onChange={e => setRetirementAge(Number(e.target.value))}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-2xl text-slate-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Expected Annual Return After Inflation (%)</label>
              <input aria-label="Expected Annual Return After Inflation (%)"
                type="number" inputMode="decimal"
                value={expectedReturn}
                onChange={e => setExpectedReturn(Number(e.target.value))}
                step="0.5"
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-2xl text-slate-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {age >= 50 && (
            <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
              <p className="text-emerald-800 font-bold text-sm">At {age} your 2026 limits are {usd(calculations.k401Limit)} in a 401(k) and {usd(calculations.iraLimit)} in an IRA, catch-up included. If your 2025 FICA wages from the employer were over $150,000, your 2026 catch-up must be Roth. The calculator applies that rule when the income you enter is over $150,000.</p>
            </div>
          )}
        </section>

        {/* Results Section */}
        <div className="space-y-8">
          {/* Retirement Readiness Score */}
          <section className="bg-gradient-to-br from-emerald-500 to-teal-600 p-10 rounded-[4rem] text-white shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-emerald-100 text-sm font-black uppercase tracking-widest mb-2">Progress to Target</h3>
                <p className="text-2xl font-black">25 x yearly expenses</p>
              </div>
              <div className="text-right">
                <div className="text-6xl font-black">{Math.round(calculations.readinessPct)}%</div>
                <p className="text-emerald-100 text-xs font-bold uppercase mt-2">
                  of target at age {retirementAge}
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white/10 rounded-2xl p-4">
                <p className="text-emerald-100 text-xs font-bold mb-1">Target Retirement Savings</p>
                <p className="text-2xl font-black">{usdK(calculations.target)}</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-4">
                <p className="text-emerald-100 text-xs font-bold mb-1">Best Account, After Tax</p>
                <p className="text-2xl font-black">{usdK(calculations.bestAfterTax)}</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-4">
                <p className="text-emerald-100 text-xs font-bold mb-1">Social Security at 67</p>
                <p className="text-2xl font-black">{usdK(calculations.socialSecurity)}/yr</p>
              </div>
            </div>
            <p className="mt-6 bg-white/10 rounded-2xl p-4 text-sm">
              {calculations.bestAfterTax < calculations.target
                ? `Short of the target by ${usdK(calculations.target - calculations.bestAfterTax)} in today's dollars. `
                : 'At or above the target. '}
              The target ignores Social Security, which would cover part of your expenses. The estimate applies SSA&apos;s 2026 benefit formula to a full career at today&apos;s income.
            </p>
          </section>

          {/* Comparison Cards */}
          <div className="grid gap-6">
            {[
              { title: 'Traditional 401(k)', sub: 'With employer match', icon: '🏢', border: 'border-2 border-purple-100', color: 'text-purple-600', a: k401 },
              { title: 'Traditional IRA', sub: 'Tax-deferred growth', icon: '🏦', border: 'border border-slate-200', color: 'text-indigo-600', a: traditionalIra },
              { title: 'Roth IRA', sub: 'Tax-free qualified withdrawals', icon: '💎', border: 'border border-slate-200', color: 'text-emerald-600', a: rothIra },
            ].map(({ title, sub, icon, border, color, a }) => (
            <div key={title} className={`bg-white p-8 rounded-[3rem] ${border} shadow-sm`}>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">{title}</h3>
                  <p className={`text-[10px] font-black ${color} uppercase tracking-widest mt-1`}>{sub}</p>
                </div>
                <span className="text-4xl">{icon}</span>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium text-sm">Your contribution per year</span>
                  <span className="text-slate-900 font-black text-lg">{usd(a.contribution)}</span>
                </div>
                {a.match > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium text-sm">Employer match per year</span>
                  <span className="text-emerald-600 font-black text-lg">+{usd(a.match)}</span>
                </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium text-sm">Federal tax saved per year</span>
                  <span className={`${color} font-black text-lg`}>{usd(a.taxSavings)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium text-sm">Cost to your take-home pay</span>
                  <span className="text-slate-900 font-black text-lg">{usd(a.netCost)}</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-slate-100">
                  <span className="text-slate-500 font-bold text-sm uppercase tracking-wider">After-tax value at {retirementAge}</span>
                  <span className={`${color} font-black text-2xl`}>{usdK(a.afterTaxValue)}</span>
                </div>
                {title === 'Traditional 401(k)' && a.deductible < a.contribution && (
                  <p className="text-xs text-slate-500">{usd(a.contribution - a.deductible)} of this is catch-up money that must go in as Roth at this income. It saves no tax now and is not taxed when you withdraw it.</p>
                )}
                {title === 'Traditional IRA' && a.deductible < a.contribution && (
                  <p className="text-xs text-slate-500">{a.deductible > 0 ? `Only ${usd(a.deductible)}` : 'None of it'} is deductible at this income because a match means a workplace plan covers you. Money you could not deduct is not taxed again; only its growth is taxed later.</p>
                )}
                {title === 'Roth IRA' && a.contribution < Math.min(calculations.iraLimit, monthlyContribution * 12, income) && (
                  <p className="text-xs text-slate-500">Your income is in or above the Roth IRA phase-out, so the direct contribution is reduced to {usd(a.contribution)}.</p>
                )}
              </div>
            </div>
            ))}
          </div>
        </div>
      </div>

      {/* Visualization */}
      <section className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-12">
        <header className="text-center">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">The three accounts side by side</h2>
          <p className="text-slate-500 font-medium text-lg mt-2">{years} years of level contributions, in today&apos;s dollars. Each value includes your current savings, treated as pre-tax money ({usdK(calculations.existingAfterTax)} after tax).</p>
        </header>
        <div className="h-96 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} fontWeight={900} />
              <YAxis stroke="#64748b" fontSize={11} tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                formatter={(value: number) => `$${value.toLocaleString()}`}
              />
              <Legend wrapperStyle={{ paddingTop: '30px', fontWeight: 700, fontSize: '12px' }} />
              <Bar dataKey="After-tax value" fill="#8b5cf6" radius={[12, 12, 0, 0]} />
              <Bar dataKey="Cost to your take-home pay" fill="#94a3b8" radius={[12, 12, 0, 0]} />
              <Bar dataKey="Employer match paid in" fill="#10b981" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed max-w-4xl mx-auto">
          Compare the value with what it costs you. A dollar in a Roth account costs a full dollar of take-home pay; a pre-tax dollar costs less because of the tax it saves. If your tax rate is the same now and in retirement, a traditional and a Roth contribution that cost you the same amount end up equal. The account with the match, or with the higher limit, wins on size; the tax type only matters when the two rates differ.
        </p>
      </section>

      {/* Order of funding */}
      <section className="bg-slate-900 p-12 md:p-20 rounded-[4rem] text-white shadow-2xl">
        <h2 className="text-4xl font-black mb-8">A common funding order</h2>
        <ol className="space-y-6 text-lg text-slate-300 leading-relaxed list-decimal pl-6">
          <li><strong className="text-white">401(k) up to the full match.</strong> A dollar-for-dollar match doubles that part of your contribution. Check your plan&apos;s vesting schedule for when the match is yours.</li>
          <li><strong className="text-white">IRA, traditional or Roth.</strong> You choose the provider and the funds. Above the Roth income limit, or with no deduction, compare with putting more in the 401(k).</li>
          <li><strong className="text-white">Back to the 401(k)</strong> up to {usd(calculations.k401Limit)}, your 2026 limit at age {age}.</li>
          <li><strong className="text-white">Pre-tax or Roth?</strong> Pre-tax helps if your rate will be lower in retirement, Roth if it will be higher. Holding some of each gives you a choice of which to draw on.</li>
        </ol>
      </section>

      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href={toolPath(ToolType.BLOG_ROTH_TRADITIONAL)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 Roth IRA vs Traditional IRA 2026</h3>
            <p className="text-sm text-slate-600">Income limits, deduction rules, withdrawals and worked examples by tax bracket.</p>
          </Link>
          <Link href={toolPath(ToolType.BLOG_401K_VS_IRA)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 401(k) vs IRA 2026</h3>
            <p className="text-sm text-slate-600">Limits, match, withdrawals and which to fund first.</p>
          </Link>
          <Link href={toolPath(ToolType.FIRE_PLANNER)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">🔥 FIRE Planner</h3>
            <p className="text-sm text-slate-600">Work out your FIRE number from expenses and a withdrawal rate.</p>
          </Link>
          <Link href={toolPath(ToolType.INVESTMENT_CALC)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📈 Investment Calculator</h3>
            <p className="text-sm text-slate-600">Project a balance from a starting amount and regular contributions.</p>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="Retirement Optimizer"
        calculatorUrl="https://quantcurb.com/retirement-account-optimizer/"
        faqs={[
          {
            question: "What are the 2026 and 2027 contribution limits?",
            answer: "2026: 401(k) employee contributions $24,500, plus $8,000 from age 50 or $11,250 at ages 60 to 63. IRAs (traditional and Roth together) $7,500, plus $1,100 from age 50. 2027: 401(k) $25,500, catch-up $8,500 or $11,750; IRA unchanged at $7,500 plus $1,100. You can still make a 2026 IRA contribution until April 15, 2027."
          },
          {
            question: "Who can contribute to a Roth IRA?",
            answer: "For 2026 the direct contribution phases out between $153,000 and $168,000 of modified AGI for single and head of household filers and between $242,000 and $252,000 for joint filers. For 2027 the ranges are $158,000 to $173,000 and $250,000 to $260,000. The calculator reduces the Roth contribution when your income falls in the range."
          },
          {
            question: "Is a traditional IRA contribution always deductible?",
            answer: "No. If a retirement plan at work covers you, the 2026 deduction phases out between $81,000 and $91,000 of modified AGI (single) or $129,000 and $149,000 (joint). Above that you can still contribute, but without the deduction. The calculator assumes you are covered if you enter an employer match. It does not model the separate range for someone whose spouse is covered."
          },
          {
            question: "How is the employer match modeled?",
            answer: "As dollar for dollar on your own contributions, up to the percentage of pay you enter. If your plan matches 50 cents on the dollar up to 6% of pay, enter 3%. The match does not count against your $24,500 limit; employee and employer money together are limited to $72,000 for 2026, before catch-up contributions."
          },
          {
            question: "How is the Social Security estimate calculated?",
            answer: "It uses SSA's formula for people turning 62 in 2026: 90% of the first $1,286 of average monthly earnings, 32% up to $7,749 and 15% above that, assuming a 35-year career at today's income. That is the benefit at full retirement age (67 if you were born in 1960 or later); claiming at 62 cuts it. Your own record at ssa.gov/myaccount is the better number."
          },
          {
            question: "When do required minimum distributions start?",
            answer: "At 73, or 75 if you were born in 1960 or later, for traditional IRAs and pre-tax 401(k) money. The yearly amount is the prior December 31 balance divided by a life expectancy factor from IRS Publication 590-B. Roth IRAs and Roth 401(k) accounts have no required withdrawals while the owner is alive. This calculator does not compute RMDs."
          },
          {
            question: "What happens if I contribute too much?",
            answer: "It depends on the account. An excess IRA contribution is charged a 6% excise tax for each year it stays in the account; you can avoid it by withdrawing the excess and its earnings by the due date of your return, including extensions. Excess 401(k) deferrals must come out by April 15 of the next year, or they are taxed twice: when contributed and again when withdrawn."
          },
          {
            question: "What does the calculator leave out?",
            answer: "State income tax, a tax rate in retirement different from today's, contributions that grow with your career, the higher limits you will reach at 50, fees, and market swings. The return you enter is an assumption, not a forecast, so try a lower one as well."
          }
        ]}
      />
    </article>
  );
};

export default RetirementOptimizer;
