
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { toolPath } from '../lib/paths';
import CalculatorFAQ from './CalculatorFAQ';
import ToolSources from './ToolSources';
import { ToolType } from '../types';
import { clampNumber } from '../lib/clamp-number';

// #region calc
const ESSENTIAL_SHARE = 0.7; // our assumption for what is left after cutting non-essentials
const LIFE_COVER_YEARS = 10;

const computeEmergencyFund = (
  monthlyExpenses: number,
  savings: number,
  targetMonths: number,
  essentialsOnly: boolean,
  costIncreasePct: number,
  debts: number
) => {
  const spending = clampNumber(monthlyExpenses, 0, 1e9);
  const cash = clampNumber(savings, 0, 1e12);
  const monthlyNeed = spending * (essentialsOnly ? ESSENTIAL_SHARE : 1) * (1 + clampNumber(costIncreasePct, 0, 1000) / 100);
  const target = monthlyNeed * clampNumber(targetMonths, 0, 600);
  return {
    monthlyNeed,
    target,
    runwayMonths: monthlyNeed > 0 ? cash / monthlyNeed : null,
    progress: target > 0 ? Math.min(100, (cash / target) * 100) : 100,
    shortfall: Math.max(0, target - cash),
    lifeCover: Math.max(0, clampNumber(debts, 0, 1e12) + spending * 12 * LIFE_COVER_YEARS - cash),
  };
};
// #endregion calc

interface EmergencyFundToolProps {
  onNavigate?: (tool: ToolType) => void;
}

const EmergencyFundTool: React.FC<EmergencyFundToolProps> = ({ onNavigate }) => {
  const [monthlyExpenses, setMonthlyExpenses] = useState<number>(4500);
  const [currentCash, setCurrentCash] = useState<number>(12000);
  const [targetMonths, setTargetMonths] = useState<number>(6);
  const [totalDebts, setTotalDebts] = useState<number>(250000);
  
  const [essentialsOnly, setEssentialsOnly] = useState<boolean>(false);
  const [inflationStress, setInflationStress] = useState<number>(0); // 0% to 50% increase

  const stats = useMemo(
    () => computeEmergencyFund(monthlyExpenses, currentCash, targetMonths, essentialsOnly, inflationStress, totalDebts),
    [monthlyExpenses, currentCash, targetMonths, totalDebts, essentialsOnly, inflationStress]
  );
  const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

  return (
    <article className="max-w-7xl mx-auto space-y-12 animate-in fade-in duration-500 pb-24">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 bg-white p-12 rounded-[4.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
        <div className="relative z-10 flex-1">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-tight">Emergency Fund <span className="text-emerald-600">Calculator</span></h1>
          <p className="text-slate-500 mt-2 max-w-lg font-medium text-lg leading-relaxed">See how many months your savings would cover, how much a 3, 6, 12 or 24 month fund takes, and what higher prices would do to it.</p>
        </div>
        <div className="bg-emerald-600 px-12 py-10 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden flex flex-col items-center justify-center min-w-[300px] border border-emerald-500">
          <div className="relative z-10 text-center">
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-100 mb-2">Your Savings Cover</h2>
            <div className="flex items-end justify-center gap-2">
               <p className="text-6xl font-black tracking-tighter leading-none">{stats.runwayMonths === null ? '---' : stats.runwayMonths > 999 ? '999+' : stats.runwayMonths.toFixed(1)}</p>
               <span className="text-lg font-black text-emerald-100 uppercase mb-1">Months</span>
            </div>
          </div>
          <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
             <span className="text-[10rem] font-black select-none">RUN</span>
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-8">
          <section className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm space-y-10">
            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-6 flex justify-between items-center">
               <span>Your Figures</span>
               <button 
                  onClick={() => setEssentialsOnly(!essentialsOnly)} 
                  className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${essentialsOnly ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-50 text-slate-400'}`}
               >
                  {essentialsOnly ? 'Essentials (70%) on' : 'Essentials only?'}
               </button>
            </h3>
            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex justify-between items-end px-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Monthly Spending ($)</label>
                  <span className="text-xl font-black text-slate-900">{usd(stats.monthlyNeed)} used</span>
                </div>
                <input aria-label="Monthly Spending ($)" 
                  type="number" inputMode="decimal" 
                  value={monthlyExpenses} 
                  onChange={e => setMonthlyExpenses(Number(e.target.value))} 
                  className="w-full p-6 bg-slate-50 border-none rounded-[1.5rem] font-black text-3xl text-slate-700 focus:ring-2 focus:ring-emerald-500 transition-all shadow-inner" 
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end px-2">
                  <label className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Emergency Savings ($)</label>
                  <span className="text-xl font-black text-emerald-600">${currentCash.toLocaleString()}</span>
                </div>
                <input aria-label="Emergency Savings ($)" 
                  type="number" inputMode="decimal" 
                  value={currentCash} 
                  onChange={e => setCurrentCash(Number(e.target.value))} 
                  className="w-full p-6 bg-emerald-50 border-none rounded-[1.5rem] font-black text-3xl text-emerald-600 focus:ring-2 focus:ring-emerald-500 transition-all shadow-inner" 
                />
              </div>

              <div className="pt-6 space-y-4">
                <div className="flex justify-between items-end px-2">
                   <label className="text-[10px] font-black text-rose-500 uppercase tracking-widest">If Costs Rose By (%)</label>
                   <span className="text-sm font-black text-rose-600">+{inflationStress}%</span>
                </div>
                <input aria-label="If Costs Rose By (%)" 
                  type="range" 
                  min="0" 
                  max="50" 
                  value={inflationStress} 
                  onChange={e => setInflationStress(Number(e.target.value))} 
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-rose-500" 
                />
                <div className="flex justify-between text-[8px] font-black text-slate-400 uppercase tracking-widest px-1">
                   <span>Today&apos;s prices</span>
                   <span>50% higher</span>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Target Size</label>
                <div className="grid grid-cols-4 gap-3">
                  {[3, 6, 12, 24].map(m => (
                    <button 
                      key={m} 
                      onClick={() => setTargetMonths(m)} 
                      className={`py-4 rounded-[1.2rem] text-xs font-black transition-all ${targetMonths === m ? 'bg-slate-900 text-white shadow-xl scale-105' : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'}`}
                    >
                      {m}M
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <section className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-xl space-y-10 flex flex-col items-center justify-center text-center">
              <div className="space-y-2">
                <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Progress to Target</h3>
                <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest">Target: {targetMonths} months, {usd(stats.target)}</p>
              </div>
              <div className="relative w-56 h-56 flex items-center justify-center">
                 <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="44" fill="none" stroke="#f1f5f9" strokeWidth="12" />
                    <circle 
                      cx="50" 
                      cy="50" 
                      r="44" 
                      fill="none" 
                      stroke="#10b981" 
                      strokeWidth="12" 
                      strokeDasharray="276" 
                      strokeDashoffset={276 - (276 * stats.progress) / 100} 
                      strokeLinecap="round" 
                      className="transition-all duration-1000 ease-out shadow-lg" 
                    />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-black text-slate-900">{Math.round(stats.progress)}%</span>
                    <span className="text-[9px] font-black text-slate-400 uppercase mt-1 tracking-widest">saved</span>
                 </div>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-bold text-slate-500 max-w-[240px] leading-relaxed">
                  {stats.shortfall > 0 ? <>You need <strong>{usd(stats.shortfall)}</strong> more to reach {targetMonths} months.</> : <>You have reached {targetMonths} months.</>}
                </p>
                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                   <div style={{ width: `${stats.progress}%` }} className="h-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]"></div>
                </div>
              </div>
            </section>

            <section className="bg-indigo-600 p-12 rounded-[4rem] text-white shadow-2xl flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 text-8xl opacity-10 font-black select-none pointer-events-none group-hover:scale-125 transition-transform">
                ☂️
              </div>
              <div className="relative z-10 space-y-8">
                <div className="space-y-1">
                  <h4 className="text-[10px] font-black text-indigo-200 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-300"></span>
                    A related question
                  </h4>
                  <h3 className="text-3xl font-black tracking-tighter">Life Insurance Gap</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-md">
                     <p className="text-[10px] font-black text-indigo-100 uppercase mb-1">Debts + 10 Years of Spending - Savings</p>
                     <p className="text-4xl font-black tracking-tighter">{usd(stats.lifeCover)}</p>
                  </div>
                  <div className="space-y-4">
                     <label className="block text-[10px] font-black text-indigo-100 uppercase tracking-widest">
                       Debts to pay off, including mortgage ($)
                       <input
                         type="number" inputMode="decimal"
                         value={totalDebts}
                         onChange={e => setTotalDebts(Number(e.target.value))}
                         className="mt-2 w-full p-3 bg-white/10 border border-white/20 rounded-2xl font-black text-lg text-white"
                       />
                     </label>
                     <p className="text-xs text-indigo-100 leading-relaxed font-medium">
                       A rough size for a term life policy if someone depends on your income. It ignores Social Security survivor benefits, college costs and cover you already have.
                     </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

        </div>
      </div>

      <section className="mt-20 pt-16 border-t border-slate-200 space-y-10">
        <header className="max-w-3xl space-y-4">
          <h2 className="text-3xl font-black text-slate-900 leading-tight tracking-tight">Choosing 3, 6 or 12 months</h2>
          <p className="text-slate-600 leading-relaxed font-medium">
            Three to six months of spending is a common guideline, not a rule with a formula behind it. The main risk it covers is losing
            your income, so how long jobs take to replace is a useful check. In November 2026, half of unemployed people in the US had
            been looking for 12.2 weeks or less, but the average was 27.4 weeks, and 28% had been looking for 27 weeks or more (Bureau of Labor Statistics).
          </p>
        </header>
        <div className="overflow-x-auto bg-white rounded-3xl border border-slate-200 p-6">
          <h3 className="text-lg font-black text-slate-900 mb-4">What each target costs</h3>
          <div className="overflow-x-auto"><table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-300 text-slate-900">
                <th className="py-2 pr-4">Monthly spending</th><th className="py-2 pr-4">3 months</th><th className="py-2 pr-4">6 months</th><th className="py-2 pr-4">12 months</th><th className="py-2">6 months, essentials at 70%</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {[3000, 4500, 6000, 8000].map((m) => (
                <tr key={m} className="border-b border-slate-100">
                  <td className="py-2 pr-4">{usd(m)}</td><td className="py-2 pr-4">{usd(m * 3)}</td><td className="py-2 pr-4">{usd(m * 6)}</td><td className="py-2 pr-4">{usd(m * 12)}</td><td className="py-2">{usd(m * 6 * ESSENTIAL_SHARE)}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900">About 3 months can do</h3>
            <p className="text-slate-600 leading-relaxed font-medium">Two steady paychecks, no dependents, low fixed bills, or skills that are easy to re-hire.</p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900">Aim for 6 or more</h3>
            <p className="text-slate-600 leading-relaxed font-medium">One income for the household, children, a mortgage, or a specialized job where openings are rare.</p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900">Consider 12</h3>
            <p className="text-slate-600 leading-relaxed font-medium">Self-employment, commission pay or a health condition that could stop you working. Cash beyond that loses ground to inflation.</p>
          </div>
        </div>
        <p className="text-slate-600 leading-relaxed font-medium max-w-3xl">
          The cost slider shows how rising prices shrink a fund. If your costs rise 20%, savings that covered 6 months cover 5. The
          Essentials button assumes you could cut spending to 70%; if you know your own bare-bones figure, enter that as monthly spending instead.
        </p>
      </section>

      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href={toolPath(ToolType.BLOG_EMERGENCY_RULE)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 The 6-Month Emergency Fund Rule</h3>
            <p className="text-sm text-slate-600">When six months is right, when it is not, and where to keep the money.</p>
          </Link>
          <Link href={toolPath(ToolType.NET_WORTH)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📊 Net Worth Tracker</h3>
            <p className="text-sm text-slate-600">Track your total net worth including emergency fund, investments, and assets.</p>
          </Link>
          <Link href={toolPath(ToolType.INVESTMENT_CALC)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📈 Investment Calculator</h3>
            <p className="text-sm text-slate-600">Project long-term savings once the emergency fund is full.</p>
          </Link>
          <Link href={toolPath(ToolType.SALARY_CALC)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💰 Salary Calculator</h3>
            <p className="text-sm text-slate-600">Calculate your take-home pay to determine how much you can save for your emergency fund each month.</p>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="Emergency Fund Calculator"
        calculatorUrl="https://quantcurb.com/emergency-fund-guard/"
        faqs={[
          {
            question: "How much should I have in my emergency fund?",
            answer: "A common guideline is three to six months of spending. On $4,500 a month that is $13,500 to $27,000. Lean toward six or more if you have one income, children, irregular pay or a job that would take a long time to replace. If you are starting from nothing, one month's spending is a sensible first target."
          },
          {
            question: "What is the 3-6 month rule for emergency funds?",
            answer: "It means keeping enough cash to pay three to six months of living costs, mainly in case your income stops. Count spending, not salary: if you earn $6,000 after tax but spend $4,500, six months is $27,000, not $36,000. The calculator shows how many months your current savings cover."
          },
          {
            question: "Should I include my emergency fund in my net worth?",
            answer: "Yes. It is cash you own, so it counts as an asset. Just keep it apart from money you invest, so that you are not forced to sell investments after prices have fallen."
          },
          {
            question: "Where should I keep my emergency fund?",
            answer: "In a savings account or money market deposit account you can draw on within a day or two, ideally one that pays a competitive rate. At an FDIC-insured bank, deposits are covered up to $250,000 per depositor, per bank, per ownership category. A CD is insured too but usually charges a penalty for early withdrawal. Money market mutual funds are investments, not deposits, so FDIC insurance does not cover them."
          },
          {
            question: "How do I calculate my emergency fund if I'm self-employed?",
            answer: "Use personal spending, not business revenue, and aim higher than an employee would, for example 6 to 12 months, because income can drop without warning and most self-employed people cannot claim regular unemployment benefits. Keep money set aside for quarterly taxes in a separate account so it does not count toward the fund."
          },
          {
            question: "What expenses should I include in my emergency fund calculation?",
            answer: "Rent or mortgage, utilities, food, transport, insurance, health care, minimum debt payments and child care. If you would lose employer health insurance along with your job, add the cost of replacing it. The Essentials button applies a flat 70% to whatever you enter."
          },
          {
            question: "Should I use my emergency fund to pay off debt?",
            answer: "Not all of it. With no cash, the next repair goes back on the card. A common compromise is to keep about one month of spending, put everything else toward debt that costs around 20% a year or more, then rebuild the fund. With low-rate debt there is less reason to drain savings."
          },
          {
            question: "How often should I review my emergency fund?",
            answer: "Once a year, and whenever your rent, household or job changes. If your costs have gone up 20%, a fund that covered 6 months now covers 5."
          }
        ]}
      />

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'Bureau of Labor Statistics, Table A-12: unemployed people by duration of unemployment, November 2026', url: 'https://www.bls.gov/news.release/empsit.t12.htm' },
          { label: 'FDIC: Understanding Deposit Insurance', url: 'https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance' },
        ]}
      />
    </article>
  );
};

export default EmergencyFundTool;
