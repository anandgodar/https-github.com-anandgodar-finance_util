
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { toolPath } from '../lib/paths';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import CalculatorFAQ from './CalculatorFAQ';
import ToolSources from './ToolSources';
import { ToolType } from '../types';
import { clampNumber } from '../lib/clamp-number';

import ToolTitle from './ToolTitle';
type Mode = 'compare' | 'refinance' | 'prequal';

interface AmortizationRow {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

// #region calc
/** Fixed-rate loan, monthly payments. Blank or zero terms count as one month. */
const calculateFullSchedule = (rawPrincipal: number, annualRate: number, years: number) => {
  const principal = clampNumber(rawPrincipal, 0, 1e9);
  const r = clampNumber(annualRate, 0, 100) / 1200;
  const n = Math.max(1, Math.round(clampNumber(years, 0, 50) * 12));
  const emi = r > 0 ? (principal * r) / (1 - Math.pow(1 + r, -n)) : principal / n;

  let balance = principal;
  let totalInterest = 0;
  const schedule: AmortizationRow[] = [];
  for (let month = 1; month <= n && principal > 0; month++) {
    const interest = balance * r;
    const principalPaid = month === n ? balance : Math.min(balance, emi - interest);
    balance -= principalPaid;
    totalInterest += interest;
    schedule.push({ month, payment: principalPaid + interest, principal: principalPaid, interest, balance });
  }
  return { emi, schedule, totalInterest };
};

/** Months until lower payments repay the closing costs; null if the payment does not go down. */
const refinanceBreakEven = (oldPayment: number, newPayment: number, costs: number): number | null => {
  const saving = oldPayment - newPayment;
  return saving > 0.005 ? clampNumber(costs, 0, 1e9) / saving : null;
};

/** Largest loan whose principal and interest fit what the DTI limit leaves after debts and other housing costs. */
const maxLoanFromDti = (
  monthlyIncome: number,
  dtiPct: number,
  debts: number,
  otherHousing: number,
  annualRate: number,
  years: number
) => {
  const payment = Math.max(
    0,
    clampNumber(monthlyIncome, 0, 1e9) * (clampNumber(dtiPct, 0, 100) / 100) -
      clampNumber(debts, 0, 1e9) -
      clampNumber(otherHousing, 0, 1e9)
  );
  const r = clampNumber(annualRate, 0, 100) / 1200;
  const n = Math.max(1, Math.round(clampNumber(years, 0, 50) * 12));
  return { payment, loan: r > 0 ? (payment * (1 - Math.pow(1 + r, -n))) / r : payment * n };
};
// #endregion calc

interface LoanComparisonProps {
  onNavigate?: (tool: ToolType) => void;
}

const LoanComparison: React.FC<LoanComparisonProps> = ({ onNavigate }) => {
  const [mode, setMode] = useState<Mode>('compare');
  const [activeSchedule, setActiveSchedule] = useState<'none' | 'loan1' | 'loan2'>('none');
  
  // State for Compare & Refinance
  const [loan1, setLoan1] = useState({ amount: 350000, rate: 7.9, tenure: 30, name: 'Current / Option A', costs: 0 }); 
  const [loan2, setLoan2] = useState({ amount: 350000, rate: 7.2, tenure: 30, name: 'New / Option B', costs: 4500 });
  
  // State for Prequal
  const [monthlyIncome, setMonthlyIncome] = useState<number>(8500);
  const [existingDebt, setExistingDebt] = useState<number>(1200);
  const [targetDti, setTargetDti] = useState<number>(36);
  const [otherHousing, setOtherHousing] = useState<number>(600);
  const [prequalRate, setPrequalRate] = useState<number>(7.21);
  const [prequalTenure, setPrequalTenure] = useState<number>(30);

  const results = useMemo(() => {
    const a = calculateFullSchedule(loan1.amount, loan1.rate, loan1.tenure);
    const b = calculateFullSchedule(loan2.amount, loan2.rate, loan2.tenure);
    const prequal = maxLoanFromDti(monthlyIncome, targetDti, existingDebt, otherHousing, prequalRate, prequalTenure);

    return {
      emi1: a.emi,
      emi2: b.emi,
      interest1: a.totalInterest,
      interest2: b.totalInterest,
      paymentChange: a.emi - b.emi, // positive: option B is cheaper per month
      breakEvenMonths: refinanceBreakEven(a.emi, b.emi, loan2.costs),
      lifetimeSaving: a.totalInterest - b.totalInterest - clampNumber(loan2.costs, 0, 1e9),
      maxAllowedPayment: prequal.payment,
      estimatedMaxLoan: prequal.loan,
      schedule1: a.schedule,
      schedule2: b.schedule,
    };
  }, [loan1, loan2, monthlyIncome, existingDebt, otherHousing, targetDti, prequalRate, prequalTenure]);

  const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

  const activeAmortization = activeSchedule === 'loan1' ? results.schedule1 : results.schedule2;

  const comparisonChartData = [
    {
      metric: 'Monthly Payment ($)',
      LoanA: Math.round(results.emi1),
      LoanB: Math.round(results.emi2)
    },
    {
      metric: 'Total Interest ($1k)',
      LoanA: Math.round(results.interest1 / 1000),
      LoanB: Math.round(results.interest2 / 1000)
    },
    {
      metric: 'Loan Principal ($1k)',
      LoanA: Math.round(loan1.amount / 1000),
      LoanB: Math.round(loan2.amount / 1000)
    }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500 pb-24">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[80px] -mr-32 -mt-32"></div>
        <div className="relative z-10">
          <ToolTitle className="text-4xl md:text-5xl font-black text-slate-900 leading-tight tracking-tighter">Loan Comparison <span className="text-indigo-600">Calculator</span></ToolTitle>
          <p className="text-slate-500 mt-2 max-w-lg font-medium text-lg">Compare two loans, check whether a refinance pays for itself, or estimate how much you could borrow at a given debt-to-income limit.</p>
        </div>
        <div className="flex flex-wrap bg-slate-50 p-1.5 rounded-2xl border border-slate-200 shadow-inner relative z-10">
           {(['compare', 'refinance', 'prequal'] as Mode[]).map(m => (
             <button 
               key={m} 
               onClick={() => { setMode(m); setActiveSchedule('none'); }} 
               className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${mode === m ? 'bg-white text-indigo-600 shadow-sm scale-105' : 'text-slate-400 hover:text-slate-600'}`}
             >
               {m === 'prequal' ? 'Borrowing limit' : m}
             </button>
           ))}
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-6">
          {mode !== 'prequal' ? (
            <>
              <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b pb-4">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{mode === 'refinance' ? 'Current Mortgage' : 'Option A'}</h3>
                  <button onClick={() => setActiveSchedule(activeSchedule === 'loan1' ? 'none' : 'loan1')} className={`text-[9px] font-black px-3 py-1 rounded-full transition-all ${activeSchedule === 'loan1' ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-400'}`}>
                    {activeSchedule === 'loan1' ? 'HIDE TABLE' : 'VIEW SCHEDULE'}
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase ml-2 tracking-widest">{mode === 'refinance' ? 'Remaining Balance ($)' : 'Loan Amount ($)'}</label>
                    <input aria-label={mode === 'refinance' ? 'Remaining balance ($)' : 'First loan amount ($)'} type="number" inputMode="decimal" value={loan1.amount} onChange={e => setLoan1({...loan1, amount: Number(e.target.value)})} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-slate-400 uppercase ml-2 tracking-widest">Interest Rate (%)</label>
                      <input aria-label="Interest Rate (%)" type="number" inputMode="decimal" step="0.1" value={loan1.rate} onChange={e => setLoan1({...loan1, rate: Number(e.target.value)})} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-slate-400 uppercase ml-2 tracking-widest">{mode === 'refinance' ? 'Years Left' : 'Years'}</label>
                      <input aria-label={mode === 'refinance' ? 'Years left' : 'First loan years'} type="number" inputMode="decimal" value={loan1.tenure} onChange={e => setLoan1({...loan1, tenure: Number(e.target.value)})} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" />
                    </div>
                  </div>
                </div>
              </section>
              <section className="bg-white p-8 rounded-[2.5rem] border border-indigo-100 shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b pb-4">
                  <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{mode === 'refinance' ? 'New Offer' : 'Option B'}</h3>
                  <button onClick={() => setActiveSchedule(activeSchedule === 'loan2' ? 'none' : 'loan2')} className={`text-[9px] font-black px-3 py-1 rounded-full transition-all ${activeSchedule === 'loan2' ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-400'}`}>
                    {activeSchedule === 'loan2' ? 'HIDE TABLE' : 'VIEW SCHEDULE'}
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase ml-2 tracking-widest">Loan Amount ($)</label>
                    <input aria-label="Loan Amount ($)" type="number" inputMode="decimal" value={loan2.amount} onChange={e => setLoan2({...loan2, amount: Number(e.target.value)})} className="w-full p-4 bg-indigo-50/30 border-none rounded-2xl font-black text-indigo-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-slate-400 uppercase ml-2 tracking-widest">Interest Rate (%)</label>
                      <input aria-label="Interest Rate (%)" type="number" inputMode="decimal" step="0.1" value={loan2.rate} onChange={e => setLoan2({...loan2, rate: Number(e.target.value)})} className="w-full p-4 bg-indigo-50/30 border-none rounded-2xl font-black text-indigo-700" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-slate-400 uppercase ml-2 tracking-widest">Years</label>
                      <input aria-label="Years" type="number" inputMode="decimal" value={loan2.tenure} onChange={e => setLoan2({...loan2, tenure: Number(e.target.value)})} className="w-full p-4 bg-indigo-50/30 border-none rounded-2xl font-black text-indigo-700" />
                    </div>
                  </div>
                  {mode === 'refinance' && (
                    <div className="pt-2">
                       <label className="block text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">Refi Closing Costs ($)</label>
                       <input aria-label="Refi Closing Costs ($)" type="number" inputMode="decimal" value={loan2.costs} onChange={e => setLoan2({...loan2, costs: Number(e.target.value)})} className="w-full p-4 bg-slate-900 text-white border-none rounded-2xl font-black" />
                    </div>
                  )}
                </div>
              </section>
            </>
          ) : (
            <section className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b pb-4">Your Figures</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Gross Monthly Income ($)</label>
                  <input aria-label="Gross Monthly Income ($)" type="number" inputMode="decimal" value={monthlyIncome} onChange={e => setMonthlyIncome(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Monthly Debt Payments ($)</label>
                  <input aria-label="Monthly Debt Payments ($)" type="number" inputMode="decimal" value={existingDebt} onChange={e => setExistingDebt(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700" />
                  <p className="text-[8px] text-slate-400 mt-1 uppercase font-bold">Car, student loans, card minimums. Leave out rent you will stop paying</p>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Property Tax + Insurance + HOA ($/mo)</label>
                  <input aria-label="Property Tax + Insurance + HOA ($/mo)" type="number" inputMode="decimal" value={otherHousing} onChange={e => setOtherHousing(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Interest Rate (%)</label>
                    <input aria-label="Interest Rate (%)" type="number" inputMode="decimal" step="0.01" value={prequalRate} onChange={e => setPrequalRate(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Years</label>
                    <input aria-label="Years" type="number" inputMode="decimal" value={prequalTenure} onChange={e => setPrequalTenure(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700" />
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-50">
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Target DTI Limit (%)</label>
                  <input aria-label="Target DTI Limit (%)" type="range" min="20" max="50" value={targetDti} onChange={e => setTargetDti(Number(e.target.value))} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-900" />
                  <div className="flex justify-between mt-2 font-black text-[9px] text-slate-400">
                    <span>20%</span>
                    <span className="text-slate-900">{targetDti}%</span>
                    <span>50%</span>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>

        <div className="lg:col-span-8 space-y-8">
          {/* Main KPI Block */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className={`p-10 rounded-[3rem] text-white shadow-xl flex flex-col justify-center text-center relative overflow-hidden group ${mode === 'prequal' ? 'bg-emerald-600' : 'bg-indigo-600'}`}>
               <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-1">
                 {mode === 'prequal' ? 'Estimated Loan Limit' : mode === 'refinance' ? (results.paymentChange >= 0 ? 'Monthly Saving' : 'Monthly Increase') : 'Monthly Payment Difference'}
               </p>
               <h3 className="text-5xl font-black text-white tracking-tighter group-hover:scale-105 transition-transform">
                 {usd(mode === 'prequal' ? results.estimatedMaxLoan : Math.abs(results.paymentChange))}
               </h3>
               {mode === 'compare' && (
                 <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest mt-2">
                   A: {usd(results.emi1)} a month, B: {usd(results.emi2)} a month
                 </p>
               )}
               <div className="absolute -right-10 -bottom-10 text-[140px] font-black text-white/5 pointer-events-none select-none tracking-tighter">
                 {mode === 'prequal' ? 'BUY' : '$$'}
               </div>
            </div>
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-center text-center relative overflow-hidden group">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                 {mode === 'prequal' ? 'Room for Principal + Interest' : mode === 'refinance' ? 'Break-Even on Closing Costs' : 'Difference in Total Interest'}
               </p>
               <h4 className="text-4xl font-black group-hover:scale-105 transition-transform text-slate-900">
                 {mode === 'prequal' ? usd(results.maxAllowedPayment) :
                  mode === 'refinance' ? (results.breakEvenMonths === null ? 'Never' : `${Math.ceil(results.breakEvenMonths)} Mo.`) :
                  usd(Math.abs(results.interest1 - results.interest2))}
               </h4>
               <p className="text-[9px] font-bold text-slate-400 uppercase mt-2 tracking-widest">
                 {mode === 'prequal' ? `At ${prequalRate}% for ${prequalTenure} years` :
                  mode === 'refinance' ? `Over the full terms, interest plus costs ${results.lifetimeSaving >= 0 ? 'fall' : 'rise'} by ${usd(Math.abs(results.lifetimeSaving))}` :
                  `${results.interest1 >= results.interest2 ? 'Option B' : 'Option A'} costs less interest over its full term`}
               </p>
               <div className="absolute -right-10 -bottom-10 text-[120px] font-black text-slate-50 pointer-events-none select-none tracking-tighter">ROI</div>
            </div>
          </div>

          {/* Visualization Section */}
          {mode !== 'prequal' ? (
            <section className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm space-y-12">
               <header className="flex justify-between items-end border-b border-slate-50 pb-6">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Comparison Matrix</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Option A and Option B</p>
                  </div>
                  <div className="flex gap-4">
                     <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div><span className="text-[9px] font-black text-slate-400 uppercase">A</span></div>
                     <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-indigo-600"></div><span className="text-[9px] font-black text-indigo-600 uppercase">B</span></div>
                  </div>
               </header>

               <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={comparisonChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="metric" stroke="#94a3b8" fontSize={11} fontWeight={900} axisLine={false} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)'}} labelStyle={{fontWeight: 900, textTransform: 'uppercase', marginBottom: '8px', fontSize: '10px'}} itemStyle={{fontWeight: 700, fontSize: '12px'}} />
                      <Bar dataKey="LoanA" name="Option A" fill="#e2e8f0" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="LoanB" name="Option B" fill="#4f46e5" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
               </div>
            </section>
          ) : (
            <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-6">
               <h3 className="text-2xl font-black text-slate-900 tracking-tighter">How this limit is worked out</h3>
               <ul className="space-y-2 text-slate-600 font-medium">
                 <li>{targetDti}% of {usd(monthlyIncome)} gross monthly income = {usd(monthlyIncome * targetDti / 100)} for all debt</li>
                 <li>Minus {usd(existingDebt)} of existing debt payments and {usd(otherHousing)} of property tax, insurance and HOA</li>
                 <li>Leaves {usd(results.maxAllowedPayment)} a month for principal and interest</li>
                 <li>At {prequalRate}% over {prequalTenure} years, that payment supports a loan of {usd(results.estimatedMaxLoan)}</li>
               </ul>
               <p className="text-sm text-slate-500">This is arithmetic, not a prequalification. A lender also looks at your credit, savings, job history and the property.</p>
            </div>
          )}

          {activeSchedule !== 'none' && (
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="bg-slate-900 p-6 flex justify-between items-center text-white">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest">{activeSchedule === 'loan1' ? loan1.name : loan2.name}</h4>
                </div>
                <button onClick={() => setActiveSchedule('none')} className="text-[10px] font-black opacity-60 hover:opacity-100 transition-opacity">CLOSE ×</button>
              </div>
              <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                <div className="overflow-x-auto"><table className="w-full text-left text-[11px] font-mono border-collapse">
                  <thead className="bg-slate-50 sticky top-0 border-b border-slate-200 z-10">
                    <tr>
                      <th className="p-4 font-black text-slate-400 uppercase tracking-tighter">Mo.</th>
                      <th className="p-4 font-black text-slate-400 uppercase tracking-tighter">Payment</th>
                      <th className="p-4 font-black text-emerald-600 uppercase tracking-tighter">Principal</th>
                      <th className="p-4 font-black text-indigo-600 uppercase tracking-tighter">Interest</th>
                      <th className="p-4 font-black text-slate-900 uppercase tracking-tighter">Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {activeAmortization.map(row => (
                      <tr key={row.month} className="hover:bg-indigo-50/30 transition-colors group">
                        <td className="p-4 font-bold text-slate-300 group-hover:text-slate-900">{row.month}</td>
                        <td className="p-4 font-black text-slate-900">${row.payment.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                        <td className="p-4 font-black text-emerald-600">${row.principal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                        <td className="p-4 font-black text-indigo-600">${row.interest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                        <td className="p-4 font-bold text-slate-400 group-hover:text-slate-900">${row.balance.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                      </tr>
                    ))}
                  </tbody>
                </table></div>
              </div>
            </div>
          )}

        </div>
      </div>

      <section className="mt-20 pt-16 border-t border-slate-200 space-y-8">
        <h2 className="text-3xl font-black text-slate-900 leading-tight tracking-tight">Reading the results</h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900">Compare</h3>
            <p className="text-slate-600 leading-relaxed font-medium">
              Payment and total interest for two fixed-rate loans from amount, rate and years. Fees are not included here, so if the
              two offers have different fees, compare their APRs as well.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900">Refinance</h3>
            <p className="text-slate-600 leading-relaxed font-medium">
              Break-even = closing costs / monthly saving. Going from 25 years left back to a new 30-year loan can lower the payment
              and still cost more in total, which is why the tool also shows interest plus costs over both full terms.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900">Borrowing limit</h3>
            <p className="text-slate-600 leading-relaxed font-medium">
              Works backwards from a debt-to-income limit you choose to a loan amount. The rate starts at Freddie Mac&apos;s 30-year
              average for the week of December 24, 2026 (7.21%); change it to a rate you have been quoted.
            </p>
          </div>
        </div>
      </section>

      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href={toolPath(ToolType.MORTGAGE_CALC)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">🏠 Mortgage Calculator</h3>
            <p className="text-sm text-slate-600">Monthly payment with property tax, insurance, HOA and PMI.</p>
          </Link>
          <Link href={toolPath(ToolType.EMI_CALC)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💳 Loan EMI Calculator</h3>
            <p className="text-sm text-slate-600">Calculate loan payments and see how extra payments save interest and reduce loan term.</p>
          </Link>
          <Link href={toolPath(ToolType.CREDIT_CARD_PAYOFF)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💳 Credit Card Payoff Calculator</h3>
            <p className="text-sm text-slate-600">Compare Avalanche vs Snowball methods to pay off credit card debt faster.</p>
          </Link>
          <Link href={toolPath(ToolType.BLOG_HOW_MUCH_HOUSE)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 How Much House Can I Afford?</h3>
            <p className="text-sm text-slate-600">Learn about the 28/36 rule, debt-to-income ratios, and how to determine housing affordability.</p>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="Loan Comparison Tool"
        calculatorUrl="https://quantcurb.com/loan-comparison-tool/"
        faqs={[
          {
            question: "How do I compare two loan offers?",
            answer: "Enter each loan's amount, interest rate and years in Compare mode and look at both the monthly payment and the total interest. A lower payment can cost more overall if it comes from a longer term. Compare mode does not take fees, so check the APR on each Loan Estimate too, or use Refinance mode to weigh closing costs against a lower payment."
          },
          {
            question: "Should I refinance my loan?",
            answer: "Start with the break-even: closing costs divided by the monthly saving. If you expect to keep the loan longer than that, the lower payment has paid for the costs. Then check the total: restarting a 30-year clock can raise lifetime interest even at a lower rate. Refinance mode shows both numbers from your remaining balance, years left, new rate and closing costs."
          },
          {
            question: "What is a loan break-even point?",
            answer: "It is the month when the money saved on payments equals what the refinance cost. For example, $4,500 of closing costs and a $150 lower payment gives $4,500 / $150 = 30 months. Sell or refinance again before then and you are out of pocket. The formula ignores the slower principal paydown if the new loan has a longer term."
          },
          {
            question: "How much can I borrow?",
            answer: "Borrowing limit mode takes your gross monthly income, applies the debt-to-income limit you choose, subtracts existing debts and your property tax, insurance and HOA, and turns what is left into a loan amount at your rate and term. As a guide to limits, Fannie Mae allows a total DTI of 36% on manually underwritten loans (45% with stronger credit and reserves) and up to 50% through its automated system."
          },
          {
            question: "What is debt-to-income (DTI) ratio?",
            answer: "DTI is your monthly debt payments divided by gross monthly income. With $8,000 of income and $2,000 of debt payments it is 25%. For a mortgage application the lender counts the new housing payment (principal, interest, tax, insurance and HOA) plus your other debts. Our debt-to-income calculator covers this in detail."
          },
          {
            question: "How does credit score affect loan rates?",
            answer: "Lenders generally offer lower rates to borrowers with higher scores, but the size of the gap changes by lender, loan type and week, so this tool does not guess a rate from a score. Get quotes from several lenders, then enter the rates here to see what the difference costs. On $350,000 over 30 years, 7.2% instead of 7.7% saves about $120 a month."
          },
          {
            question: "What's the difference between interest rate and APR?",
            answer: "The interest rate sets your monthly payment. The APR adds certain lender fees and points and spreads them over the loan, so it is higher than the rate when there are fees. Enter the interest rate, not the APR, in this calculator to get the right payment, and use APR to compare offers with different fees."
          },
          {
            question: "Should I choose a 15-year or 30-year loan?",
            answer: "Put the same amount in both options with 15 and 30 years. At 7.2% on $350,000, 30 years costs $2,376 a month and $505,273 of interest; 15 years costs $3,185 a month and $223,329. A 30-year loan that you prepay keeps the lower required payment, but only saves interest if you actually send the extra."
          }
        ]}
      />

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'Fannie Mae Selling Guide B3-6-02: Debt-to-Income Ratios', url: 'https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios' },
          { label: 'Freddie Mac mortgage rate survey, December 24, 2026', url: 'https://www.globenewswire.com/news-release/2026/12/24/3427322/0/en/mortgage-rates-average-7-21.html' },
        ]}
      />
    </div>
  );
};

export default LoanComparison;
