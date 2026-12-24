
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { toolPath } from '../lib/paths';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import CalculatorFAQ from './CalculatorFAQ';
import ToolSources from './ToolSources';
import { ToolType } from '../types';
import { clampNumber } from '../lib/clamp-number';

// #region calc
// Everything here is in today's dollars: the return input is after inflation.
const COAST_AGE = 65;
const LAST_AGE = 85;
const RETIREMENT_YEARS = 30;

interface FireInputs {
  currentAge: number;
  currentSavings: number;
  monthlyContribution: number;
  realReturn: number;
  annualExpenses: number;
  withdrawalRate: number;
  currentCOL: number;
  targetCOL: number;
  partTimeIncome: number;
}

const computeFire = (raw: FireInputs) => {
  const age0 = Math.floor(clampNumber(raw.currentAge, 0, LAST_AGE));
  const savings = clampNumber(raw.currentSavings, 0, 1e12);
  const contribution = clampNumber(raw.monthlyContribution, 0, 1e9);
  const expenses = clampNumber(raw.annualExpenses, 0, 1e9);
  const swr = clampNumber(raw.withdrawalRate, 0.5, 20) / 100;
  const yearly = 1 + clampNumber(raw.realReturn, -20, 30) / 100;
  const growth = Math.pow(yearly, 1 / 12);

  const fireNumber = expenses / swr;
  const leanFireNumber = fireNumber * 0.7;
  const fatFireNumber = fireNumber * 1.5;
  const baristaFireNumber = Math.max(0, expenses - clampNumber(raw.partTimeIncome, 0, 1e9)) / swr;
  const coastFireNumber = fireNumber / Math.pow(yearly, Math.max(0, COAST_AGE - age0));
  const adjustedExpenses = (expenses * clampNumber(raw.targetCOL, 0, 1000)) / clampNumber(raw.currentCOL, 1, 1000);

  const data: Array<{ age: number; balance: number; target: number }> = [];
  let balance = savings;
  let fireAge: number | null = null;
  let yearsToFire: number | null = null; // rounded up to a whole year
  let leanFireAge: number | null = null;
  let baristaFireAge: number | null = null;
  for (let m = 0; m <= (LAST_AGE - age0) * 12; m++) {
    const age = age0 + Math.floor(m / 12);
    if (m % 12 === 0) data.push({ age, balance: Math.round(balance), target: Math.round(fireNumber) });
    if (leanFireAge === null && balance >= leanFireNumber) leanFireAge = age;
    if (baristaFireAge === null && balance >= baristaFireNumber) baristaFireAge = age;
    if (fireAge === null && balance >= fireNumber) {
      fireAge = age;
      yearsToFire = Math.ceil(m / 12);
    }
    balance = balance * growth + contribution;
  }

  return {
    fireNumber,
    leanFireNumber,
    fatFireNumber,
    baristaFireNumber,
    coastFireNumber,
    isCoastFire: savings >= coastFireNumber,
    fireAge,
    yearsToFire,
    leanFireAge,
    baristaFireAge,
    data,
    monthlySpending: expenses / 12,
    colSavings: expenses - adjustedExpenses,
    fireNumberAfterMove: adjustedExpenses / swr,
  };
};

/** Small seeded generator, so the same inputs always give the same result. */
const seededRandom = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/**
 * Random yearly returns (lognormal, median equal to the return entered). You save
 * until the planned retirement age, then withdraw your expenses for 30 years.
 */
const simulateRetirement = (raw: FireInputs, retireAge: number, volatility: number, runs = 1000) => {
  const age0 = Math.floor(clampNumber(raw.currentAge, 0, LAST_AGE));
  const workYears = Math.round(clampNumber(retireAge - age0, 0, 100));
  const years = workYears + RETIREMENT_YEARS;
  const monthlySpend = clampNumber(raw.annualExpenses, 0, 1e9) / 12;
  const contribution = clampNumber(raw.monthlyContribution, 0, 1e9);
  const yearly = 1 + clampNumber(raw.realReturn, -20, 30) / 100;
  const mu = Math.log(yearly);
  const sigma = Math.sqrt(Math.log(1 + Math.pow(clampNumber(volatility, 0, 60) / 100 / yearly, 2)));
  const random = seededRandom(20261224);
  const byYear: number[][] = Array.from({ length: years + 1 }, () => []);
  let survived = 0;

  for (let i = 0; i < runs; i++) {
    let balance = clampNumber(raw.currentSavings, 0, 1e12);
    let failed = false;
    byYear[0].push(balance);
    for (let y = 1; y <= years; y++) {
      const z = Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
      const growth = Math.exp((mu + sigma * z) / 12);
      const retired = y > workYears;
      for (let m = 0; m < 12 && !failed; m++) {
        if (retired) {
          balance -= monthlySpend;
          if (balance < 0) {
            balance = 0;
            failed = true;
          }
          balance *= growth;
        } else {
          balance = balance * growth + contribution;
        }
      }
      byYear[y].push(balance);
    }
    if (!failed) survived++;
  }

  const chart = byYear.map((values, y) => {
    const sorted = values.sort((a, b) => a - b);
    const p = (q: number) => Math.round(sorted[Math.floor(runs * q)]);
    return { age: age0 + y, p10: p(0.1), p25: p(0.25), p50: p(0.5), p75: p(0.75), p90: p(0.9) };
  });
  return { successRate: (survived / runs) * 100, chart, retireAge: age0 + workYears };
};
// #endregion calc

import ToolTitle from './ToolTitle';
interface FIREPlannerProps {
  onNavigate?: (tool: ToolType) => void;
}

const FIREPlanner: React.FC<FIREPlannerProps> = ({ onNavigate }) => {
  const [currentAge, setCurrentAge] = useState<number>(30);
  const [currentSavings, setCurrentSavings] = useState<number>(50000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(2500);
  const [expectedReturn, setExpectedReturn] = useState<number>(5);
  const [annualExpenses, setAnnualExpenses] = useState<number>(60000);
  const [safeWithdrawalRate, setSafeWithdrawalRate] = useState<number>(4);
  const [currentCOL, setCurrentCOL] = useState<number>(100); // Cost of living index (100 = average US)
  const [targetCOL, setTargetCOL] = useState<number>(80); // Target COL for geographic arbitrage
  const [partTimeIncome, setPartTimeIncome] = useState<number>(20000); // For Barista FIRE
  const [volatility, setVolatility] = useState<number>(15); // Market volatility (std dev)
  const [showMonteCarlo, setShowMonteCarlo] = useState<boolean>(false);

  const inputs: FireInputs = {
    currentAge,
    currentSavings,
    monthlyContribution,
    realReturn: expectedReturn,
    annualExpenses,
    withdrawalRate: safeWithdrawalRate,
    currentCOL,
    targetCOL,
    partTimeIncome,
  };
  const deps = [currentAge, currentSavings, monthlyContribution, expectedReturn, annualExpenses, safeWithdrawalRate, currentCOL, targetCOL, partTimeIncome];

  const stats = useMemo(() => computeFire(inputs), deps);
  const simulation = useMemo(
    () => (showMonteCarlo ? simulateRetirement(inputs, stats.yearsToFire === null ? COAST_AGE : Math.floor(clampNumber(currentAge, 0, LAST_AGE)) + stats.yearsToFire, volatility) : null),
    [...deps, volatility, showMonteCarlo, stats.yearsToFire]
  );
  const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500 pb-24">
      {/* Featured Snippet Optimization - Definition Box */}
      <section className="bg-orange-50 rounded-3xl p-8 border border-orange-200 mb-8">
        <h2 className="text-2xl font-black text-slate-900 mb-4">What is the 4% Rule for FIRE?</h2>
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-700 leading-relaxed font-medium mb-4">
            The <strong>4% rule</strong> says that if you withdraw 4% of your portfolio in the first year of retirement and raise that
            dollar amount with inflation each year, the money has historically lasted 30 years in most cases. In the 1998 study by
            Cooley, Hubbard and Walz (the &ldquo;Trinity study&rdquo;), a half-stock, half-bond portfolio lasted in 95% of the 30-year periods from 1926 to 1995.
          </p>
          <p className="text-slate-700 leading-relaxed font-medium mb-4">
            <strong>To calculate your FIRE number:</strong> Multiply your annual expenses by 25 (or divide by 0.04).
          </p>
          <div className="bg-white p-6 rounded-2xl border border-orange-100 mt-4">
            <p className="text-slate-600 text-sm mb-2"><strong>Example:</strong></p>
            <p className="text-slate-700 font-medium">
              If you need $60,000/year to live: $60,000 × 25 = <strong>$1,500,000 FIRE number</strong>
            </p>
            <p className="text-slate-600 text-sm mt-2">
              This means you need $1.5 million invested to withdraw $60,000 in the first year (4%) and raise it with inflation after that.
            </p>
          </div>
          <p className="text-slate-600 text-sm mt-6">
            The calculator works out this number, plus Lean FIRE (70% of it), Fat FIRE (150%), Coast FIRE and Barista FIRE. The 70% and
            150% are our own simple cut-offs; there is no official definition.
          </p>
        </div>
      </section>

      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <ToolTitle className="text-3xl font-black text-slate-900 leading-tight">FIRE <span className="text-orange-500">Calculator</span></ToolTitle>
          <p className="text-slate-500 mt-2 max-w-lg font-medium">Your FIRE number, the age you would reach it, and how it holds up when returns vary. All amounts are in today's dollars.</p>
        </div>
        <div className="bg-orange-600 px-10 py-6 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden">
           <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">FIRE Number</p>
           <p className="text-4xl font-black tracking-tighter">{usd(stats.fireNumber)}</p>
           <p className="mt-2 text-xs font-bold opacity-80">Lean {usd(stats.leanFireNumber)} · Fat {usd(stats.fatFireNumber)}</p>
           <div className="absolute -right-4 -top-4 w-12 h-12 bg-white/10 rounded-full blur-xl"></div>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Left: Planning Controls */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b pb-4">Where You Are Now</h3>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Age</label>
                  <input aria-label="Age" type="number" inputMode="decimal" value={currentAge} onChange={e => setCurrentAge(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Savings ($)</label>
                  <input aria-label="Savings ($)" type="number" inputMode="decimal" value={currentSavings} onChange={e => setCurrentSavings(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-orange-500 uppercase mb-2">Monthly Contribution ($)</label>
                <input aria-label="Monthly Contribution ($)" type="number" inputMode="decimal" value={monthlyContribution} onChange={e => setMonthlyContribution(Number(e.target.value))} className="w-full p-4 bg-orange-50 border-none rounded-2xl font-black text-orange-600 text-xl" />
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b pb-4">Assumptions</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Yearly Spending in Retirement ($)</label>
                <input aria-label="Yearly Spending in Retirement ($)" type="number" inputMode="decimal" value={annualExpenses} onChange={e => setAnnualExpenses(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700 text-xl" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Return After Inflation (%)</label>
                  <input aria-label="Return After Inflation (%)" type="number" inputMode="decimal" value={expectedReturn} onChange={e => setExpectedReturn(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Withdrawal Rate (%)</label>
                  <input aria-label="Withdrawal Rate (%)" type="number" inputMode="decimal" step="0.5" value={safeWithdrawalRate} onChange={e => setSafeWithdrawalRate(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" />
                </div>
              </div>

              <p className="text-xs text-slate-500">
                Enter the return minus inflation, because the target is in today&apos;s dollars. For example, 8% growth with 3% inflation is about 5%.
              </p>

              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-[10px] font-black text-purple-600 uppercase tracking-wider">Monte Carlo Simulation</h4>
                    <p className="text-[9px] text-slate-500 mt-1">1,000 random return paths</p>
                  </div>
                  <button
                    onClick={() => setShowMonteCarlo(!showMonteCarlo)}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                      showMonteCarlo
                        ? 'bg-purple-600 text-white shadow-lg'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {showMonteCarlo ? 'ON' : 'OFF'}
                  </button>
                </div>

                {showMonteCarlo && (
                  <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200">
                    <label className="block text-[10px] font-black text-purple-700 uppercase mb-2">Yearly Volatility</label>
                    <input aria-label="Yearly Volatility"
                      type="range"
                      min="5"
                      max="30"
                      step="1"
                      value={volatility}
                      onChange={e => setVolatility(Number(e.target.value))}
                      className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                    />
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-purple-700 font-bold">{volatility}% std dev</span>
                      <span className="text-[9px] text-purple-600">US stocks 1928-2024: 19.5%</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Geographic Arbitrage Section */}
          <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b pb-4">Moving Somewhere Cheaper</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Current COL Index</label>
                <input aria-label="Current COL Index" 
                  type="number" inputMode="decimal" 
                  value={currentCOL} 
                  onChange={e => setCurrentCOL(Number(e.target.value))} 
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" 
                  placeholder="100"
                />
                <p className="text-xs text-slate-500 mt-1">Cost-of-living index, 100 = US average</p>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Target COL Index</label>
                <input aria-label="Target COL Index" 
                  type="number" inputMode="decimal" 
                  value={targetCOL} 
                  onChange={e => setTargetCOL(Number(e.target.value))} 
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" 
                  placeholder="80"
                />
                <p className="text-xs text-slate-500 mt-1">Lower COL = lower FIRE number needed</p>
              </div>
              {stats.colSavings > 0 && (
                <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200">
                  <p className="text-emerald-800 font-bold text-sm">
                    Yearly spending falls by {usd(stats.colSavings)}
                  </p>
                  <p className="text-emerald-700 text-xs mt-1">
                    That cuts the FIRE number by {usd(stats.fireNumber - stats.fireNumberAfterMove)}, to {usd(stats.fireNumberAfterMove)}. The ages on this page do not include the move.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Barista FIRE Section */}
          <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b pb-4">Barista FIRE</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Part-Time Income ($/yr)</label>
                <input aria-label="Part-Time Income ($/yr)" 
                  type="number" inputMode="decimal" 
                  value={partTimeIncome} 
                  onChange={e => setPartTimeIncome(Number(e.target.value))} 
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" 
                  placeholder="20000"
                />
                <p className="text-xs text-slate-500 mt-1">Work income you would keep earning. It must cover any gap for as long as you rely on it</p>
              </div>
              {stats.baristaFireAge !== null && (
                <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-200">
                  <p className="text-indigo-800 font-bold text-sm">
                    ☕ Barista FIRE Age: {stats.baristaFireAge}
                  </p>
                  <p className="text-indigo-700 text-xs mt-1">
                    Part-time income covers part of your spending; savings of {usd(stats.baristaFireNumber)} cover the rest
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right: Results & Trajectory */}
        <div className="lg:col-span-8 space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-xl flex flex-col justify-center text-center">
               <p className="text-orange-400 text-[10px] font-black uppercase tracking-widest mb-1">FIRE Age</p>
               <h3 className="text-4xl font-black text-white tracking-tighter">{stats.fireAge ?? 'After 85'}</h3>
            </div>
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-center text-center">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Lean FIRE Age</p>
               <h4 className="text-3xl font-black text-slate-900">{stats.leanFireAge ?? 'After 85'}</h4>
            </div>
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-center text-center">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Barista FIRE Age</p>
               <h4 className="text-3xl font-black text-slate-900">{stats.baristaFireAge ?? 'After 85'}</h4>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-center text-center">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Coast FIRE Status</p>
               <h4 className="text-3xl font-black text-slate-900">{stats.isCoastFire ? 'Reached' : 'Not yet'}</h4>
               <p className="text-xs text-slate-500 mt-2">
                 {usd(stats.coastFireNumber)} today would grow to your FIRE number by {COAST_AGE} with no more saving
               </p>
            </div>
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-center text-center">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Monthly Spending Covered</p>
               <h4 className="text-3xl font-black text-emerald-600">{usd(stats.monthlySpending)}</h4>
            </div>
          </div>

          {/* Monte Carlo Success Rate (when enabled) */}
          {simulation && (
            <div className="bg-gradient-to-br from-purple-900 to-indigo-900 p-8 rounded-[3rem] shadow-2xl border border-purple-800">
              <h4 className="text-lg font-black text-white uppercase tracking-wider">Monte Carlo Simulation</h4>
              <p className="text-xs text-purple-200 mt-1 mb-6">
                1,000 random paths with {volatility}% yearly volatility: you save until age {simulation.retireAge}, stop working then whatever the market has done, and spend {usd(annualExpenses)} a year (in today&apos;s dollars) for {RETIREMENT_YEARS} years.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/20">
                  <p className="text-xs font-black text-purple-300 uppercase tracking-widest mb-2">Money Lasted</p>
                  <p className={`text-4xl font-black ${simulation.successRate >= 90 ? 'text-green-400' : simulation.successRate >= 75 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {simulation.successRate.toFixed(0)}%
                  </p>
                  <p className="text-[10px] text-purple-200 mt-2">of paths, for all {RETIREMENT_YEARS} years</p>
                </div>

                <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/20">
                  <p className="text-xs font-black text-purple-300 uppercase tracking-widest mb-2">Weak Case at Retirement</p>
                  <p className="text-4xl font-black text-white">{usd((simulation.chart.find((c) => c.age === simulation.retireAge) ?? simulation.chart[0]).p10)}</p>
                  <p className="text-[10px] text-purple-200 mt-2">1 path in 10 has less than this at age {simulation.retireAge}</p>
                </div>
              </div>

              <p className="mt-4 text-xs text-purple-200">
                Real returns are not random draws from a neat curve, so read this as a stress test, not a probability you can rely on. Working a little
                longer after a bad stretch, or spending less in it, improves the result.
              </p>
            </div>
          )}

          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
             <div className="flex justify-between items-center mb-8">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  {showMonteCarlo ? 'Range of Outcomes (1,000 Paths)' : 'Savings vs FIRE Number'}
                </h4>
                {!showMonteCarlo && (
                  <div className="flex gap-4">
                     <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500"></div><span className="text-[9px] font-bold uppercase text-slate-400">Balance</span></div>
                     <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-slate-200"></div><span className="text-[9px] font-bold uppercase text-slate-400">Target</span></div>
                  </div>
                )}
             </div>
             <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  {simulation ? (
                    <AreaChart data={simulation.chart}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="age" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip formatter={(value: any) => usd(Number(value))} contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                      <Area type="monotone" dataKey="p90" name="90th percentile" stroke="#c084fc" strokeWidth={1} fill="#c084fc" fillOpacity={0.1} />
                      <Area type="monotone" dataKey="p75" name="75th percentile" stroke="#a855f7" strokeWidth={1} fill="#a855f7" fillOpacity={0.1} />
                      <Area type="monotone" dataKey="p50" name="Median" stroke="#9333ea" strokeWidth={3} fill="#9333ea" fillOpacity={0.15} />
                      <Area type="monotone" dataKey="p25" name="25th percentile" stroke="#7c3aed" strokeWidth={1} fill="#7c3aed" fillOpacity={0.1} />
                      <Area type="monotone" dataKey="p10" name="10th percentile" stroke="#6b21a8" strokeWidth={2} fill="#6b21a8" fillOpacity={0.05} />
                      <ReferenceLine y={stats.fireNumber} stroke="#f97316" strokeDasharray="5 5" label={{ value: 'FIRE Target', position: 'right', fontSize: 10, fontWeight: 900, fill: '#f97316' }} />
                    </AreaChart>
                  ) : (
                    <AreaChart data={stats.data}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="age" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip formatter={(value: any) => usd(Number(value))} contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                      <Area type="monotone" dataKey="balance" name="Savings" stroke="#f97316" strokeWidth={4} fill="#f97316" fillOpacity={0.05} />
                      <Area type="monotone" dataKey="target" name="FIRE number" stroke="#e2e8f0" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
                      {stats.fireAge !== null && <ReferenceLine x={stats.fireAge} stroke="#f97316" label={{ value: 'FIRE', position: 'top', fontSize: 10, fontWeight: 900, fill: '#f97316' }} />}
                    </AreaChart>
                  )}
                </ResponsiveContainer>
             </div>
             {showMonteCarlo && (
               <div className="mt-6 flex justify-center gap-4 text-xs">
                 <div className="flex items-center gap-2"><div className="w-3 h-3 bg-purple-900"></div><span className="font-bold text-slate-600">10th percentile</span></div>
                 <div className="flex items-center gap-2"><div className="w-3 h-3 bg-purple-600"></div><span className="font-bold text-slate-600">25th</span></div>
                 <div className="flex items-center gap-2"><div className="w-3 h-3 bg-purple-500"></div><span className="font-bold text-slate-600">Median</span></div>
                 <div className="flex items-center gap-2"><div className="w-3 h-3 bg-purple-400"></div><span className="font-bold text-slate-600">75th</span></div>
                 <div className="flex items-center gap-2"><div className="w-3 h-3 bg-purple-300"></div><span className="font-bold text-slate-600">90th percentile</span></div>
               </div>
             )}
          </div>

        </div>
      </div>

      <section className="mt-20 pt-16 border-t border-slate-200 space-y-10">
        <h2 className="text-3xl font-black text-slate-900 leading-tight">How the numbers are worked out</h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900 border-l-4 border-orange-600 pl-6">FIRE number</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Yearly spending divided by the withdrawal rate. At 4% that is 25 times spending; at 3% it is about 33 times. Include health
              insurance, taxes and irregular costs such as a new roof or car, not only monthly bills.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900 border-l-4 border-slate-900 pl-6">FIRE age</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Savings grow every month at the after-inflation return, then your contribution is added, until the balance reaches the
              target. Contributions are assumed to rise with inflation. The search stops at age 85.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900 border-l-4 border-emerald-600 pl-6">What it leaves out</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Social Security, pensions, taxes on withdrawals, fund fees and early-withdrawal rules. The main result assumes a steady
              return; a crash in the first years of retirement does the most damage, which is what the Monte Carlo switch lets you test.
            </p>
          </div>
        </div>
      </section>

      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href={toolPath(ToolType.BLOG_FIRE_GUIDE)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 FIRE Calculator Guide</h3>
            <p className="text-sm text-slate-600">Complete guide to FIRE, the 4% rule, Lean FIRE vs Fat FIRE, and early retirement strategies.</p>
          </Link>
          <Link href={toolPath(ToolType.RETIREMENT_OPTIMIZER)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">🎯 Retirement Account Optimizer</h3>
            <p className="text-sm text-slate-600">Maximize your 401(k) and IRA contributions to reach FIRE faster.</p>
          </Link>
          <Link href={toolPath(ToolType.INVESTMENT_CALC)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📈 Investment Calculator</h3>
            <p className="text-sm text-slate-600">Project your investment growth with compound interest to reach your FIRE number.</p>
          </Link>
          <Link href={toolPath(ToolType.SALARY_CALC)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💰 Salary Calculator</h3>
            <p className="text-sm text-slate-600">Calculate your take-home pay to optimize your savings rate for FIRE.</p>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="FIRE Planner"
        calculatorUrl="https://quantcurb.com/early-retirement-fire-planner/"
        faqs={[
          {
            question: "What is FIRE and how do I calculate my FIRE number?",
            answer: "FIRE stands for financial independence, retire early: having enough invested that withdrawals cover your spending. The FIRE number is yearly spending divided by your withdrawal rate. At 4%, $60,000 a year needs $60,000 / 0.04 = $1,500,000; at 3.5% it needs about $1,714,000."
          },
          {
            question: "What's the difference between Lean FIRE, Regular FIRE, and Fat FIRE?",
            answer: "The names describe spending levels, and there is no official line between them. This calculator treats Lean FIRE as 70% of your FIRE number and Fat FIRE as 150%. With a $1,500,000 number that is $1,050,000 (about $42,000 a year at 4%) and $2,250,000 (about $90,000 a year). It shows the age you reach the lean and regular targets."
          },
          {
            question: "What is Coast FIRE?",
            answer: "Coast FIRE means your savings, left alone, would grow to your full FIRE number by a later retirement age, so you only need to earn enough for today's bills. The calculator uses age 65: Coast number = FIRE number / (1 + return)^(65 - age). At 30, with a $1,500,000 number and a 5% return after inflation, it is about $271,900."
          },
          {
            question: "What is Barista FIRE?",
            answer: "Barista FIRE means part-time income covers part of your spending and savings cover the rest. If you spend $60,000 a year and earn $20,000, savings must cover $40,000, which at a 4% withdrawal rate is $1,000,000. When the part-time income stops, the remaining savings have to cover everything."
          },
          {
            question: "Is the 4% rule safe for early retirement?",
            answer: "It was tested on 30-year retirements. In the Trinity study a 50/50 stock and bond portfolio lasted in 95% of the 30-year periods from 1926 to 1995, so even then it was not certain, and someone retiring at 40 may need 50 years. A lower rate such as 3% to 3.5%, or a plan to spend less after bad years, leaves more margin. Change the withdrawal rate above to see the cost: going from 4% to 3.5% raises the target by about 14%."
          },
          {
            question: "How much does moving to a cheaper area change my FIRE number?",
            answer: "In proportion to your spending. If the cost-of-living index falls from 150 to 100 and all your spending follows it, both yearly spending and the FIRE number fall by a third. In practice travel, health care and online shopping cost much the same everywhere, so the real drop is usually smaller. Check state taxes too."
          },
          {
            question: "What savings rate do I need to reach FIRE?",
            answer: "Starting from zero with a 5% return after inflation and a 4% withdrawal rate, saving 50% of take-home pay takes about 17 years, 65% about 10.5 years and 75% about 7 years. A higher savings rate works twice: you add more, and you need less. To test your own rate, enter your actual monthly saving and yearly spending above."
          },
          {
            question: "Should I pay off debt or invest for FIRE?",
            answer: "Compare the debt's interest rate, which you save for certain, with an after-tax investment return you cannot be sure of. Clear credit cards first. A low-rate mortgage is a closer call, but remember that its payment stays in your yearly spending, and so in your FIRE number, until it is gone."
          }
        ]}
      />

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'AAII Journal: what the withdrawal rate studies show (Cooley, Hubbard and Walz results)', url: 'https://www.aaii.com/journal/article/will-your-savings-last-what-the-withdrawal-rate-studies-show' },
          { label: 'Aswath Damodaran, NYU Stern: historical returns on stocks, bonds and bills, 1928-2024 (volatility)', url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html' },
        ]}
      />
    </div>
  );
};

export default FIREPlanner;
