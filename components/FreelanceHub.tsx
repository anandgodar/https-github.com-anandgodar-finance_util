
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { toolPath } from '../lib/paths';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import CalculatorFAQ from './CalculatorFAQ';
import { ToolType } from '../types';

import ToolTitle from './ToolTitle';
import { SOURCED_STATES, getSourcedStateTax } from '../lib/state-tax-2026';
import { computeFreelance } from '../lib/freelance-2026';
import type { FilingStatus } from '../lib/state-tax-2026/types';

// Tax rules live in lib/freelance-2026.ts so this island and the
// server-rendered prose on the page compute the same numbers.
const STATE_OPTIONS = [...SOURCED_STATES].sort((a, b) => a.code.localeCompare(b.code));
const usd = (n: number) => `${n < 0 ? '-' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;

/** Example cards: single filer, no expenses unless stated, Florida (no state income tax) unless stated. */
const example = (monthlyRevenue: number, monthlyHours: number, monthlyExpenses = 0, state = 'FL') =>
  computeFreelance({
    monthlyRevenue,
    monthlyHours,
    monthlyExpenses,
    monthlyHealthInsurance: 0,
    monthlyRetirement: 0,
    filingStatus: 'single',
    state: getSourcedStateTax(state),
  });

interface FreelanceHubProps {
  onNavigate?: (tool: ToolType) => void;
  initialState?: string;
}

const FreelanceHub: React.FC<FreelanceHubProps> = ({ onNavigate, initialState }) => {
  const [grossIncome, setGrossIncome] = useState<number>(12000);
  const [hoursWorked, setHoursWorked] = useState<number>(160);
  const [stateCode, setStateCode] = useState<string>(initialState || 'CA');
  
  const [expSoftware, setExpSoftware] = useState<number>(200);
  const [expMarketing, setExpMarketing] = useState<number>(300);
  const [expHardware, setExpHardware] = useState<number>(100);
  const [expHealthcare, setExpHealthcare] = useState<number>(600);
  const [expRetirement, setExpRetirement] = useState<number>(1000);
  const [expOffice, setExpOffice] = useState<number>(400);

  const [filingStatus, setFilingStatus] = useState<FilingStatus>('single');

  const stats = useMemo(
    () => {
      const monthlyExpenses = [expSoftware, expMarketing, expHardware, expOffice].reduce((s, n) => s + Math.max(0, n || 0), 0);
      const r = computeFreelance({
        monthlyRevenue: grossIncome,
        monthlyHours: hoursWorked,
        monthlyExpenses,
        monthlyHealthInsurance: expHealthcare,
        monthlyRetirement: expRetirement,
        filingStatus,
        state: getSourcedStateTax(stateCode),
      });
      return { ...r, monthlyExpenses, monthlyBenefits: Math.max(0, expHealthcare || 0) + Math.max(0, expRetirement || 0) };
    },
    [grossIncome, hoursWorked, stateCode, filingStatus, expSoftware, expMarketing, expHardware, expHealthcare, expRetirement, expOffice]
  );

  const examples = useMemo(
    () => ({
      a: example(18000, 120),
      b: example(15200, 160),
      c: example(12000, 160, 2000),
      fl: example(16000, 160),
      ca: example(16000, 160, 0, 'CA'),
    }),
    []
  );

  const chartData = [
    { name: 'Take Home', value: Math.max(0, stats.monthlyNet), color: '#10b981' },
    { name: 'Taxes', value: Math.max(0, stats.monthlyTax), color: '#4f46e5' },
    { name: 'Expenses', value: Math.max(0, stats.monthlyExpenses), color: '#f43f5e' },
    { name: 'Health + retirement', value: Math.max(0, stats.monthlyBenefits), color: '#fbbf24' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in duration-500 pb-24">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <ToolTitle className="text-3xl font-black text-slate-900 leading-tight">Freelance Tax &amp; <span className="text-indigo-600">Profit Calculator</span></ToolTitle>
          <p className="text-slate-500 mt-2 max-w-lg font-medium">Enter a typical month. The calculator annualizes it, applies the 2026 self-employment tax, federal brackets and your state&apos;s rates, and shows what you keep, your real hourly rate and the W-2 salary with the same take-home pay.</p>
        </div>
        <div className="bg-slate-900 px-8 py-5 rounded-[2.5rem] shadow-2xl text-white border border-slate-800">
           <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-1">Equivalent W-2 Salary</p>
           <p className="text-3xl font-black tracking-tighter">{usd(stats.equivalentSalary)}<span className="text-sm font-bold text-slate-400 ml-1">/yr</span></p>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b pb-4">Income</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-3">Gross Monthly Revenue</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                  <input aria-label="Gross Monthly Revenue" type="number" inputMode="decimal" value={grossIncome} onChange={e => setGrossIncome(Number(e.target.value))} className="w-full pl-10 p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700 focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Hours / Mo</label>
                  <input aria-label="Hours / Mo" type="number" inputMode="decimal" value={hoursWorked} onChange={e => setHoursWorked(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">State</label>
                  <select aria-label="State" value={stateCode} onChange={e => setStateCode(e.target.value)} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700 appearance-none">
                    {STATE_OPTIONS.map((s) => <option key={s.code} value={s.code}>{s.code}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Filing Status</label>
                <select aria-label="Filing Status" value={filingStatus} onChange={e => setFilingStatus(e.target.value as FilingStatus)} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700 appearance-none">
                  <option value="single">Single</option>
                  <option value="married">Married filing jointly (no other income)</option>
                  <option value="hoh">Head of household</option>
                </select>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b pb-4">Monthly Costs</h3>
            <div className="grid grid-cols-2 gap-4">
               <div>
                 <label className="block text-[9px] font-black text-slate-400 uppercase mb-1">Software</label>
                 <input aria-label="Software" type="number" inputMode="decimal" value={expSoftware} onChange={e => setExpSoftware(Number(e.target.value))} className="w-full p-3 bg-slate-50 border-none rounded-xl font-bold" />
               </div>
               <div>
                 <label className="block text-[9px] font-black text-slate-400 uppercase mb-1">Marketing</label>
                 <input aria-label="Marketing" type="number" inputMode="decimal" value={expMarketing} onChange={e => setExpMarketing(Number(e.target.value))} className="w-full p-3 bg-slate-50 border-none rounded-xl font-bold" />
               </div>
               <div>
                 <label className="block text-[9px] font-black text-slate-400 uppercase mb-1">Workspace</label>
                 <input aria-label="Workspace" type="number" inputMode="decimal" value={expOffice} onChange={e => setExpOffice(Number(e.target.value))} className="w-full p-3 bg-slate-50 border-none rounded-xl font-bold" />
               </div>
               <div>
                 <label className="block text-[9px] font-black text-slate-400 uppercase mb-1">Hardware</label>
                 <input aria-label="Hardware" type="number" inputMode="decimal" value={expHardware} onChange={e => setExpHardware(Number(e.target.value))} className="w-full p-3 bg-slate-50 border-none rounded-xl font-bold" />
               </div>
            </div>
            <div className="pt-6 border-t border-slate-50 space-y-4">
               <div>
                 <label className="block text-[9px] font-black text-indigo-500 uppercase mb-1">Health Insurance</label>
                 <input aria-label="Health Insurance" type="number" inputMode="decimal" value={expHealthcare} onChange={e => setExpHealthcare(Number(e.target.value))} className="w-full p-3 bg-indigo-50 border-none rounded-xl font-bold" />
               </div>
               <div>
                 <label className="block text-[9px] font-black text-indigo-500 uppercase mb-1">Solo 401(k) / SEP IRA</label>
                 <input aria-label="Solo 401(k) / SEP IRA" type="number" inputMode="decimal" value={expRetirement} onChange={e => setExpRetirement(Number(e.target.value))} className="w-full p-3 bg-indigo-50 border-none rounded-xl font-bold" />
               </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-8 space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-indigo-600 p-8 rounded-[3rem] text-white shadow-xl flex flex-col justify-center">
               <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-1">Monthly Take-Home</p>
               <h3 className="text-4xl font-black text-white">{usd(stats.monthlyNet)}</h3>
               <p className="text-white/70 text-xs mt-2">after tax, expenses, health and retirement</p>
            </div>
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm text-center flex flex-col justify-center">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Real Hourly Rate</p>
               <h4 className="text-3xl font-black text-slate-900">{stats.hourlyRate < 0 ? '-' : ''}${Math.abs(stats.hourlyRate).toFixed(2)}</h4>
            </div>
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm text-center flex flex-col justify-center">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Tax for the Year</p>
               <h4 className="text-3xl font-black text-rose-500">{usd(stats.totalTax)}</h4>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-12">
             <div className="h-64 w-64 flex-shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={chartData} cx="50%" cy="50%" innerRadius={70} outerRadius={90} paddingAngle={8} dataKey="value">
                      {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip formatter={(value: number) => usd(value)} />
                    <Legend verticalAlign="bottom" align="center" iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
             </div>
             <div className="flex-1 space-y-6">
                <h4 className="text-slate-900 font-black uppercase text-[10px] tracking-widest">Your 2026 tax, by part (full year)</h4>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-slate-100 pb-2"><dt className="text-slate-500 font-medium">Self-employment tax</dt><dd className="font-black text-slate-900">{usd(stats.seTax)}</dd></div>
                  <div className="flex justify-between border-b border-slate-100 pb-2"><dt className="text-slate-500 font-medium">Federal income tax</dt><dd className="font-black text-slate-900">{usd(stats.federalIncomeTax)}</dd></div>
                  <div className="flex justify-between border-b border-slate-100 pb-2"><dt className="text-slate-500 font-medium">State income tax (rough guide)</dt><dd className="font-black text-slate-900">{usd(stats.stateTax)}</dd></div>
                  <div className="flex justify-between"><dt className="text-slate-500 font-medium">Set aside, as a share of revenue</dt><dd className="font-black text-indigo-600">{(stats.taxShareOfRevenue * 100).toFixed(1)}%</dd></div>
                </dl>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Federal income tax is after the standard deduction{stats.federal.qbiDeduction > 0 ? `, half the self-employment tax and a ${usd(stats.federal.qbiDeduction)} QBI deduction` : ' and half the self-employment tax'}. Twelve months like this one are assumed, with no other income and no tax credits.
                </p>
             </div>
          </div>
        </div>
      </div>

      <section className="mt-20 pt-16 border-t border-slate-200 space-y-16">
        <header className="max-w-3xl">
          <h2 className="text-4xl font-black text-slate-900 leading-tight">From <span className="text-indigo-600">invoice total</span> to money you keep</h2>
          <p className="text-slate-500 mt-4 text-lg font-medium leading-relaxed">
            Going from a W-2 job to 1099 work changes three things: you pay both halves of Social Security and Medicare, you buy your own benefits, and some of your hours are unpaid.
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div className="space-y-6">
            <h3 className="text-xl font-black text-slate-900 border-l-4 border-indigo-600 pl-6">Self-employment tax</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              The rate is 15.3% (12.4% Social Security plus 2.9% Medicare), charged on 92.35% of net profit. In 2026 the Social Security part stops at $184,500 of earnings. An employee pays 7.65% and the employer pays the other 7.65%. Half of your self-employment tax is deducted before income tax.
            </p>
          </div>
          <div className="space-y-6">
            <h3 className="text-xl font-black text-slate-900 border-l-4 border-emerald-500 pl-6">Business costs and personal benefits</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Software, marketing, hardware and workspace go on Schedule C and lower both self-employment tax and income tax. Your own health insurance and solo 401(k) or SEP contributions lower income tax only, so the calculator takes them off after self-employment tax.
            </p>
          </div>
          <div className="space-y-6">
            <h3 className="text-xl font-black text-slate-900 border-l-4 border-amber-500 pl-6">Real hourly rate</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              This is monthly take-home divided by every hour you work. Enter total hours, including quotes, invoicing and admin, not only the hours you bill, or the rate will look better than it is.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 p-12 rounded-[3rem] border border-slate-100">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-3">What a rate is worth as a salary</h3>
          <p className="text-sm text-slate-600 mb-8">Computed by this calculator for a single filer in Florida (no state income tax) with every hour billed. The salary is the one with the same 2026 take-home pay; it ignores benefits an employer would add.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-100">
               <p className="text-sm font-bold text-slate-800">$150/hr, 120 hrs a month</p>
               <p className="text-xs text-slate-500 mt-1">Same take-home as a {usd(examples.a.equivalentSalary)} salary</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-100">
               <p className="text-sm font-bold text-slate-800">$95/hr, 160 hrs a month</p>
               <p className="text-xs text-slate-500 mt-1">Same take-home as a {usd(examples.b.equivalentSalary)} salary</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-100">
               <p className="text-sm font-bold text-slate-800">$75/hr, 160 hrs, $2,000 costs</p>
               <p className="text-xs text-slate-500 mt-1">Same take-home as a {usd(examples.c.equivalentSalary)} salary</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-100">
               <p className="text-sm font-bold text-slate-800">$100/hr, 160 hrs: Florida or California</p>
               <p className="text-xs text-slate-500 mt-1">{usd(examples.fl.annualNet)} a year in Florida, {usd(examples.ca.annualNet)} in California</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-12 pt-12 border-t border-slate-100">
        <div className="space-y-4">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">How it works</h3>
          <p className="text-sm text-slate-500 leading-relaxed font-medium">
            1. Revenue minus business costs, times 12, is net profit. 2. Self-employment tax on 92.35% of it. 3. Federal income tax on profit less half that tax, health insurance, retirement contributions, the standard deduction and the QBI deduction. 4. State tax from our 2026 state tables. 5. What is left, divided by 12 and by your hours.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Related Tools</h3>
          <ul className="text-sm text-slate-500 space-y-2 font-medium">
            <li>• <a href="/quarterly-estimated-tax-calculator/" className="font-bold text-indigo-600 hover:underline">Quarterly Tax Calculator</a>: turn the tax above into 1040-ES payments</li>
            <li>• <a href="/aca-health-insurance-subsidy-calculator/" className="font-bold text-indigo-600 hover:underline">ACA Subsidy Calculator</a>: marketplace credit for the self-employed</li>
            <li>• <a href="/salary-tax-estimator/" className="font-bold text-indigo-600 hover:underline">Salary Calculator</a>: take-home pay on a W-2 offer</li>
          </ul>
        </div>
      </section>


      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href={toolPath(ToolType.BLOG_TAX_DEDUCTIONS)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 Tax Deductions for Freelancers 2026</h3>
            <p className="text-sm text-slate-600">Home office, mileage, equipment, health insurance and other Schedule C write-offs, with examples.</p>
          </Link>
          <Link href={toolPath(ToolType.QUARTERLY_TAX)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📊 Quarterly Tax Calculator</h3>
            <p className="text-sm text-slate-600">Work out the 1040-ES payment that meets the safe harbor.</p>
          </Link>
          <Link href={toolPath(ToolType.BLOG_SE_TAX)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 Self-Employment Tax Guide 2026</h3>
            <p className="text-sm text-slate-600">How the 15.3% rate, the wage base and the half deduction work.</p>
          </Link>
          <Link href={toolPath(ToolType.BLOG_1099_W2)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 1099 vs W-2 in 2026</h3>
            <p className="text-sm text-slate-600">Taxes, benefits and the rate you need to break even.</p>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="Freelance Hub"
        calculatorUrl="https://quantcurb.com/freelance-profit-hub/"
        faqs={[
          {
            question: "How do I calculate my freelance take-home pay?",
            answer: "Start with revenue, subtract business costs to get net profit, then subtract self-employment tax, federal income tax and state income tax. Take off the health insurance and retirement contributions you pay yourself, and what is left is your take-home pay. The calculator does this for a full year and divides by 12."
          },
          {
            question: "What is self-employment tax and how much is it?",
            answer: "It is Social Security and Medicare for people who work for themselves: 15.3% (12.4% plus 2.9%) of 92.35% of net profit, or about 14.13% of profit. The 12.4% part stops at $184,500 of earnings in 2026 ($192,300 in 2027). You deduct half of it before figuring income tax. It is in addition to income tax."
          },
          {
            question: "What business expenses can I deduct as a freelancer?",
            answer: "Ordinary and necessary costs of the business: software, advertising, equipment, supplies, professional fees, business mileage and a qualifying home office, among others. They go on Schedule C and lower both self-employment tax and income tax. Keep records for each one."
          },
          {
            question: "How do I calculate my real hourly rate as a freelancer?",
            answer: "Divide take-home pay by all the hours you worked, including admin and sales. If you bill $100 an hour but only 20 of your 40 weekly hours are billable, you gross $50 for each hour worked before any tax or costs."
          },
          {
            question: "How is the equivalent W-2 salary worked out?",
            answer: "It is the salary whose 2026 take-home pay (after federal tax, FICA and state tax, same filing status and state) equals your freelance take-home. Because your take-home here is after your own health insurance and retirement contributions, the comparison assumes the employer would cover those same amounts. Paid leave, bonuses and job security are not priced in."
          },
          {
            question: "How much should I set aside for taxes as a freelancer?",
            answer: `Use the "set aside" percentage in your result; it depends on profit, state and filing status. As examples from this calculator, a single filer in Florida with $15,200 of monthly revenue and no costs owes ${(examples.b.taxShareOfRevenue * 100).toFixed(0)}% of revenue for 2026, and one with $16,000 in California owes ${(examples.ca.taxShareOfRevenue * 100).toFixed(0)}%. Most freelancers pay it in quarterly installments.`
          },
          {
            question: "What is the home office deduction for freelancers?",
            answer: "If you use part of your home regularly and only for business, as your principal place of business or to meet clients, you can deduct it. The simplified method is $5 per square foot up to 300 square feet ($1,500). The regular method uses the business share of your actual home costs."
          }
        ]}
      />
    </div>
  );
};

export default FreelanceHub;
