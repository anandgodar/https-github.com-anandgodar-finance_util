
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { toolPath } from '../lib/paths';
import { ResponsiveContainer, Tooltip, Legend, AreaChart, Area, XAxis, YAxis, CartesianGrid, Bar, ComposedChart, Line } from 'recharts';
import CalculatorFAQ from './CalculatorFAQ';
import { ToolType } from '../types';
import { clampNumber } from '../lib/clamp-number';

// #region calc
/** Fixed-rate loan repaid monthly on the reducing balance, with an optional extra payment to principal. */
const calculateLoanVitals = (rawPrincipal: number, rawRate: number, rawYears: number, rawExtra: number) => {
  const principal = clampNumber(rawPrincipal, 0, 1e9);
  const r = clampNumber(rawRate, 0, 100) / 1200;
  const n = Math.max(1, Math.round(clampNumber(rawYears, 0, 50) * 12));
  const extra = clampNumber(rawExtra, 0, 1e9);
  const emi = r > 0 ? (principal * r) / (1 - Math.pow(1 + r, -n)) : principal / n;
  const totalInterestWithoutExtra = emi * n - principal;

  let balance = principal;
  let monthsWithExtra = 0;
  let totalPaidWithExtra = 0;
  const schedule = [{ month: 0, balance: Math.round(principal) }];

  while (balance > 0 && monthsWithExtra < n) {
    const owed = balance * (1 + r);
    const payment = Math.min(owed, emi + extra);
    totalPaidWithExtra += payment;
    balance = owed - payment;
    if (balance < 0.005) balance = 0;
    monthsWithExtra++;
    if (monthsWithExtra % 12 === 0 || balance === 0) {
      schedule.push({ month: monthsWithExtra, balance: Math.round(balance) });
    }
  }

  return {
    monthlyEmi: emi,
    totalInterestWithoutExtra,
    interestSaved: Math.max(0, totalInterestWithoutExtra - (totalPaidWithExtra - principal)),
    monthsSaved: principal > 0 ? n - monthsWithExtra : 0,
    monthsWithExtra,
    schedule,
    totalPaidWithExtra,
  };
};
// #endregion calc

interface EMICalculatorProps {
  onNavigate?: (tool: ToolType) => void;
}

const EMICalculator: React.FC<EMICalculatorProps> = ({ onNavigate }) => {
  const [loanAmount, setLoanAmount] = useState<number>(50000);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenure, setTenure] = useState<number>(5);
  const [extraPayment, setExtraPayment] = useState<number>(200);

  const stats = useMemo(() => calculateLoanVitals(loanAmount, interestRate, tenure, extraPayment), [loanAmount, interestRate, tenure, extraPayment]);

  // Sensitivity Analysis: Impact of varying extra payments
  const sensitivityData = useMemo(() => {
    const data = [];
    const baseExtra = extraPayment || 100;
    const steps = [0, baseExtra * 0.5, baseExtra, baseExtra * 1.5, baseExtra * 2, baseExtra * 3, baseExtra * 5];
    
    // Sort and filter unique steps
    const uniqueSteps = Array.from(new Set(steps)).sort((a, b) => a - b);

    for (const step of uniqueSteps) {
      const result = calculateLoanVitals(loanAmount, interestRate, tenure, step);
      data.push({
        extra: `$${Math.round(step)}`,
        interestSaved: Math.round(result.interestSaved),
        monthsSaved: result.monthsSaved,
        label: `+${Math.round(step)}/mo`
      });
    }
    return data;
  }, [loanAmount, interestRate, tenure, extraPayment]);

  return (
    <article className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500 pb-24">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">Loan EMI <span className="text-indigo-600">Calculator</span></h1>
          <p className="text-slate-500 mt-2 max-w-lg font-medium text-lg">Work out the fixed monthly payment (EMI, or equated monthly installment) on a loan, and how much interest and time an extra monthly payment saves.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 w-full md:w-auto relative z-10">
          <section className="bg-slate-900 px-8 py-6 rounded-[2.5rem] text-white">
            <h2 className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-1">Time Saved</h2>
            <p className="text-3xl font-black tracking-tighter">{stats.monthsSaved} <span className="text-sm">Months</span></p>
          </section>
          <section className="bg-indigo-600 px-8 py-6 rounded-[2.5rem] text-white shadow-xl shadow-indigo-100 border border-indigo-500">
            <h2 className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-100 mb-1">Interest Saved</h2>
            <p className="text-3xl font-black tracking-tighter">${Math.round(stats.interestSaved).toLocaleString()}</p>
          </section>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] border-b pb-4">Loan Details</h3>
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-end px-2">
                  <label htmlFor="loanAmount" className="text-[10px] font-black text-slate-900 uppercase">Loan Principal ($)</label>
                  <span className="text-sm font-black text-indigo-600">${loanAmount.toLocaleString()}</span>
                </div>
                <input id="loanAmount" type="range" min="5000" max="1000000" step="5000" value={loanAmount} onChange={e => setLoanAmount(Number(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" aria-label="Loan Principal Amount" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="interestRate" className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Interest Rate (%)</label>
                  <input id="interestRate" type="number" inputMode="decimal" step="0.1" value={interestRate} onChange={e => setInterestRate(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="tenure" className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Term (Yrs)</label>
                  <input id="tenure" type="number" inputMode="decimal" value={tenure} onChange={e => setTenure(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700" />
                </div>
              </div>

              <div className="pt-8 border-t border-slate-50 space-y-4">
                <div className="flex justify-between items-end px-2">
                  <label htmlFor="extraPayment" className="text-[10px] font-black text-emerald-600 uppercase">Extra Monthly Payment ($)</label>
                  <span className="text-sm font-black text-emerald-600">${extraPayment}</span>
                </div>
                <input id="extraPayment" type="range" min="0" max="5000" step="50" value={extraPayment} onChange={e => setExtraPayment(Number(e.target.value))} className="w-full h-1.5 bg-emerald-50 rounded-lg appearance-none cursor-pointer accent-emerald-500" aria-label="Extra Monthly Prepayment" />
              </div>
            </div>
          </section>

        </div>

        <div className="lg:col-span-8 space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <section className="bg-indigo-50 p-8 rounded-[3rem] border border-indigo-100 text-center flex flex-col justify-center">
               <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Standard Monthly EMI</h3>
               <p className="text-3xl font-black text-indigo-700">${Math.round(stats.monthlyEmi).toLocaleString()}</p>
            </section>
            <section className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm text-center flex flex-col justify-center">
               <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Interest (Base)</h3>
               <p className="text-3xl font-black text-slate-900">${Math.round(stats.totalInterestWithoutExtra).toLocaleString()}</p>
            </section>
            <section className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm text-center flex flex-col justify-center">
               <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Payoff Duration</h3>
               <p className="text-3xl font-black text-emerald-600">{stats.monthsWithExtra} <span className="text-xs">Mo.</span></p>
            </section>
          </div>

          <section className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
             <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-xl font-black text-slate-900">Prepayment Sensitivity Analysis</h3>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Impact of monthly extra payment on total cost & time</p>
                </div>
                <span className="text-[9px] font-black text-indigo-400 bg-indigo-50 px-3 py-1 rounded-full">Reducing-Balance Amortization</span>
             </div>
             <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={sensitivityData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="extra" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                    <YAxis yAxisId="left" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                    <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                    <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase'}} />
                    <Bar yAxisId="left" dataKey="interestSaved" name="Interest Saved ($)" fill="#6366f1" radius={[10, 10, 0, 0]} />
                    <Line yAxisId="right" type="monotone" dataKey="monthsSaved" name="Months Saved" stroke="#10b981" strokeWidth={4} dot={{r: 6, fill: '#10b981', strokeWidth: 2, stroke: '#fff'}} />
                  </ComposedChart>
                </ResponsiveContainer>
             </div>
          </section>

          <section className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
             <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8 ml-2">Loan Payoff Trajectory (Balance over Time)</h3>
             <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats.schedule}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} label={{ value: 'Months', position: 'insideBottomRight', offset: -10, fontSize: 8 }} />
                    <YAxis stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                    <Area type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={4} fill="#6366f1" fillOpacity={0.05} />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </section>
        </div>
      </div>

      <section className="mt-20 pt-16 border-t border-slate-200 space-y-10">
        <header className="max-w-3xl">
          <h2 className="text-3xl font-black text-slate-900 leading-tight">How the calculation works</h2>
          <p className="text-slate-500 mt-4 text-lg font-medium leading-relaxed">
            Each month&apos;s interest is the remaining balance times the yearly rate divided by 12. The rest of the payment, plus any
            extra you add, comes off the balance, so next month&apos;s interest is smaller.
          </p>
        </header>

        <div className="overflow-x-auto bg-white rounded-3xl border border-slate-200 p-6">
          <h3 className="text-lg font-black text-slate-900 mb-4">Worked example: $50,000 at 8.5% for 5 years ($1,026 a month)</h3>
          <div className="overflow-x-auto"><table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-300 text-slate-900">
                <th className="py-2 pr-4">Extra per month</th><th className="py-2 pr-4">Paid off in</th><th className="py-2 pr-4">Total interest</th><th className="py-2">Interest saved</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {[0, 100, 200, 500].map((extra) => {
                const x = calculateLoanVitals(50000, 8.5, 5, extra);
                return (
                  <tr key={extra} className="border-b border-slate-100">
                    <td className="py-2 pr-4">${extra}</td>
                    <td className="py-2 pr-4">{x.monthsWithExtra} months</td>
                    <td className="py-2 pr-4">${Math.round(x.totalInterestWithoutExtra - x.interestSaved).toLocaleString('en-US')}</td>
                    <td className="py-2">${Math.round(x.interestSaved).toLocaleString('en-US')}</td>
                  </tr>
                );
              })}
            </tbody>
          </table></div>
        </div>

        <p className="text-slate-600 leading-relaxed font-medium max-w-3xl">
          Before you prepay, check two things with the lender: that there is no prepayment penalty, and that extra money is applied to
          principal rather than held toward the next payment. The calculator assumes both, plus a rate that never changes. It leaves
          out origination fees and late fees.
        </p>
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
          <Link href={toolPath(ToolType.CREDIT_CARD_PAYOFF)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💳 Credit Card Payoff Calculator</h3>
            <p className="text-sm text-slate-600">Compare Avalanche vs Snowball methods to pay off credit card debt faster.</p>
          </Link>
          <Link href={toolPath(ToolType.LOAN_COMPARE)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">⚖️ Loan Comparison Tool</h3>
            <p className="text-sm text-slate-600">Compare two loans side by side, or check a refinance break-even.</p>
          </Link>
          <Link href={toolPath(ToolType.BLOG_DEBT_OR_INVEST)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 Should I Pay Off Debt or Invest?</h3>
            <p className="text-sm text-slate-600">Learn when to prioritize debt payoff vs investing based on interest rates and returns.</p>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="EMI Calculator"
        calculatorUrl="https://quantcurb.com/loan-emi-calculator/"
        faqs={[
          {
            question: "How do I calculate EMI (Equated Monthly Installment)?",
            answer: "EMI = P x R x (1+R)^N / ((1+R)^N - 1), where P is the loan amount, R is the monthly rate (yearly rate / 12) and N is the number of monthly payments. For $50,000 at 8.5% over 5 years, R = 0.0070833 and N = 60, which gives $1,025.83 a month. In the US the same figure is usually just called the monthly loan payment."
          },
          {
            question: "What is the reducing balance method?",
            answer: "Interest is charged each month only on the balance you still owe, not on the original amount. As the balance falls, the interest part of each payment shrinks and the principal part grows. Fixed-rate mortgages, auto loans and personal loans normally work this way, though some lenders count interest daily, which moves the figures slightly."
          },
          {
            question: "How much interest can I save by making extra payments?",
            answer: "On a $50,000 loan at 8.5% for 5 years, an extra $200 a month pays it off in 49 months instead of 60 and cuts total interest from $11,550 to $9,217, a saving of $2,332. The longer the loan and the higher the rate, the bigger the effect. The sensitivity chart above shows the result for several extra amounts on your own loan."
          },
          {
            question: "Should I pay extra on my loan or invest the money?",
            answer: "Paying down a loan saves you exactly its interest rate, with no risk, so an 8.5% loan is a certain 8.5% (less any tax deduction you get for the interest). Investment returns are not certain. Many people first take any employer 401(k) match, then clear high-rate debt, then invest; with a low-rate loan the choice is closer. Our guide on paying off debt or investing works through the numbers."
          },
          {
            question: "What's the difference between EMI and principal payment?",
            answer: "EMI is the whole monthly payment, principal plus interest. The principal part is what reduces the balance. On the $50,000 example, the first $1,026 payment is $354 of interest and $672 of principal. On a long loan the split starts the other way: at 7% for 30 years, more than half of each payment is interest for about the first 20 years."
          },
          {
            question: "Can I reduce my EMI by extending the loan tenure?",
            answer: "Yes, but you pay more in total. For $50,000 at 8.5%, 5 years costs $1,026 a month and $11,550 of interest; 10 years costs $620 a month and $24,391 of interest, which is $12,842 more. Change the Term field to see it for your loan."
          },
          {
            question: "How does prepayment affect my loan?",
            answer: "An extra payment lowers the balance straight away, so less interest builds up every month after that and the loan ends early. The required monthly payment normally stays the same. Some loans carry a prepayment penalty, so check your agreement first."
          },
          {
            question: "What is amortization?",
            answer: "Amortization is paying off a loan in regular installments that each cover that month's interest and some principal. The payoff chart above shows the balance at the end of each year. For a month-by-month table, use our loan comparison tool."
          }
        ]}
      />

    </article>
  );
};

export default EMICalculator;
