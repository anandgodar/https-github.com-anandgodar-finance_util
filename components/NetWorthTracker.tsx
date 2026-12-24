
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { toolPath } from '../lib/paths';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import CalculatorFAQ from './CalculatorFAQ';
import ToolSources from './ToolSources';
import { ToolType } from '../types';
import { clampNumber } from '../lib/clamp-number';

// #region calc
const sumOf = (values: number[]) => values.reduce((total, v) => total + clampNumber(v, 0, 1e12), 0);

/** Balance-sheet totals. Ratios are null when there is nothing to divide by. */
const computeNetWorth = (liquid: number[], illiquid: number[], lowerRateDebt: number[], highRateDebt: number[]) => {
  const liquidAssets = sumOf(liquid);
  const illiquidAssets = sumOf(illiquid);
  const totalAssets = liquidAssets + illiquidAssets;
  const mortgageAndStudent = sumOf(lowerRateDebt);
  const cardAndOther = sumOf(highRateDebt);
  const totalLiabilities = mortgageAndStudent + cardAndOther;
  return {
    liquidAssets,
    illiquidAssets,
    totalAssets,
    mortgageAndStudent,
    cardAndOther,
    totalLiabilities,
    netWorth: totalAssets - totalLiabilities,
    debtToAssetRatio: totalAssets > 0 ? (totalLiabilities / totalAssets) * 100 : totalLiabilities > 0 ? null : 0,
    liquidityRatio: totalAssets > 0 ? (liquidAssets / totalAssets) * 100 : 0,
  };
};
// #endregion calc

interface NetWorthTrackerProps {
  onNavigate?: (tool: ToolType) => void;
}

const NetWorthTracker: React.FC<NetWorthTrackerProps> = ({ onNavigate }) => {
  // Assets
  const [cash, setCash] = useState<number>(25000);
  const [investments, setInvestments] = useState<number>(85000);
  const [property, setProperty] = useState<number>(450000);
  const [otherAssets, setOtherAssets] = useState<number>(15000);

  // Liabilities
  const [mortgage, setMortgage] = useState<number>(320000);
  const [studentLoans, setStudentLoans] = useState<number>(12000);
  const [creditCardDebt, setCreditCardDebt] = useState<number>(3500);
  const [otherDebts, setOtherDebts] = useState<number>(0);

  const totals = useMemo(
    () => computeNetWorth([cash, investments], [property, otherAssets], [mortgage, studentLoans], [creditCardDebt, otherDebts]),
    [cash, investments, property, otherAssets, mortgage, studentLoans, creditCardDebt, otherDebts]
  );
  const ratio = totals.debtToAssetRatio;
  const band = ratio === null || ratio >= 50 ? 'high' : ratio >= 25 ? 'moderate' : 'low';
  const usd = (n: number) => `${n < 0 ? '-' : ''}$${Math.round(Math.abs(n)).toLocaleString('en-US')}`;

  const pieData = [
    { name: 'Cash and investments', value: totals.liquidAssets, color: '#10b981' },
    { name: 'Property and other', value: totals.illiquidAssets, color: '#6366f1' },
    { name: 'Debts', value: totals.totalLiabilities, color: '#f43f5e' },
  ];

  const barData = [
    { name: 'Mortgage and student loans', value: totals.mortgageAndStudent, fill: '#94a3b8' },
    { name: 'Cards and other debts', value: totals.cardAndOther, fill: '#f43f5e' },
  ];

  return (
    <article className="max-w-7xl mx-auto space-y-12 animate-in fade-in duration-500 pb-24">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight tracking-tighter">Net Worth <span className="text-indigo-600">Calculator</span></h1>
          <p className="text-slate-500 mt-2 max-w-lg font-medium text-lg leading-relaxed">Add up what you own, subtract what you owe, and see how much of it you could reach quickly.</p>
        </div>
        <div className="bg-slate-900 px-10 py-8 rounded-[3rem] text-white shadow-2xl relative z-10 border border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">Total Net Worth</h2>
            <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${totals.netWorth >= 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
              {totals.netWorth >= 0 ? 'Assets cover debts' : 'Debts exceed assets'}
            </span>
          </div>
          <p className="text-4xl md:text-5xl font-black tracking-tighter">{usd(totals.netWorth)}</p>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Input Matrix */}
        <div className="lg:col-span-8 space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Asset Column */}
            <section className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm space-y-8">
              <header className="flex justify-between items-center border-b border-slate-50 pb-6">
                <div className="space-y-1">
                  <h3 className="text-[11px] font-black text-emerald-600 uppercase tracking-widest">What You Own</h3>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{totals.liquidityRatio.toFixed(0)}% in cash and investments</p>
                </div>
                <span className="text-2xl font-black text-slate-900">{usd(totals.totalAssets)}</span>
              </header>
              <div className="space-y-6">
                {[
                  { label: 'Cash and Savings', val: cash, set: setCash, color: 'emerald' },
                  { label: 'Investments and Retirement Accounts', val: investments, set: setInvestments, color: 'emerald' },
                  { label: 'Property (full market value)', val: property, set: setProperty, color: 'indigo' },
                  { label: 'Vehicles, Business, Other', val: otherAssets, set: setOtherAssets, color: 'indigo' }
                ].map((item, i) => (
                  <div key={i} className="space-y-2 group">
                    <div className="flex justify-between px-2">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{item.label}</label>
                      <span className="text-[10px] font-black text-slate-300">#{i+1}</span>
                    </div>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 font-bold">$</span>
                      <input aria-label={item.label} 
                        type="number" inputMode="decimal" 
                        value={item.val} 
                        onChange={e => item.set(Number(e.target.value))} 
                        className={`w-full pl-10 p-5 bg-slate-50 border-none rounded-[1.5rem] font-black text-slate-700 focus:ring-2 focus:ring-${item.color}-500 transition-all`} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Liabilities Column */}
            <section className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm space-y-8">
              <header className="flex justify-between items-center border-b border-slate-50 pb-6">
                <div className="space-y-1">
                  <h3 className="text-[11px] font-black text-rose-600 uppercase tracking-widest">What You Owe</h3>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Debts are {ratio === null ? 'more than 100' : ratio.toFixed(0)}% of assets</p>
                </div>
                <span className="text-2xl font-black text-slate-900">{usd(totals.totalLiabilities)}</span>
              </header>
              <div className="space-y-6">
                {[
                  { label: 'Mortgage Balance', val: mortgage, set: setMortgage, color: 'slate' },
                  { label: 'Student Loans', val: studentLoans, set: setStudentLoans, color: 'slate' },
                  { label: 'Credit Card Balances', val: creditCardDebt, set: setCreditCardDebt, color: 'rose' },
                  { label: 'Car, Personal and Other Loans', val: otherDebts, set: setOtherDebts, color: 'rose' }
                ].map((item, i) => (
                  <div key={i} className="space-y-2 group">
                    <div className="flex justify-between px-2">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{item.label}</label>
                      {item.color === 'rose' && <span className="text-[8px] font-black text-rose-500 uppercase tracking-tighter">Often higher rate</span>}
                    </div>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 font-bold">$</span>
                      <input aria-label={item.label} 
                        type="number" inputMode="decimal" 
                        value={item.val} 
                        onChange={e => item.set(Number(e.target.value))} 
                        className={`w-full pl-10 p-5 bg-slate-50 border-none rounded-[1.5rem] font-black text-slate-700 focus:ring-2 focus:ring-${item.color}-500 transition-all`} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

        </div>

        {/* Analytics Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <section className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm space-y-10 sticky top-6">
            <header className="text-center space-y-2">
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Assets and Debts</h3>
            </header>
            
            <div className="h-72 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie 
                      data={pieData} 
                      cx="50%" 
                      cy="50%" 
                      innerRadius={80} 
                      outerRadius={105} 
                      paddingAngle={12} 
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip 
                      formatter={(value: any) => usd(Number(value))}
                      contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)' }} 
                      itemStyle={{ fontWeight: 900, textTransform: 'uppercase', fontSize: '10px' }}
                    />
                    <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase' }} />
                  </PieChart>
               </ResponsiveContainer>
            </div>

            <div className="space-y-6">
               <div className="bg-slate-50 p-6 rounded-[2rem] space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Debt-to-Asset Ratio</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                      band === 'low' ? 'bg-emerald-100 text-emerald-600' : band === 'moderate' ? 'bg-indigo-100 text-indigo-600' : 'bg-rose-100 text-rose-600'
                    }`}>
                      {ratio === null ? 'No assets entered' : `${ratio.toFixed(0)}% ${band}`}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden shadow-inner">
                    <div 
                      style={{ width: `${Math.min(100, ratio ?? 100)}%` }} 
                      className={`h-full transition-all duration-1000 ${
                        band === 'low' ? 'bg-emerald-500' : band === 'moderate' ? 'bg-indigo-500' : 'bg-rose-500'
                      }`}
                    ></div>
                  </div>
               </div>

               <div className="bg-slate-900 p-8 rounded-[2rem] space-y-6 shadow-xl">
                  <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] text-center border-b border-white/5 pb-4">Debt by Type</h4>
                  <div className="h-40 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" hide />
                        <Tooltip 
                          formatter={(value: any) => usd(Number(value))}
                          cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                          contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '16px' }}
                          labelStyle={{ color: '#94a3b8', fontWeight: 900 }}
                        />
                        <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={20} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-between text-[8px] font-black text-slate-500 uppercase">
                    <span className="text-slate-400">Grey: mortgage and student</span>
                    <span className="text-rose-400">Red: cards and other</span>
                  </div>
               </div>
            </div>
          </section>
        </div>
      </div>

      <section className="mt-20 pt-16 border-t border-slate-200 space-y-10">
        <header className="max-w-3xl space-y-4">
          <h2 className="text-3xl font-black text-slate-900 leading-tight tracking-tight">Net worth by age in the US</h2>
          <p className="text-slate-600 leading-relaxed font-medium">
            Family net worth from the Federal Reserve&apos;s 2025 Survey of Consumer Finances, published in October 2026, in 2025 dollars.
            The median is the family in the middle; the mean is far higher because a small number of very wealthy families pull it up. Compare with the median.
          </p>
        </header>
        <div className="overflow-x-auto bg-white rounded-3xl border border-slate-200 p-6">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-300 text-slate-900">
                <th className="py-2 pr-4">Age of reference person</th><th className="py-2 pr-4">Median</th><th className="py-2">Mean</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {[
                ['Under 35', 33000, 135400],
                ['35 to 44', 155600, 681900],
                ['45 to 54', 253700, 1244500],
                ['55 to 64', 411900, 1878000],
                ['65 to 74', 431300, 1897600],
                ['75 or older', 504900, 1962200],
                ['All families', 215900, 1241500],
              ].map(([age, median, mean]) => (
                <tr key={age} className="border-b border-slate-100">
                  <td className="py-2 pr-4">{age}</td><td className="py-2 pr-4">{usd(Number(median))}</td><td className="py-2">{usd(Number(mean))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900">Enter the full value, then the debt</h3>
            <p className="text-slate-600 leading-relaxed font-medium">
              Put the home&apos;s whole market value under what you own and the mortgage balance under what you owe. Entering your equity
              as the asset and the mortgage as a debt would subtract the loan twice.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900">What the figure does not show</h3>
            <p className="text-slate-600 leading-relaxed font-medium">
              Money in a traditional 401(k) or IRA will be taxed when you withdraw it, and a house costs money to sell, so the amount
              you could actually spend is lower. Expected pensions and Social Security are not counted.
            </p>
          </div>
        </div>
      </section>

      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href={toolPath(ToolType.EMERGENCY_FUND)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">🛡️ Emergency Fund Calculator</h3>
            <p className="text-sm text-slate-600">Work out how many months your cash would last.</p>
          </Link>
          <Link href={toolPath(ToolType.INVESTMENT_CALC)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📈 Investment Calculator</h3>
            <p className="text-sm text-slate-600">See how your investments can grow and increase your net worth over time.</p>
          </Link>
          <Link href={toolPath(ToolType.RETIREMENT_OPTIMIZER)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">🎯 Retirement Account Optimizer</h3>
            <p className="text-sm text-slate-600">Plan 401(k) and IRA contributions.</p>
          </Link>
          <Link href={toolPath(ToolType.CREDIT_CARD_PAYOFF)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💳 Credit Card Payoff Calculator</h3>
            <p className="text-sm text-slate-600">See how long card balances take to clear and what they cost.</p>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="Net Worth Tracker"
        calculatorUrl="https://quantcurb.com/net-worth-command-center/"
        faqs={[
          {
            question: "How do I calculate my net worth?",
            answer: "Add up everything you own at today's market value, then subtract everything you owe. With $575,000 of assets and $335,500 of debts, net worth is $239,500. Those are the calculator's starting figures; type over them with your own."
          },
          {
            question: "What counts as an asset?",
            answer: "Cash, savings, brokerage and retirement accounts, the market value of any home or land, vehicles, a share in a business, and anything else you could sell. Use what it would fetch today, not what you paid. Leave out furniture and clothes, which rarely sell for much."
          },
          {
            question: "What counts as a liability?",
            answer: "Liabilities are all debts you owe: mortgage balance, home equity loans, student loans, car loans, credit card debt, personal loans, medical debt, and any other outstanding debts. Use today's payoff balance, not the original loan amount."
          },
          {
            question: "What is a good net worth by age?",
            answer: "In the Federal Reserve's 2025 survey, the median family net worth was $33,000 for ages under 35, $155,600 for 35 to 44, $253,700 for 45 to 54, $411,900 for 55 to 64 and $431,300 for 65 to 74. Half of families in each group had less. The often-quoted targets of 1x salary by 30 or 3x by 40 are retirement savings goals, not net worth."
          },
          {
            question: "What is debt-to-asset ratio?",
            answer: "Total debts divided by total assets. With $100,000 of debt and $400,000 of assets it is 25%. This page calls under 25% low, 25% to 50% moderate and 50% or more high. Those bands are our own shorthand, not a lending standard, and a recent home buyer will often be above 50% without being in trouble."
          },
          {
            question: "Should I include my home in net worth?",
            answer: "Yes, include your home's current market value as an asset, but also include your mortgage balance as a liability. For example, if your home is worth $500,000 and you owe $300,000, you have $200,000 in home equity. That $200,000 is what the home adds to your net worth."
          },
          {
            question: "What is the difference between liquid and illiquid assets?",
            answer: "Liquid assets, such as cash and most investments in a brokerage account, can be turned into spendable money within days. A house, a car or a business can take months to sell. Retirement accounts sit in between: you can sell the funds quickly, but withdrawals before 59 and a half are often taxed and penalized. This calculator counts them with cash and investments."
          },
          {
            question: "How often should I calculate my net worth?",
            answer: "Once or twice a year is enough to see the direction. Monthly figures mostly show market swings. Use the same date and the same method each time, for example the same home-value estimate, so that changes are real. Nothing you type here is saved, so keep your own note of the total."
          }
        ]}
      />

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'Federal Reserve: Changes in U.S. Family Finances from 2022 to 2025 (Survey of Consumer Finances, October 2026), Table 2', url: 'https://www.federalreserve.gov/publications/files/scf26.pdf' },
        ]}
      />
    </article>
  );
};

export default NetWorthTracker;
