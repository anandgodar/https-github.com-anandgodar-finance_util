
import React, { useState, useMemo, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { getFinancialAdvice } from '../services/geminiService';
import CalculatorFAQ from './CalculatorFAQ';
import { ToolType } from '../types';

import ToolTitle from './ToolTitle';
import { CTC_RULES, computeCtc } from '../lib/ctc-2026';
type FilingStatus = 'single' | 'married' | 'hoh';

interface ChildTaxCreditCalculatorProps {
  onNavigate?: (tool: ToolType) => void;
}

const ChildTaxCreditCalculator: React.FC<ChildTaxCreditCalculatorProps> = ({ onNavigate }) => {
  const [childrenUnder17, setChildrenUnder17] = useState<number>(2);
  const [otherDependents, setOtherDependents] = useState<number>(0);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>('single');
  const [magi, setMagi] = useState<number>(75000);
  const [advice, setAdvice] = useState<string>('');
  const [loadingAdvice, setLoadingAdvice] = useState<boolean>(false);

  // Blank = treat all of MAGI as earned income (wages / net self-employment).
  const [earnedInput, setEarnedInput] = useState<string>('');

  // Rules and amounts live in lib/ctc-2026.ts (sourced there) so this island
  // and the server-rendered page prose compute the same numbers.
  const calculations = useMemo(() => {
    const earned = earnedInput.trim() === '' ? magi : Math.max(0, Number(earnedInput) || 0);
    const r = computeCtc({ children: childrenUnder17, otherDependents, filingStatus, magi, earnedIncome: earned });
    return {
      baseCTC: r.baseCtc,
      baseODC: r.baseOdc,
      baseTotal: r.baseTotal,
      threshold: r.threshold,
      phaseOutAmount: Math.min(r.reduction, r.baseTotal),
      finalCredit: r.credit,
      actualRefundable: r.maxRefundable,
      nonRefundable: r.nonRefundable,
      eitcEligible: r.eitcPossible,
      eitcLimit: r.eitcLimit,
      earned,
    };
  }, [childrenUnder17, otherDependents, filingStatus, magi, earnedInput]);

  // Scenario cards, computed with the same rules (assumes all income is earned).
  const sc = (children: number, others: number, filingStatus: 'single' | 'married' | 'hoh', magi: number) =>
    computeCtc({ children, otherDependents: others, filingStatus, magi });
  const scSingle = sc(2, 0, 'hoh', 60000);
  const scMarried = sc(3, 0, 'married', 150000);
  const scHigh = sc(1, 0, 'single', 250000);
  const scBlended = sc(2, 1, 'married', 120000);
  const usd = (n: number) => `$${Math.round(n).toLocaleString()}`;

  const chartData = [
    { name: 'Refundable (max)', value: calculations.actualRefundable, color: '#10b981' },
    { name: 'Offsets tax only', value: calculations.nonRefundable, color: '#4f46e5' },
    { name: 'Phased Out', value: calculations.phaseOutAmount, color: '#f43f5e' }
  ].filter(item => item.value > 0);

  const fetchAdvice = async () => {
    setLoadingAdvice(true);
    try {
      const context = {
        ...calculations,
        childrenUnder17,
        otherDependents,
        filingStatus,
        magi
      };
      const msg = await getFinancialAdvice(context, 'Child Tax Credit Optimization & Family Tax Planning');
      setAdvice(msg || '');
    } catch (error) {
      console.error('Failed to fetch tax credit advice:', error);
      setAdvice('Unable to load tax planning advice at this time. Please try again later.');
    } finally {
      setLoadingAdvice(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchAdvice(), 2000);
    return () => clearTimeout(timer);
  }, [childrenUnder17, otherDependents, filingStatus, magi]);

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 pb-24">
      <header>
        <ToolTitle className="text-3xl font-black text-slate-900">
          Child Tax Credit <span className="text-indigo-600">Calculator 2026</span>
        </ToolTitle>
        <p className="text-slate-500 mt-2 max-w-3xl font-medium">
          Calculate your Child Tax Credit (CTC), the refundable Additional Child Tax Credit (ACTC), and check the EITC income limit for tax year 2026 (returns filed in 2027). The CTC amounts and phase-out are the same for tax year 2025.
          Your credit: <strong>{usd(calculations.finalCredit)}</strong>.
        </p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Input Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b pb-4">
              Family Details
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Qualifying Children (Under 17)
              </label>
              <input
                type="number" inputMode="decimal"
                min="0"
                max="10"
                value={childrenUnder17}
                onChange={(e) => setChildrenUnder17(Number(e.target.value))}
                className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-2xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
              />
              <p className="text-xs text-slate-400 mt-2">$2,200 credit per child</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Other Dependents (17+)
              </label>
              <input
                type="number" inputMode="decimal"
                min="0"
                max="10"
                value={otherDependents}
                onChange={(e) => setOtherDependents(Number(e.target.value))}
                className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-2xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
              />
              <p className="text-xs text-slate-400 mt-2">$500 credit per dependent</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Filing Status
              </label>
              <select
                value={filingStatus}
                onChange={(e) => setFilingStatus(e.target.value as FilingStatus)}
                className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500"
              >
                <option value="single">Single</option>
                <option value="married">Married Filing Jointly</option>
                <option value="hoh">Head of Household</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Modified Adjusted Gross Income (MAGI)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl">$</span>
                <input
                  type="number" inputMode="decimal"
                  min="0"
                  step="1000"
                  value={magi}
                  onChange={(e) => setMagi(Number(e.target.value))}
                  className="w-full pl-10 p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Phase-out begins at ${calculations.threshold.toLocaleString()}
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Earned Income (optional)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl">$</span>
                <input
                  type="number" inputMode="decimal"
                  min="0"
                  step="1000"
                  placeholder="Same as MAGI"
                  value={earnedInput}
                  onChange={(e) => setEarnedInput(e.target.value)}
                  className="w-full pl-10 p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">Wages plus net self-employment earnings; sets the refundable limit (15% over $2,500)</p>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Credit Display */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-[2.5rem] p-10 text-white relative shadow-2xl overflow-hidden">
            <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-2">
              Child Tax Credit + Other Dependents, 2026
            </p>
            <h3 className="text-6xl font-black tracking-tighter mb-4">
              {usd(calculations.finalCredit)}
            </h3>
            <div className="flex gap-6 text-sm">
              <div>
                <p className="text-indigo-200 text-xs uppercase">Refundable up to</p>
                <p className="text-2xl font-black">{usd(calculations.actualRefundable)}</p>
              </div>
              <div>
                <p className="text-indigo-200 text-xs uppercase">Only offsets tax</p>
                <p className="text-2xl font-black">{usd(calculations.nonRefundable)}</p>
              </div>
            </div>
            <p className="text-indigo-100 text-xs mt-4 max-w-xl">
              The credit first reduces the income tax you owe. Only what is left over can be paid as a refund, up to the refundable figure shown.
            </p>
            <div className="absolute -right-10 -bottom-10 text-[200px] text-white/5 font-black">CTC</div>
          </div>

          {/* Credit Breakdown Chart */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">
              Credit Breakdown
            </h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false} />
                  <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false} width={120} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[0, 12, 12, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                Before Phase-Out
              </p>
              <p className="text-3xl font-black text-emerald-600">
                {usd(calculations.baseTotal)}
              </p>
              <p className="text-xs text-slate-500 mt-1">${CTC_RULES.perChild.toLocaleString()} per child + ${CTC_RULES.otherDependent} per other dependent</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                Phase-Out
              </p>
              <p className="text-3xl font-black text-rose-500">
                {usd(calculations.phaseOutAmount)}
              </p>
              <p className="text-xs text-slate-500 mt-1">Credit reduced</p>
            </div>

            <div className={`p-6 rounded-2xl border shadow-sm ${calculations.eitcEligible ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-100'}`}>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                EITC (2026) Possible?
              </p>
              <p className={`text-3xl font-black ${calculations.eitcEligible ? 'text-emerald-600' : 'text-slate-400'}`}>
                {calculations.eitcEligible ? 'YES' : 'NO'}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Income must be under {usd(calculations.eitcLimit)} for this filing status and number of children (Rev. Proc. 2025-32); investment income over $12,200 disqualifies.
              </p>
            </div>
          </div>

          {/* AI Advice Panel */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h4 className="text-indigo-600 font-black uppercase text-xs tracking-widest mb-4 flex items-center gap-2">
              <span className="text-2xl">🤖</span> AI Tax Planning Insights
            </h4>
            {loadingAdvice ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-4 bg-slate-100 rounded w-full"></div>
                <div className="h-4 bg-slate-100 rounded w-5/6"></div>
                <div className="h-4 bg-slate-100 rounded w-4/6"></div>
              </div>
            ) : (
              <p className="text-lg text-slate-700 italic font-medium leading-relaxed">{advice}</p>
            )}
          </div>
        </div>
      </div>

      {/* Educational Content - SEO Optimized */}
      <section className="mt-16 pt-12 border-t border-slate-200 space-y-12">
        <header className="max-w-3xl">
          <h3 className="text-xs font-black text-indigo-500 uppercase tracking-widest mb-4">
            Understanding 2026 Tax Credits
          </h3>
          <h2 className="text-4xl font-black text-slate-900 leading-tight">
            Maximize Your <span className="text-indigo-600">Family Tax Benefits</span>
          </h2>
          <p className="text-slate-500 mt-4 text-lg font-medium leading-relaxed">
            The Child Tax Credit (CTC) is one of the most valuable tax benefits for families, potentially worth up to $2,200 per qualifying child. Understanding how it works can save you thousands.
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="space-y-4">
            <h4 className="text-xl font-black text-slate-900 border-l-4 border-indigo-600 pl-6">
              2026 Credit Amounts
            </h4>
            <div className="text-slate-600 text-sm leading-relaxed font-medium space-y-3">
              <p><strong>$2,200 per child under 17</strong> - The standard Child Tax Credit for qualifying children.</p>
              <p><strong>$500 per other dependent</strong> - For dependents 17+ or non-child dependents.</p>
              <p><strong>Up to $1,700 refundable</strong> - Additional Child Tax Credit (ACTC) if credit exceeds tax liability.</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xl font-black text-slate-900 border-l-4 border-purple-600 pl-6">
              Phase-Out Rules
            </h4>
            <div className="text-slate-600 text-sm leading-relaxed font-medium space-y-3">
              <p><strong>Single/HOH: $200,000</strong> - Phase-out begins at this Modified AGI level.</p>
              <p><strong>Married: $400,000</strong> - Higher threshold for joint filers.</p>
              <p><strong>$50 per $1,000 over</strong> - Credit reduces by $50 for every $1,000 over the threshold (rounded up).</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xl font-black text-slate-900 border-l-4 border-emerald-600 pl-6">
              Qualifying Child Rules
            </h4>
            <div className="text-slate-600 text-sm leading-relaxed font-medium space-y-3">
              <p><strong>Age:</strong> Must be under 17 at end of tax year (Dec 31).</p>
              <p><strong>Relationship:</strong> Your child, stepchild, foster child, sibling, or descendant.</p>
              <p><strong>Support:</strong> Did not provide more than half of their own support.</p>
              <p><strong>Residency:</strong> Lived with you for more than half the year.</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-8">
            Common Scenarios
          </h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <p className="text-xs font-black text-indigo-600 uppercase mb-2">Head of Household, 2 Kids</p>
              <p className="text-sm font-bold text-slate-800">MAGI: $60k</p>
              <p className="text-2xl font-black text-emerald-600 mt-2">{usd(scSingle.credit)} credit</p>
              <p className="text-xs text-slate-500 mt-1">Up to {usd(scSingle.maxRefundable)} refundable if income tax is lower than the credit</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <p className="text-xs font-black text-indigo-600 uppercase mb-2">Married, 3 Kids</p>
              <p className="text-sm font-bold text-slate-800">MAGI: $150k</p>
              <p className="text-2xl font-black text-emerald-600 mt-2">{usd(scMarried.credit)} credit</p>
              <p className="text-xs text-slate-500 mt-1">Under the $400k threshold: no phase-out</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <p className="text-xs font-black text-rose-600 uppercase mb-2">High Earner</p>
              <p className="text-sm font-bold text-slate-800">Single, MAGI $250k, 1 Child</p>
              <p className="text-2xl font-black text-slate-600 mt-2">{usd(scHigh.credit)} credit</p>
              <p className="text-xs text-slate-500 mt-1">$50k over $200k x $50 per $1,000 = {usd(scHigh.reduction)} reduction</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <p className="text-xs font-black text-purple-600 uppercase mb-2">Blended Family</p>
              <p className="text-sm font-bold text-slate-800">Married, $120k, 2 kids + 1 teen (17)</p>
              <p className="text-2xl font-black text-emerald-600 mt-2">{usd(scBlended.credit)} total</p>
              <p className="text-xs text-slate-500 mt-1">{usd(scBlended.baseCtc)} CTC + {usd(scBlended.baseOdc)} other-dependent credit</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Metadata Section */}
      <section className="grid md:grid-cols-3 gap-12 pt-12 border-t border-slate-100">
        <div className="space-y-4">
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Why use this?</h4>
          <p className="text-sm text-slate-500 leading-relaxed font-medium">
            The Child Tax Credit can dramatically reduce your tax bill or increase your refund. Families who owe little or no income tax can still receive up to <strong>$1,700 per child as a refund</strong> if they have earned income above $2,500. This calculator helps you plan ahead and maximize your benefits.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">How it works</h4>
          <p className="text-sm text-slate-500 leading-relaxed font-medium">
            We calculate your base credit ($2,200 per child under 17, $500 per other dependent), round any MAGI above the threshold up to the next $1,000 and cut the credit by 5% of it, as Schedule 8812 does. The refundable <strong>Additional Child Tax Credit (ACTC)</strong> is the smallest of the remaining credit, $1,700 per child and 15% of earned income above $2,500.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Related Tools</h4>
          <ul className="text-sm text-slate-500 space-y-2 font-medium">
            <li>• <a href="/quarterly-estimated-tax-calculator/" className="font-bold text-indigo-600 hover:underline">Quarterly Tax Calculator</a> - Plan estimated tax payments</li>
            <li>• <a href="/aca-health-insurance-subsidy-calculator/" className="font-bold text-indigo-600 hover:underline">ACA Health Subsidy Calculator</a> - Healthcare costs for families</li>
            <li>• <a href="/salary-tax-estimator/" className="font-bold text-indigo-600 hover:underline">Paycheck Calculator</a> - See how the credit affects your take-home pay</li>
          </ul>
        </div>
      </section>

      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate?.(ToolType.BLOG_CTC_2025)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 Child Tax Credit Guide 2025</h3>
            <p className="text-sm text-slate-600">Complete guide to Child Tax Credit, phase-out rules, ACTC, and how to maximize your tax savings.</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.QUARTERLY_TAX)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📊 Quarterly Tax Calculator</h3>
            <p className="text-sm text-slate-600">Plan your estimated tax payments and see how Child Tax Credit affects your quarterly obligations.</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.ACA_SUBSIDY)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">🏥 ACA Health Insurance Subsidy</h3>
            <p className="text-sm text-slate-600">Calculate healthcare subsidies for families and see how CTC affects your eligibility.</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.SALARY_CALC)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💰 Salary Calculator</h3>
            <p className="text-sm text-slate-600">Calculate your take-home pay and see how Child Tax Credit reduces your tax burden.</p>
          </button>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="Child Tax Credit Calculator"
        calculatorUrl="https://quantcurb.com/child-tax-credit-calculator"
        faqs={[
          {
            question: "How much is the Child Tax Credit for 2026?",
            answer: "The Child Tax Credit is $2,200 per child under 17 for 2026. Up to $1,700 per child can be refundable through the Additional Child Tax Credit (ACTC) if you have earned income over $2,500. Other dependents (17+) qualify for a $500 credit."
          },
          {
            question: "What is the income limit for Child Tax Credit?",
            answer: "The Child Tax Credit begins to phase out at modified AGI of $200,000 for single, head of household and married filing separately filers, and $400,000 for married filing jointly. The amount over the threshold is rounded up to the next $1,000 and the credit drops $50 per $1,000. One child's $2,200 is gone once MAGI is more than $43,000 over the threshold (from $243,001 single, $443,001 joint), because any part of the last $1,000 counts as a full $1,000."
          },
          {
            question: "What is the Additional Child Tax Credit (ACTC)?",
            answer: "ACTC is the refundable portion of the Child Tax Credit. If your CTC exceeds your tax liability, up to $1,700 per child can be refunded to you. ACTC is calculated as 15% of earned income over $2,500, up to the maximum refundable amount."
          },
          {
            question: "Can I claim Child Tax Credit if I'm divorced?",
            answer: "Yes, but only the custodial parent (the parent the child lives with more than half the year) can claim the Child Tax Credit. The non-custodial parent cannot claim it, even if they pay child support. The custodial parent can release the claim to the non-custodial parent using Form 8332."
          },
          {
            question: "Do I qualify for Child Tax Credit if I'm a single parent?",
            answer: "Yes! Single parents can claim the full Child Tax Credit. The phase-out threshold is $200,000 for single filers and head of household. Single parents often also qualify for Earned Income Tax Credit (EITC), which can provide additional tax savings."
          },
          {
            question: "What age do children qualify for Child Tax Credit?",
            answer: "Children must be under 17 at the end of the tax year to qualify for the $2,200 Child Tax Credit. Children 17 and older qualify for the $500 Other Dependent Credit. The child must be your dependent, related to you, live with you for more than half the year, and have a valid Social Security number; from tax year 2025 at least one parent filing the return must also have one."
          },
          {
            question: "Is Child Tax Credit refundable?",
            answer: "Partially. The Child Tax Credit itself is non-refundable (it can only reduce your tax to zero). However, the Additional Child Tax Credit (ACTC) is refundable - up to $1,700 per child can be refunded if you have earned income over $2,500 and your credit exceeds your tax liability."
          },
          {
            question: "How does Child Tax Credit affect my tax return?",
            answer: "The Child Tax Credit directly reduces your tax liability dollar-for-dollar. If your credit exceeds your tax, the refundable portion (ACTC) is refunded to you. For example, with one child, $1,000 of income tax and $30,000 of earned income, $1,000 of the $2,200 credit wipes out the tax and the other $1,200 is refundable, because it is under both the $1,700 cap and 15% of earned income over $2,500 ($4,125)."
          }
        ]}
      />
    </div>
  );
};

export default ChildTaxCreditCalculator;
