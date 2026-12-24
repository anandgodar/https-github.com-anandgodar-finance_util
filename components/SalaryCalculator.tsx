
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { toolPath } from '../lib/paths';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import CalculatorFAQ from './CalculatorFAQ';
import { ToolType } from '../types';

import ToolTitle from './ToolTitle';
import { computePaycheck } from '../lib/paycheck-engine';
import { SOURCED_STATES, getSourcedStateTax } from '../lib/state-tax-2026';
import { RETIREMENT_LIMITS_2026 } from '../lib/retirement-2026';

interface TaxBracket {
  limit: number | null;
  rate: number;
}

// Every state and DC has a sourced 2026 spec in lib/state-tax-2026.
const STATE_OPTIONS = [...SOURCED_STATES].sort((a, b) => a.code.localeCompare(b.code));
const K401_LIMIT = RETIREMENT_LIMITS_2026.k401;

interface SalaryCalculatorProps {
  onNavigate?: (tool: ToolType) => void;
  initialState?: string; // State code (e.g., 'CA', 'TX')
  customTitle?: string; // Custom H1 title (e.g., "Salary Tax Calculator - California")
  introText?: string; // Custom intro text for state-specific pages
}

type PayFrequency = 'weekly' | 'bi-weekly' | 'semi-monthly' | 'monthly' | 'annual';

const SalaryCalculator: React.FC<SalaryCalculatorProps> = ({ onNavigate, initialState, customTitle, introText }) => {
  const [annualGross, setAnnualGross] = useState<number>(125000);
  const [bonus, setBonus] = useState<number>(15000);
  const [stateCode, setStateCode] = useState<string>(initialState || 'CA');
  const [contrib401kPercent, setContrib401kPercent] = useState<number>(10);
  const [healthInsurance, setHealthInsurance] = useState<number>(3600);
  const [payFrequency, setPayFrequency] = useState<PayFrequency>('monthly');
  const [filingStatus, setFilingStatus] = useState<'single' | 'married' | 'hoh'>('single');

  /** Sourced 2026 state rules (lib/state-tax-2026). */
  const stateSpec = useMemo(() => getSourcedStateTax(stateCode) ?? STATE_OPTIONS[0], [stateCode]);
  const stateName = stateSpec.name;

  /**
   * Brackets shown in the chart: the schedule the engine applies for the
   * chosen filing status (NJ joint filers use Table B, not Table A).
   */
  const displayBrackets = useMemo<TaxBracket[] | undefined>(
    () =>
      stateSpec.wageTax.kind === 'brackets'
        ? stateSpec.wageTax[filingStatus].map((b) => ({ limit: b.upTo, rate: b.rate }))
        : undefined,
    [stateSpec, filingStatus]
  );
  const displayFlatRate = stateSpec.wageTax.kind === 'flat' ? stateSpec.wageTax.rate : 0;

  const stats = useMemo(() => {
    const salary = Math.max(0, annualGross || 0);
    const totalGross = salary + Math.max(0, bonus || 0);
    // Employee deferrals stop at the 2026 limit ($24,500 under age 50).
    const contrib401kAmount = Math.min((salary * contrib401kPercent) / 100, K401_LIMIT);
    const premiums = Math.min(Math.max(0, healthInsurance || 0), totalGross - contrib401kAmount);

    // Shared engine: 2026 federal brackets + standard deduction (IRS Rev. Proc.
    // 2025-32), 2026 FICA (SSA) and the sourced state spec (lib/state-tax-2026).
    // Premiums are treated as Section 125 (cafeteria plan) deductions, which
    // escape FICA as well as income tax; 401(k) deferrals do not escape FICA.
    const result = computePaycheck({
      grossWages: totalGross,
      preTaxDeductions: contrib401kAmount + premiums,
      cafeteriaDeductions: premiums,
      filingStatus,
      state: stateSpec,
    });

    // Premiums that swallow the whole paycheck leave nothing, not less than nothing.
    const net = Math.max(0, result.net);
    const payFrequencyAmounts = {
      weekly: net / 52,
      'bi-weekly': net / 26,
      'semi-monthly': net / 24,
      monthly: net / 12,
      annual: net
    };

    return {
      totalGross,
      taxableGross: result.adjustedWages,
      net,
      monthlyNet: net / 12,
      payFrequencyAmount: payFrequencyAmounts[payFrequency],
      fedTax: result.federal.tax,
      fica: result.fica.total,
      stateTax: result.state.tax + result.state.payrollTotal,
      statePayroll: result.state.payroll,
      totalTax: result.totalTax,
      effectiveRate: result.effectiveRate * 100,
      deductions: contrib401kAmount + premiums,
      contrib401kAmount,
      hitLimit: (salary * contrib401kPercent) / 100 > K401_LIMIT,
      stateTaxable: result.state.taxable
    };
  }, [annualGross, bonus, stateSpec, contrib401kPercent, healthInsurance, payFrequency, filingStatus]);

  // Marginal Rate Visualization Data
  const bracketVisualData = useMemo(() => {
    if (!displayBrackets) return [];
    let prev = 0;
    return displayBrackets.map((b, i) => {
      const isCurrent = stats.stateTaxable > prev && stats.stateTaxable <= (b.limit ?? Infinity);
      const label = b.limit ? `$${(b.limit / 1000).toFixed(0)}k` : 'Max';
      const range = b.limit ? `${(prev / 1000).toFixed(0)}k - ${(b.limit / 1000).toFixed(0)}k` : `>${(prev / 1000).toFixed(0)}k`;
      const res = {
        name: label,
        rate: b.rate * 100,
        range,
        isActive: stats.stateTaxable > prev,
        isCurrent: isCurrent
      };
      prev = b.limit ?? Infinity;
      return res;
    });
  }, [displayBrackets, stats.stateTaxable]);

  const chartData = [
    { name: 'Take Home', value: Math.max(0, stats.net), color: '#4f46e5' },
    { name: 'Federal Tax', value: stats.fedTax, color: '#f43f5e' },
    { name: 'FICA', value: stats.fica, color: '#fbbf24' },
    { name: 'State Tax', value: stats.stateTax, color: '#10b981' },
    { name: '401k / Benefits', value: stats.deductions, color: '#94a3b8' },
  ];

  const cascadeData = [
    { name: 'Gross', value: stats.totalGross },
    { name: 'Taxable', value: stats.taxableGross },
    { name: 'Net Pay', value: stats.net }
  ];

  // State pages pass customTitle and bring their own explainer, sources and FAQ
  // (StatePaycheckDepth), so the general explainer, FAQ and state list below
  // render only on the main /salary-tax-estimator/ page. FAQ figures come from
  // the same engine the calculator uses, so the text cannot drift from it.
  const isMainPage = !customTitle;
  const faqFacts = useMemo(() => {
    const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
    const at100k = (code: string, k401 = 0) =>
      computePaycheck({ grossWages: 100000, preTaxDeductions: k401, filingStatus: 'single', state: getSourcedStateTax(code) ?? null });
    const plain = at100k('TX');
    const with401k = at100k('TX', 10000);
    return {
      tx: usd(plain.net),
      ca: usd(at100k('CA').net),
      ny: usd(at100k('NY').net),
      cost401k: usd(plain.net - with401k.net),
      saved401k: usd(plain.totalTax - with401k.totalTax),
      noWageTax: STATE_OPTIONS.filter((s) => s.wageTax.kind === 'none').map((s) => s.name).sort(),
    };
  }, []);

  return (
    <article className="max-w-7xl mx-auto space-y-12 animate-in fade-in duration-500 pb-24">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 bg-white p-12 rounded-[4.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
        <div className="relative z-10 flex-1">
          <div className="flex items-center gap-3 mb-4">
             <span className="px-4 py-1.5 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg shadow-indigo-100">Paycheck</span>
             <span className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">Tax year 2026</span>
          </div>
          <ToolTitle className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-tight">
            {customTitle ? (
              <span>{customTitle.split(' - ').map((part, i) => 
                i === 0 ? (
                  <span key={i}>{part.split(' ').map((word, j) => 
                    j === 0 ? (
                      <span key={j}><span className="text-indigo-600">{word}</span> </span>
                    ) : (
                      <span key={j}>{word} </span>
                    )
                  )}</span>
                ) : (
                  <span key={i}> - <span className="text-indigo-600">{part}</span></span>
                )
              )}</span>
            ) : (
              <>
                Salary <span className="text-indigo-600">Calculator</span> 2026: Take-Home Pay After Tax
              </>
            )}
          </ToolTitle>
               <p className="text-slate-500 mt-2 max-w-lg font-medium text-lg leading-relaxed">
                 {introText || "Use this salary calculator to see your take-home pay for tax year 2026. Enter your annual salary and state, and it subtracts federal income tax, state income tax and FICA (Social Security and Medicare), then shows your net pay per year and per weekly, bi-weekly, semi-monthly or monthly paycheck. It covers all 50 states and DC, three filing statuses, and pre-tax 401(k) and health insurance deductions."}
               </p>
        </div>
        <div className="bg-slate-900 px-12 py-10 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden flex flex-col items-center justify-center min-w-[320px] border border-slate-800">
           <div className="relative z-10 text-center">
             <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-2">Effective Tax Rate</h2>
             <p className="text-6xl font-black tracking-tighter">{stats.effectiveRate.toFixed(1)}%</p>
             <p className="text-[9px] font-black text-slate-500 uppercase mt-1 tracking-widest">All taxes as a share of gross pay</p>
           </div>
           <div className="absolute inset-0 opacity-5 flex items-center justify-center pointer-events-none">
              <span className="text-[10rem] font-black select-none uppercase">Tax</span>
           </div>
        </div>
      </header>

      {/* What take-home pay means (main page only) */}
      {isMainPage && (
      <section className="bg-indigo-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-4">What is Take-Home Pay?</h2>
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-700 leading-relaxed font-medium mb-4">
            <strong>Take-home pay</strong> (also called net pay) is the amount of money you actually receive in your paycheck after all deductions are subtracted from your gross salary.
          </p>
          <p className="text-slate-700 leading-relaxed font-medium mb-4">
            <strong>Deductions include:</strong>
          </p>
          <ol className="list-decimal list-inside space-y-2 text-slate-700 ml-4">
            <li><strong>Federal Income Tax:</strong> Based on your tax bracket (10% to 37% in 2026)</li>
            <li><strong>State Income Tax:</strong> Varies by state (0% to 13.3% in California)</li>
            <li><strong>FICA Taxes:</strong> Social Security (6.2% up to $184,500) + Medicare (1.45%)</li>
            <li><strong>401(k) Contributions:</strong> Pre-tax savings that lower income tax but not FICA, up to $24,500 in 2026</li>
            <li><strong>Health Insurance:</strong> Premiums paid through an employer&apos;s Section 125 plan, which lower both income tax and FICA</li>
          </ol>
          <p className="text-slate-600 text-sm mt-4">
            The calculator applies these to one year of pay for any state or DC and divides the result by your number of paychecks. It estimates the tax you owe for the year; the amount withheld depends on your W-4.
          </p>
        </div>
      </section>
      )}

      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-8">
          <section className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm space-y-10">
            <header className="flex justify-between items-center border-b border-slate-50 pb-6">
               <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Your Pay</h3>
               <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase">Step 1</span>
            </header>
            
            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex justify-between items-end px-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Base Annual Salary ($)</label>
                  <span className="text-2xl font-black text-slate-900">${Math.max(0, annualGross || 0).toLocaleString()}</span>
                </div>
                <input aria-label="Base Annual Salary ($)" 
                  type="range" 
                  min="20000" 
                  max="1000000" 
                  step="5000" 
                  value={annualGross} 
                  onChange={e => setAnnualGross(Number(e.target.value))} 
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" 
                />
                <input aria-label="Base annual salary, exact amount ($)"
                  type="number" inputMode="decimal" 
                  value={annualGross} 
                  onChange={e => setAnnualGross(Number(e.target.value))} 
                  className="w-full p-5 bg-slate-50 border-none rounded-[1.5rem] font-black text-2xl text-slate-700 shadow-inner focus:ring-2 focus:ring-indigo-500 transition-all" 
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Annual Bonus ($)</label>
                   <input aria-label="Annual Bonus ($)" 
                     type="number" inputMode="decimal" 
                     value={bonus} 
                     onChange={e => setBonus(Number(e.target.value))} 
                     className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-lg text-slate-700 shadow-inner" 
                   />
                </div>
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">State</label>
                   <select aria-label="State" 
                     value={stateCode} 
                     onChange={e => setStateCode(e.target.value)} 
                     className="w-full p-4 bg-slate-900 text-white border-none rounded-2xl font-black text-sm appearance-none shadow-xl cursor-pointer"
                   >
                     {STATE_OPTIONS.map((s) => (
                       <option key={s.code} value={s.code}>{s.code} - {s.name}</option>
                     ))}
                   </select>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white p-10 rounded-[3.5rem] border border-indigo-100 shadow-sm space-y-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 text-6xl opacity-5 font-black select-none pointer-events-none">🛡️</div>
            <header className="flex justify-between items-center border-b border-slate-50 pb-6 relative z-10">
               <h3 className="text-sm font-black text-indigo-600 uppercase tracking-widest">Pre-Tax Deductions</h3>
               <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase">Step 2</span>
            </header>

            <div className="space-y-10 relative z-10">
              <div className="space-y-4">
                <div className="flex justify-between items-end px-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Pre-Tax 401(k) (% of base salary)</label>
                  <span className="text-2xl font-black text-indigo-600">{contrib401kPercent}%</span>
                </div>
                <input aria-label="Pre-Tax 401(k) (% of base salary)" 
                  type="range" 
                  min="0" 
                  max="30" 
                  step="1" 
                  value={contrib401kPercent} 
                  onChange={e => setContrib401kPercent(Number(e.target.value))} 
                  className="w-full h-2 bg-indigo-50 rounded-lg appearance-none cursor-pointer accent-indigo-600" 
                />
                <p className="text-xs font-medium text-slate-500 px-1">
                  ${Math.round(stats.contrib401kAmount).toLocaleString()} a year{stats.hitLimit ? ', capped at the 2026 employee limit' : ''}. Catch-up contributions from age 50 are not modeled.
                </p>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Pre-Tax Health Premiums ($/yr)</label>
                <input aria-label="Pre-Tax Health Premiums ($/yr)" 
                  type="number" inputMode="decimal" 
                  value={healthInsurance} 
                  onChange={e => setHealthInsurance(Number(e.target.value))} 
                  className="w-full p-5 bg-slate-50 border-none rounded-[1.5rem] font-black text-2xl text-slate-700 shadow-inner focus:ring-2 focus:ring-indigo-500 transition-all" 
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Filing Status</label>
                <select aria-label="Filing Status" 
                  value={filingStatus} 
                  onChange={e => setFilingStatus(e.target.value as 'single' | 'married' | 'hoh')} 
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-sm text-slate-700 shadow-inner"
                >
                  <option value="single">Single</option>
                  <option value="married">Married Filing Jointly</option>
                  <option value="hoh">Head of Household</option>
                </select>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Pay Frequency</label>
                <div className="grid grid-cols-2 gap-3">
                  {(['weekly', 'bi-weekly', 'semi-monthly', 'monthly'] as PayFrequency[]).map((freq) => (
                    <button
                      key={freq}
                      onClick={() => setPayFrequency(freq)}
                      className={`p-4 rounded-2xl font-bold text-sm transition-all ${
                        payFrequency === freq
                          ? 'bg-indigo-600 text-white shadow-lg'
                          : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {freq === 'bi-weekly' ? 'Bi-Weekly' : freq === 'semi-monthly' ? 'Semi-Monthly' : freq.charAt(0).toUpperCase() + freq.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-indigo-600 p-8 rounded-[3rem] text-white shadow-xl flex flex-col justify-center text-center group hover:scale-105 transition-transform duration-500">
               <p className="text-white/60 text-[9px] font-black uppercase tracking-widest mb-1">
                 {payFrequency === 'weekly' ? 'Weekly' : payFrequency === 'bi-weekly' ? 'Bi-Weekly' : payFrequency === 'semi-monthly' ? 'Semi-Monthly' : 'Monthly'} Net Pay
               </p>
               <h3 className="text-4xl font-black text-white tracking-tighter">${Math.round(stats.payFrequencyAmount).toLocaleString()}</h3>
               <p className="text-[9px] font-black text-indigo-300 uppercase mt-2">After tax and deductions</p>
            </div>
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-center text-center group hover:scale-105 transition-transform duration-500">
               <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Monthly Equivalent</p>
               <h4 className="text-3xl font-black text-slate-900 tracking-tighter">${Math.round(stats.monthlyNet).toLocaleString()}</h4>
               <p className="text-[9px] font-black text-emerald-500 uppercase mt-2">Annual net / 12</p>
            </div>
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-center text-center group hover:scale-105 transition-transform duration-500">
               <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Annual Take Home</p>
               <h4 className="text-3xl font-black text-slate-900 tracking-tighter">${Math.round(stats.net).toLocaleString()}</h4>
               <p className="text-[9px] font-black text-indigo-600 uppercase mt-2">Per year</p>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm space-y-12">
             <header className="flex justify-between items-end border-b border-slate-50 pb-6">
               <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Where Your Pay Goes</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Annual amounts</p>
               </div>
               <div className="flex gap-4">
                  <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-indigo-600"></div><span className="text-[9px] font-black text-slate-400 uppercase">Take home</span></div>
                  <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div><span className="text-[9px] font-black text-slate-400 uppercase">Taxes</span></div>
               </div>
             </header>

             <div className="flex flex-col md:flex-row items-center gap-12">
               <div className="h-72 w-full md:w-1/2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie 
                        data={chartData} 
                        cx="50%" 
                        cy="50%" 
                        innerRadius={80} 
                        outerRadius={105} 
                        paddingAngle={8} 
                        dataKey="value"
                        stroke="none"
                      >
                        {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)' }} 
                        itemStyle={{ fontWeight: 900, textTransform: 'uppercase', fontSize: '10px' }}
                      />
                      <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase' }} />
                    </PieChart>
                  </ResponsiveContainer>
               </div>
               
               <div className="w-full md:w-1/2 space-y-6">
                  <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl space-y-6">
                    <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] text-center">Gross, taxable and net pay</h4>
                    <div className="h-44 w-full">
                       <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={cascadeData} layout="vertical">
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={9} fontWeight={900} width={60} axisLine={false} tickLine={false} />
                            <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{backgroundColor: '#0f172a', border: 'none', borderRadius: '12px'}} />
                            <Bar dataKey="value" fill="#6366f1" radius={[0, 8, 8, 0]} barSize={25} />
                          </BarChart>
                       </ResponsiveContainer>
                    </div>
                  </div>
               </div>
             </div>
          </div>

          {displayBrackets ? (
            <section className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm space-y-8 animate-in slide-in-from-bottom-5 duration-700">
               <header className="flex justify-between items-end border-b border-slate-50 pb-6">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">{stateName} Income Tax Brackets</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Rate on each slice of state taxable income</p>
                  </div>
                  <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase">Graduated rates</span>
               </header>
               
               <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={bracketVisualData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={9} fontWeight={900} />
                      <YAxis axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={9} hide />
                      <Tooltip 
                        cursor={{ fill: '#f8fafc' }}
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const data = payload[0].payload;
                            return (
                              <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-slate-800 space-y-1">
                                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Bracket Range</p>
                                <p className="text-sm font-black">{data.range}</p>
                                <p className="text-xl font-black">{data.rate.toFixed(2)}% <span className="text-[10px] text-slate-500 font-bold uppercase">Rate</span></p>
                                {data.isCurrent && <p className="text-[8px] font-black text-emerald-400 uppercase mt-2 flex items-center gap-1">● Your top bracket</p>}
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Bar dataKey="rate" radius={[8, 8, 8, 8]} barSize={40}>
                        {bracketVisualData.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.isCurrent ? '#4f46e5' : entry.isActive ? '#e2e8f0' : '#f1f5f9'}
                            className="transition-all duration-500"
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
               </div>
               
               <div className="bg-slate-50 p-6 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="space-y-1 text-center md:text-left">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stats.statePayroll.length > 0 ? 'State Tax + Payroll Contributions' : 'Calculated State Tax'}</p>
                    <p className="text-3xl font-black text-slate-900">${Math.round(stats.stateTax).toLocaleString()}</p>
                  </div>
                  <div className="flex-1 max-w-sm">
                    <p className="text-[10px] text-slate-500 font-medium leading-relaxed text-center md:text-right">
                      Your state taxable income reaches <strong>{bracketVisualData.filter(b => b.isActive).length}</strong> bracket{bracketVisualData.filter(b => b.isActive).length === 1 ? '' : 's'}. The <span className="text-indigo-600 font-black">highlighted column</span> is the rate on your last dollar.
                    </p>
                  </div>
               </div>
            </section>
          ) : (
            <section className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm space-y-6">
               <div className="flex justify-between items-center">
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">{stateSpec.wageTax.kind === 'none' ? `${stateName}: No State Income Tax on Wages` : `${stateName} Flat Income Tax`}</h3>
                  <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase">{stateSpec.wageTax.kind === 'none' ? 'No wage tax' : 'Flat rate'}</span>
               </div>
               <div className="bg-slate-900 p-8 rounded-[3rem] text-center space-y-4">
                  <p className="text-indigo-400 text-[10px] font-black uppercase tracking-widest">State income tax rate</p>
                  <p className="text-6xl font-black text-white">{(displayFlatRate * 100).toFixed(2)}%</p>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{stats.statePayroll.length > 0 ? `State tax + payroll contributions: $${Math.round(stats.stateTax).toLocaleString()}` : `State tax on your pay: $${Math.round(stats.stateTax).toLocaleString()}`}</p>
               </div>
            </section>
          )}

          <p className="text-xs text-slate-500 leading-relaxed px-4">
            State figures for tax year {stateSpec.taxYear}: {stateSpec.wageTax.source} (read {stateSpec.wageTax.retrievedAt}).
            {stateSpec.lines.some((l) => !l.computed) ? ' Local income taxes are not included.' : ''}
            {stateCode === 'PA' ? ' Pennsylvania taxes 401(k) contributions in the year you make them, so they do not lower the state line here.' : ''}
            {stateCode === 'NJ' ? ' New Jersey taxes health premiums paid through a Section 125 plan, so they do not lower the state line here.' : ''}
          </p>

        </div>
      </div>

      {isMainPage && (
      <section className="mt-20 pt-16 border-t border-slate-200 space-y-12">
        <header className="max-w-4xl text-left">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight tracking-tighter">How the <span className="text-indigo-600">calculation</span> works</h2>
          <p className="text-slate-500 mt-6 text-xl font-medium leading-relaxed max-w-3xl">
            Gross pay minus pre-tax deductions gives taxable wages. The 2026 federal standard deduction and brackets, then your state&apos;s own rules, are applied to that; Social Security and Medicare are figured on gross pay less health premiums.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-16 text-left">
          <section className="space-y-4">
            <h3 className="text-2xl font-black text-slate-900 leading-tight tracking-tight">What a 401(k) contribution costs</h3>
            <p className="text-slate-500 text-base leading-relaxed font-medium">
              On a $100,000 single salary in Texas, putting $10,000 into a pre-tax 401(k) cuts 2026 tax by {faqFacts.saved401k}, so take-home pay falls by {faqFacts.cost401k}, not $10,000. The money is taxed later, when you withdraw it.
            </p>
          </section>
          <section className="space-y-4">
            <h3 className="text-2xl font-black text-slate-900 leading-tight tracking-tight">Effective and marginal rates</h3>
            <p className="text-slate-500 text-base leading-relaxed font-medium">
              The <strong>effective rate</strong> at the top is all taxes divided by gross pay. The <strong>marginal rate</strong> is the tax on your next dollar, which is what a raise or a pre-tax deduction changes. To see yours, add $1,000 of bonus and compare the annual take-home figure.
            </p>
          </section>
          <section className="space-y-4">
            <h3 className="text-2xl font-black text-slate-900 leading-tight tracking-tight">What is left out</h3>
            <p className="text-slate-500 text-base leading-relaxed font-medium">
              City and county income taxes, tax credits such as the child tax credit, itemized deductions, the deductions for tips and overtime, a second job or a spouse&apos;s pay, and catch-up contributions. A joint filer should enter both salaries only as a rough guide, because each spouse has a separate Social Security cap.
            </p>
          </section>
        </div>
      </section>
      )}

      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href={toolPath(ToolType.BLOG_TAKE_HOME_PAY)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 How to Calculate Take-Home Pay 2026</h3>
            <p className="text-sm text-slate-600">The same calculation by hand: federal tax, state tax, FICA and 401(k) deductions.</p>
          </Link>
          <Link href={toolPath(ToolType.RETIREMENT_OPTIMIZER)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">🎯 401(k) and IRA Calculator</h3>
            <p className="text-sm text-slate-600">Compare a 401(k) with match, a traditional IRA and a Roth IRA after tax.</p>
          </Link>
          <Link href={toolPath(ToolType.FREELANCE_PROFIT)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💼 Freelance Profit Hub</h3>
            <p className="text-sm text-slate-600">Calculate your 1099 income and self-employment taxes.</p>
          </Link>
          <Link href={toolPath(ToolType.QUARTERLY_TAX)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📅 Quarterly Tax Calculator</h3>
            <p className="text-sm text-slate-600">Plan your estimated tax payments for freelancers and contractors.</p>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      {isMainPage && (
      <CalculatorFAQ
        calculatorName="Salary Calculator"
        calculatorUrl="https://quantcurb.com/salary-tax-estimator/"
        faqs={[
          {
            question: "How do I calculate my take-home pay?",
            answer: "Your take-home pay is your gross salary minus federal taxes, state taxes, FICA (Social Security and Medicare), and deductions like 401(k) contributions and health insurance. Enter your salary, bonus, state, filing status, 401(k) percentage and yearly health premiums above to see the result for tax year 2026."
          },
          {
            question: "What is the difference between gross pay and net pay?",
            answer: "Gross pay is your total salary before any deductions. Net pay (take-home pay) is what you actually receive after all taxes and deductions are subtracted. For example, a single filer with $100,000 of gross pay and no pre-tax deductions keeps " + faqFacts.tx + " in Texas and " + faqFacts.ca + " in California for 2026."
          },
          {
            question: "How much will I take home if I make $100,000 a year?",
            answer: `It depends on your state, filing status, and deductions. For a single filer taking the standard deduction with no pre-tax deductions, the 2026 figures are ${faqFacts.tx} a year in Texas (no state income tax), ${faqFacts.ca} in California and ${faqFacts.ny} in New York State (local taxes such as New York City's are not included).`
          },
          {
            question: "How does 401(k) contribution affect my take-home pay?",
            answer: `Pre-tax 401(k) contributions lower your federal and (in most states) state taxable income, but not Social Security or Medicare tax. On a $100,000 single salary in Texas, a $10,000 contribution saves ${faqFacts.saved401k} of 2026 tax and lowers take-home pay by ${faqFacts.cost401k}. The 2026 employee limit is $24,500 ($32,500 from age 50, $35,750 at ages 60 to 63).`
          },
          {
            question: "What is FICA tax?",
            answer: "FICA (Federal Insurance Contributions Act) includes Social Security tax (6.2% on income up to $184,500 in 2026) and Medicare tax (1.45% on all income). An additional 0.9% Medicare tax applies to wages above $200,000 ($250,000 for joint filers). For 2027 the Social Security cap rises to $192,300 (SSA)."
          },
          {
            question: "How do state taxes affect my take-home pay?",
            answer: `State income tax varies widely. ${faqFacts.noWageTax.length} states have no tax on wages (${faqFacts.noWageTax.join(', ')}). Others use a flat rate or graduated brackets, up to California's 13.3% top rate (12.3% plus a 1% surcharge on taxable income over $1 million). Some states also withhold payroll contributions, such as California SDI. Pick your state above to see its 2026 rates applied.`
          },
          {
            question: "What's the difference between weekly, bi-weekly, semi-monthly, and monthly pay?",
            answer: "Weekly pay = 52 paychecks per year. Bi-weekly = 26 paychecks per year (every 2 weeks). Semi-monthly = 24 paychecks per year (twice per month). Monthly = 12 paychecks per year. Annual take-home pay is the same either way; only the size of each paycheck changes."
          },
          {
            question: "How can I increase my take-home pay?",
            answer: "If you get a large refund every April, your withholding is higher than your tax; updating Form W-4 puts that money in your paychecks instead. Paying premiums or HSA contributions through a payroll Section 125 plan saves FICA as well as income tax. Lowering a 401(k) percentage raises take-home pay now but may cost you employer match."
          }
        ]}
      />
      )}

      {/* State pages */}
      {isMainPage && (
      <section className="mt-20 pt-16 border-t border-slate-200">
        <h3 className="text-2xl font-black text-slate-900 mb-6 text-center">State-Specific Paycheck Calculators</h3>
        <p className="text-slate-600 text-center mb-8 max-w-2xl mx-auto">
          Each state page has its own rates, a take-home table by salary and the sources used.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-5xl mx-auto">
          {[
            { name: 'Alabama', slug: 'alabama' },
            { name: 'Alaska', slug: 'alaska' },
            { name: 'Arizona', slug: 'arizona' },
            { name: 'Arkansas', slug: 'arkansas' },
            { name: 'California', slug: 'california' },
            { name: 'Colorado', slug: 'colorado' },
            { name: 'Connecticut', slug: 'connecticut' },
            { name: 'Delaware', slug: 'delaware' },
            { name: 'Florida', slug: 'florida' },
            { name: 'Georgia', slug: 'georgia' },
            { name: 'Hawaii', slug: 'hawaii' },
            { name: 'Idaho', slug: 'idaho' },
            { name: 'Illinois', slug: 'illinois' },
            { name: 'Indiana', slug: 'indiana' },
            { name: 'Iowa', slug: 'iowa' },
            { name: 'Kansas', slug: 'kansas' },
            { name: 'Kentucky', slug: 'kentucky' },
            { name: 'Louisiana', slug: 'louisiana' },
            { name: 'Maine', slug: 'maine' },
            { name: 'Maryland', slug: 'maryland' },
            { name: 'Massachusetts', slug: 'massachusetts' },
            { name: 'Michigan', slug: 'michigan' },
            { name: 'Minnesota', slug: 'minnesota' },
            { name: 'Mississippi', slug: 'mississippi' },
            { name: 'Missouri', slug: 'missouri' },
            { name: 'Montana', slug: 'montana' },
            { name: 'Nebraska', slug: 'nebraska' },
            { name: 'Nevada', slug: 'nevada' },
            { name: 'New Hampshire', slug: 'new-hampshire' },
            { name: 'New Jersey', slug: 'new-jersey' },
            { name: 'New Mexico', slug: 'new-mexico' },
            { name: 'New York', slug: 'new-york' },
            { name: 'North Carolina', slug: 'north-carolina' },
            { name: 'North Dakota', slug: 'north-dakota' },
            { name: 'Ohio', slug: 'ohio' },
            { name: 'Oklahoma', slug: 'oklahoma' },
            { name: 'Oregon', slug: 'oregon' },
            { name: 'Pennsylvania', slug: 'pennsylvania' },
            { name: 'Rhode Island', slug: 'rhode-island' },
            { name: 'South Carolina', slug: 'south-carolina' },
            { name: 'South Dakota', slug: 'south-dakota' },
            { name: 'Tennessee', slug: 'tennessee' },
            { name: 'Texas', slug: 'texas' },
            { name: 'Utah', slug: 'utah' },
            { name: 'Vermont', slug: 'vermont' },
            { name: 'Virginia', slug: 'virginia' },
            { name: 'Washington', slug: 'washington' },
            { name: 'West Virginia', slug: 'west-virginia' },
            { name: 'Wisconsin', slug: 'wisconsin' },
            { name: 'Wyoming', slug: 'wyoming' },
            { name: 'District of Columbia', slug: 'district-of-columbia' }
          ].map((state) => (
            <a
              key={state.slug}
              href={`/salary-tax-estimator/${state.slug}/`}
              className="text-slate-600 hover:text-indigo-600 hover:underline text-sm font-medium transition-colors text-center py-2 px-3 rounded-lg hover:bg-indigo-50"
            >
              {state.name} Calculator
            </a>
          ))}
        </div>
      </section>
      )}
    </article>
  );
};

export default SalaryCalculator;
