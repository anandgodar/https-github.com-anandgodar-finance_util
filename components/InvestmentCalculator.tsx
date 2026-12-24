
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { toolPath } from '../lib/paths';
import { Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Line } from 'recharts';
import CalculatorFAQ from './CalculatorFAQ';
import ToolSources from './ToolSources';
import { ToolType } from '../types';
import { clampNumber } from '../lib/clamp-number';

// #region calc
/** Monthly growth factor: yearly return / 12, times reinvested dividend yield / 12. */
const monthlyGrowth = (annualReturn: number, dividendYield: number) =>
  (1 + clampNumber(annualReturn, -99, 100) / 1200) * (1 + clampNumber(dividendYield, 0, 50) / 1200);

/** Balance at the end of each year. Contributions go in at the end of each month. */
const projectGrowth = (initial: number, monthly: number, annualReturn: number, dividendYield: number, years: number) => {
  const growth = monthlyGrowth(annualReturn, dividendYield);
  const add = clampNumber(monthly, 0, 1e9);
  const months = Math.round(clampNumber(years, 0, 100) * 12);
  let balance = clampNumber(initial, 0, 1e12);
  let invested = balance;
  const rows = [{ year: 'Year 0', balance: Math.round(balance), invested: Math.round(invested) }];
  for (let m = 1; m <= months; m++) {
    balance = balance * growth + add;
    invested += add;
    if (m % 12 === 0 || m === months) {
      rows.push({ year: `Year ${Number((m / 12).toFixed(1))}`, balance: Math.round(balance), invested: Math.round(invested) });
    }
  }
  return rows;
};

/** Value of a future amount in today's money. */
const inTodaysDollars = (amount: number, inflation: number, years: number) =>
  amount / Math.pow(1 + clampNumber(inflation, 0, 50) / 100, clampNumber(years, 0, 100));

/** Monthly contribution needed to reach a target, using the same growth and timing as projectGrowth. */
const requiredMonthly = (target: number, initial: number, annualReturn: number, dividendYield: number, years: number) => {
  const g = monthlyGrowth(annualReturn, dividendYield) - 1;
  const n = Math.max(1, Math.round(clampNumber(years, 0, 100) * 12));
  const remaining = target - clampNumber(initial, 0, 1e12) * Math.pow(1 + g, n);
  if (remaining <= 0) return 0;
  return Math.abs(g) < 1e-12 ? remaining / n : (remaining * g) / (Math.pow(1 + g, n) - 1);
};
// #endregion calc

import ToolTitle from './ToolTitle';
interface InvestmentCalculatorProps {
  onNavigate?: (tool: ToolType) => void;
}

const InvestmentCalculator: React.FC<InvestmentCalculatorProps> = ({ onNavigate }) => {
  const [initialInvestment, setInitialInvestment] = useState<number>(10000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(500);
  const [expectedReturn, setExpectedReturn] = useState<number>(8);
  const [years, setYears] = useState<number>(20);
  const [inflationRate, setInflationRate] = useState<number>(2.5);
  const [targetGoal, setTargetGoal] = useState<number>(0); // Goal-based investing
  const [targetDate, setTargetDate] = useState<number>(0); // Years to goal
  const [dividendYield, setDividendYield] = useState<number>(0); // Dividend yield for DRIP

  const data = useMemo(
    () => projectGrowth(initialInvestment, monthlyContribution, expectedReturn, dividendYield, years),
    [initialInvestment, monthlyContribution, expectedReturn, years, dividendYield]
  );

  const finalStats = useMemo(() => {
    const last = data[data.length - 1];
    return {
      finalBalance: last.balance,
      realBalance: Math.round(inTodaysDollars(last.balance, inflationRate, years)),
      totalInvested: last.invested,
      totalEarnings: last.balance - last.invested,
    };
  }, [data, inflationRate, years]);

  const goalMonthly = useMemo(
    () => (targetGoal > 0 && targetDate > 0 ? requiredMonthly(targetGoal, initialInvestment, expectedReturn, dividendYield, targetDate) : null),
    [targetGoal, targetDate, expectedReturn, initialInvestment, dividendYield]
  );

  const money = (n: number) => `${n < 0 ? '-' : ''}$${Math.round(Math.abs(n)).toLocaleString('en-US')}`;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-24">
      <header>
        <ToolTitle className="text-3xl font-black text-slate-900">Investment &amp; Compound Interest <span className="text-indigo-600">Calculator</span></ToolTitle>
        <p className="text-slate-500 mt-1">Project a starting amount plus monthly contributions, in future dollars and in today's dollars, or find the monthly amount a goal needs.</p>
      </header>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Initial Investment ($)</label>
            <input aria-label="Initial Investment ($)" type="number" inputMode="decimal" value={initialInvestment} onChange={(e) => setInitialInvestment(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Monthly Contribution ($)</label>
            <input aria-label="Monthly Contribution ($)" type="number" inputMode="decimal" value={monthlyContribution} onChange={(e) => setMonthlyContribution(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Expected Yearly Return (%)</label>
            <input aria-label="Expected Yearly Return (%)" type="number" inputMode="decimal" step="0.1" value={expectedReturn} onChange={(e) => setExpectedReturn(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold" />
            <p className="text-xs text-slate-500 mt-1">Before inflation, compounded monthly. An assumption, not a forecast</p>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Time Horizon (Years)</label>
            <input aria-label="Time Horizon (Years)" type="number" inputMode="decimal" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Inflation (%)</label>
            <input aria-label="Inflation (%)" type="number" inputMode="decimal" step="0.1" value={inflationRate} onChange={(e) => setInflationRate(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Extra Dividend Yield (%)</label>
            <input aria-label="Extra Dividend Yield (%)" 
              type="number" inputMode="decimal" 
              step="0.1" 
              value={dividendYield} 
              onChange={(e) => setDividendYield(Number(e.target.value))} 
              className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold" 
              placeholder="0"
            />
            <p className="text-xs text-slate-500 mt-1">Reinvested on top of the return above. Leave at 0 if your return figure already includes dividends</p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative shadow-2xl overflow-hidden">
             <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">Estimated Portfolio Value</p>
             <h3 className="text-6xl font-black tracking-tighter">{money(finalStats.finalBalance)}</h3>
             <p className="mt-3 text-slate-300 font-medium">Worth about {money(finalStats.realBalance)} in today&apos;s dollars at {inflationRate}% inflation</p>
             <div className="absolute -right-10 -bottom-10 text-[200px] text-white/5 font-black">GROWTH</div>
          </div>

          {/* Goal-Based Investing Section */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
            <h3 className="text-lg font-black text-slate-900 mb-4">Goal-Based Investing</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-widest mb-2">Target Amount ($)</label>
                <input aria-label="Target Amount ($)" 
                  type="number" inputMode="decimal" 
                  value={targetGoal} 
                  onChange={(e) => setTargetGoal(Number(e.target.value))} 
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl font-bold" 
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-widest mb-2">Years to Goal</label>
                <input aria-label="Years to Goal" 
                  type="number" inputMode="decimal" 
                  value={targetDate} 
                  onChange={(e) => setTargetDate(Number(e.target.value))} 
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl font-bold" 
                  placeholder="0"
                />
              </div>
            </div>
            {goalMonthly !== null && (
              <div className={`p-4 rounded-xl ${goalMonthly <= monthlyContribution ? 'bg-emerald-50 border border-emerald-200' : 'bg-yellow-50 border border-yellow-200'}`}>
                <p className={`font-bold text-sm ${goalMonthly <= monthlyContribution ? 'text-emerald-800' : 'text-yellow-800'}`}>
                  {goalMonthly === 0
                    ? 'Your initial investment alone reaches the goal at this return.'
                    : `Reaching ${money(targetGoal)} in ${targetDate} years takes ${money(goalMonthly)} a month at this return.`}
                </p>
                {goalMonthly > monthlyContribution && (
                  <p className="text-xs text-slate-600 mt-2">
                    That is {money(goalMonthly - monthlyContribution)} a month more than you entered. The target is in future dollars.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="year" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip formatter={(value: any) => money(Number(value))} />
                <Area type="monotone" dataKey="balance" name="Portfolio value" stroke="#4f46e5" strokeWidth={4} fill="#4f46e5" fillOpacity={0.1} />
                <Area type="monotone" dataKey="invested" name="Money you put in" stroke="#10b981" strokeWidth={2} fill="#10b981" fillOpacity={0.05} />
                {targetGoal > 0 && (
                  <Line type="monotone" name="Goal" dot={false} dataKey={() => targetGoal} stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" />
                )}
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Total Invested</p>
              <p className="text-2xl font-black text-slate-900">{money(finalStats.totalInvested)}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Total Earnings</p>
              <p className="text-2xl font-black text-emerald-600">{money(finalStats.totalEarnings)}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Total Gain on Money Invested</p>
              <p className="text-2xl font-black text-indigo-600">
                {finalStats.totalInvested > 0 ? ((finalStats.totalEarnings / finalStats.totalInvested) * 100).toFixed(1) : 0}%
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-16 pt-12 border-t border-slate-200 space-y-6">
        <h2 className="text-2xl font-black text-slate-900">How the projection works</h2>
        <p className="text-slate-600 leading-relaxed font-medium max-w-3xl">
          Each month the balance grows by the yearly return divided by 12, then your contribution is added. That makes 8% entered here
          8.30% a year once compounded. The today&apos;s-dollars figure divides the result by (1 + inflation) for every year. Taxes, fund
          fees and market swings are not included; a 0.5% fund fee can be allowed for by entering a return 0.5 points lower.
        </p>
        <div className="overflow-x-auto bg-white rounded-3xl border border-slate-200 p-6">
          <h3 className="text-lg font-black text-slate-900 mb-4">$500 a month from zero: what time and return do</h3>
          <div className="overflow-x-auto"><table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-300 text-slate-900">
                <th className="py-2 pr-4">Years</th><th className="py-2 pr-4">You put in</th><th className="py-2 pr-4">At 5%</th><th className="py-2 pr-4">At 8%</th><th className="py-2">8%, in today&apos;s dollars (2.5% inflation)</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {[10, 20, 30, 40].map((y) => {
                const end = (rate: number) => projectGrowth(0, 500, rate, 0, y)[y].balance;
                return (
                  <tr key={y} className="border-b border-slate-100">
                    <td className="py-2 pr-4">{y}</td>
                    <td className="py-2 pr-4">{money(6000 * y)}</td>
                    <td className="py-2 pr-4">{money(end(5))}</td>
                    <td className="py-2 pr-4">{money(end(8))}</td>
                    <td className="py-2">{money(inTodaysDollars(end(8), 2.5, y))}</td>
                  </tr>
                );
              })}
            </tbody>
          </table></div>
        </div>
      </section>

      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href={toolPath(ToolType.BLOG_COST_WAITING)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 The Cost of Waiting to Invest</h3>
            <p className="text-sm text-slate-600">What a delayed start does to the final balance, with worked numbers.</p>
          </Link>
          <Link href={toolPath(ToolType.FIRE_PLANNER)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">🔥 FIRE Planner</h3>
            <p className="text-sm text-slate-600">Calculate your early retirement number and plan your path to financial independence.</p>
          </Link>
          <Link href={toolPath(ToolType.RETIREMENT_OPTIMIZER)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">🎯 Retirement Account Optimizer</h3>
            <p className="text-sm text-slate-600">Plan 401(k) and IRA contributions.</p>
          </Link>
          <Link href={toolPath(ToolType.DRIP_CALCULATOR)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💹 Dividend Reinvestment Calculator</h3>
            <p className="text-sm text-slate-600">Compare reinvesting dividends with taking them in cash.</p>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="Investment Calculator"
        calculatorUrl="https://quantcurb.com/wealth-investment-projector/"
        faqs={[
          {
            question: "How do I calculate investment growth with compound interest?",
            answer: "For a starting amount P, a monthly contribution C, a monthly rate r (yearly return / 12) and n months: future value = P x (1 + r)^n + C x ((1 + r)^n - 1) / r. With $10,000 to start, $500 a month and 8% for 20 years, that is $343,778, of which $130,000 is money you put in."
          },
          {
            question: "What is SIP (Systematic Investment Plan)?",
            answer: "SIP is the name used in India and some other countries for investing a fixed amount on a schedule, usually monthly. In the US it is normally called automatic investing or dollar-cost averaging, and a 401(k) deduction works the same way. The monthly contribution field models it."
          },
          {
            question: "What is a realistic expected return for long-term investing?",
            answer: "US large-company stocks returned 9.94% a year on average from 1928 to 2024 with dividends reinvested, before inflation, fees and tax (compound average, data from Aswath Damodaran at NYU Stern). The ride was rough: a typical year differed from the average by about 19 percentage points. A mix that includes bonds has returned less. Many planners test a lower figure, such as 5% to 7%, to leave a margin."
          },
          {
            question: "How does dividend reinvestment (DRIP) affect returns?",
            answer: "Reinvested dividends buy more shares, which then earn dividends themselves. For a single $10,000 investment with a 6% price return over 20 years, adding a reinvested 2% yield raises the result from $33,102 to $49,366 before tax. Published stock market averages usually include dividends already, so do not count them twice."
          },
          {
            question: "How much should I invest monthly to reach my goal?",
            answer: "Enter a target amount and the years you have in the goal box. From zero, $1,000,000 in 30 years at 8% takes about $671 a month; with $10,000 already invested it takes about $598. The target is in future dollars, so raise it if you mean $1,000,000 of today's buying power."
          },
          {
            question: "What's the difference between investing $500/month for 20 years vs 30 years?",
            answer: "At 8%, 20 years gives about $294,500 from $120,000 of contributions, and 30 years gives about $745,200 from $180,000. The last ten years add $60,000 of your own money and about $390,700 of growth, because by then the balance is large."
          },
          {
            question: "Should I invest in a lump sum or monthly (SIP)?",
            answer: "They usually answer different situations. If you invest from each paycheck, monthly is simply when you have the money. If you already hold a lump sum, investing it at once gives it more time in the market, which wins whenever prices rise over the period; spreading it out reduces the regret if prices fall right after you start. To compare here, enter the lump sum as the initial investment, then try 0 there with a monthly amount instead."
          },
          {
            question: "How do I account for inflation in my investment calculations?",
            answer: "Set the inflation field, and the calculator shows the final balance in today's dollars under the main figure. At 8% growth and 3% inflation the real return is about 4.85% a year (1.08 / 1.03 - 1), slightly less than the 5% you get by subtracting."
          }
        ]}
      />

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'Aswath Damodaran, NYU Stern: historical returns on stocks, bonds and bills, 1928-2024', url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html' },
        ]}
      />
    </div>
  );
};

export default InvestmentCalculator;
