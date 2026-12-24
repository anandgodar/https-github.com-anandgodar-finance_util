
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { toolPath } from '../lib/paths';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import CalculatorFAQ from './CalculatorFAQ';
import ToolSources from './ToolSources';
import { ToolType } from '../types';
import { clampNumber } from '../lib/clamp-number';

import ToolTitle from './ToolTitle';
interface Card {
  id: string;
  name: string;
  balance: number;
  rate: number;
  minPayment: number;
}

// #region calc
type Strategy = 'avalanche' | 'snowball';
type PayoffStatus = 'paid' | 'below-minimums' | 'never';
const MAX_MONTHS = 600;

/**
 * Month-by-month payoff with one fixed monthly budget. Each month: add interest
 * (APR / 12), pay every card its minimum, then send whatever is left to the
 * priority card and on down the list. When a card is cleared, its minimum rolls
 * to the next one. No new purchases, fees or rate changes.
 */
const simulatePayoff = (cards: Card[], monthlyBudget: number, strategy: Strategy) => {
  const debts = cards.map((c) => ({
    balance: clampNumber(c.balance, 0, 1e9),
    rate: clampNumber(c.rate, 0, 1000) / 1200,
    min: clampNumber(c.minPayment, 0, 1e9),
  }));
  debts.sort((a, b) => (strategy === 'avalanche' ? b.rate - a.rate : a.balance - b.balance));
  const budget = clampNumber(monthlyBudget, 0, 1e9);
  const total = () => debts.reduce((sum, d) => sum + d.balance, 0);

  const totalDebt = total();
  const schedule = [{ month: 0, balance: Math.round(totalDebt) }];
  let months = 0;
  let totalInterestPaid = 0;
  let status: PayoffStatus = 'paid';

  while (total() > 0) {
    if (months === MAX_MONTHS) {
      status = 'never';
      break;
    }
    let required = 0;
    let interestThisMonth = 0;
    debts.forEach((d) => {
      interestThisMonth += d.balance * d.rate;
      required += Math.min(d.min, d.balance * (1 + d.rate));
    });
    if (budget < required - 0.005) {
      status = 'below-minimums';
      break;
    }
    months++;
    totalInterestPaid += interestThisMonth;
    let left = budget;
    debts.forEach((d) => {
      d.balance *= 1 + d.rate;
      const pay = Math.min(d.min, d.balance);
      d.balance -= pay;
      left -= pay;
    });
    debts.forEach((d) => {
      const pay = Math.min(Math.max(0, left), d.balance);
      d.balance -= pay;
      left -= pay;
      if (d.balance < 0.005) d.balance = 0;
    });
    if (months % 3 === 0 || total() === 0) schedule.push({ month: months, balance: Math.round(total()) });
  }

  return { status, months, totalInterestPaid, totalDebt, schedule };
};

/** Twelve months on a transferred balance versus twelve months at the current rate, balance unchanged. */
const balanceTransfer = (balance: number, rate: number, transferRate: number, feePct: number) => {
  const b = clampNumber(balance, 0, 1e9);
  const fee = b * (clampNumber(feePct, 0, 100) / 100);
  const interestNow = b * (clampNumber(rate, 0, 1000) / 100);
  const interestAfter = (b + fee) * (clampNumber(transferRate, 0, 1000) / 100);
  const interestSaved = interestNow - interestAfter;
  return { fee, interestSaved, net: interestSaved - fee, breakEvenMonths: interestSaved > 0 ? fee / (interestSaved / 12) : null };
};
// #endregion calc

interface CreditCardPayoffProps {
  onNavigate?: (tool: ToolType) => void;
}

const CreditCardPayoff: React.FC<CreditCardPayoffProps> = ({ onNavigate }) => {
  const [cards, setCards] = useState<Card[]>([
    { id: '1', name: 'Example card A', balance: 5200, rate: 24.99, minPayment: 150 },
    { id: '2', name: 'Example store card', balance: 1850, rate: 29.99, minPayment: 60 }
  ]);
  const [targetMonthly, setTargetMonthly] = useState<number>(600);
  const [newCard, setNewCard] = useState({ name: '', balance: '', rate: '', min: '' });
  const [strategy, setStrategy] = useState<Strategy>('avalanche');
  const [balanceTransferRate, setBalanceTransferRate] = useState<number>(0); // For balance transfer calculator
  const [balanceTransferFee, setBalanceTransferFee] = useState<number>(3); // Typical 3-5%

  const addCard = () => {
    if (!newCard.name || !newCard.balance) return;
    const card: Card = {
      id: Date.now().toString(),
      name: newCard.name,
      balance: Number(newCard.balance),
      rate: Number(newCard.rate),
      minPayment: Number(newCard.min)
    };
    setCards([...cards, card]);
    setNewCard({ name: '', balance: '', rate: '', min: '' });
  };

  const removeCard = (id: string) => setCards(cards.filter(c => c.id !== id));

  const { stats, other } = useMemo(() => {
    const otherStrategy: Strategy = strategy === 'avalanche' ? 'snowball' : 'avalanche';
    return {
      stats: cards.length ? simulatePayoff(cards, targetMonthly, strategy) : null,
      other: cards.length ? { name: otherStrategy, ...simulatePayoff(cards, targetMonthly, otherStrategy) } : null,
    };
  }, [cards, targetMonthly, strategy]);

  const duration = (m: number) => (m >= 12 ? `${Math.floor(m / 12)}y ${m % 12}m` : `${m}m`);

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500 pb-24">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <ToolTitle className="text-3xl font-black text-slate-900 leading-tight">Credit Card <span className="text-rose-600">Payoff Calculator</span></ToolTitle>
          <p className="text-slate-500 mt-2 max-w-lg font-medium">See how long several cards take to clear on one monthly budget, and what they cost in interest, paying the highest rate first (avalanche) or the smallest balance first (snowball).</p>
        </div>
        <div className="bg-rose-600 px-8 py-5 rounded-[2.5rem] shadow-2xl text-white">
           <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">Time to Debt-Free</p>
           <p className="text-3xl font-black tracking-tighter">
             {stats?.status === 'paid' && stats.months > 0 ? duration(stats.months) : stats?.status === 'never' ? 'Never at this pace' : '---'}
           </p>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Left: Inputs & Card Manager */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Payoff Budget</h3>
              <div className="flex bg-slate-100 p-1 rounded-xl">
                 <button onClick={() => setStrategy('avalanche')} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${strategy === 'avalanche' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-400'}`}>Avalanche</button>
                 <button onClick={() => setStrategy('snowball')} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${strategy === 'snowball' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-400'}`}>Snowball</button>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-3">Total Monthly Payment ($)</label>
              <input aria-label="Total Monthly Payment ($)" type="number" inputMode="decimal" value={targetMonthly} onChange={e => setTargetMonthly(Number(e.target.value))} className="w-full p-4 bg-slate-50 border-none rounded-2xl font-black text-2xl text-rose-600 focus:ring-2 focus:ring-rose-500" />
              {stats?.status === 'below-minimums' && <p className="mt-2 text-xs font-bold text-rose-500">This budget does not cover the minimum payments, so no payoff time is shown.</p>}
              {stats?.status === 'never' && <p className="mt-2 text-xs font-bold text-rose-500">At this payment the interest keeps the debt going for more than 50 years. Raise the budget.</p>}
            </div>
          </section>

          <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b pb-4">Active Debts ({cards.length})</h3>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {cards.map(card => (
                <div key={card.id} className="p-5 bg-slate-50 rounded-2xl flex justify-between items-center group relative border border-transparent hover:border-rose-100 hover:bg-white transition-all">
                  <div>
                    <h4 className="font-black text-slate-800">{card.name}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">${card.balance.toLocaleString()} • {card.rate}% APR • ${card.minPayment.toLocaleString()} min</p>
                  </div>
                  <button onClick={() => removeCard(card.id)} className="w-8 h-8 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center transition-opacity" aria-label={`Remove ${card.name}`}>×</button>
                </div>
              ))}
            </div>
            
            <div className="pt-6 border-t border-slate-50 space-y-4">
              <input aria-label="Card name" placeholder="Card Name" className="w-full p-3 bg-slate-50 rounded-xl text-sm font-bold border-none" value={newCard.name} onChange={e => setNewCard({...newCard, name: e.target.value})} />
              <div className="grid grid-cols-3 gap-3">
                <input aria-label="Balance ($)" placeholder="Balance" type="number" inputMode="decimal" className="w-full p-3 bg-slate-50 rounded-xl text-sm font-bold border-none" value={newCard.balance} onChange={e => setNewCard({...newCard, balance: e.target.value})} />
                <input aria-label="APR (%)" placeholder="APR %" type="number" inputMode="decimal" className="w-full p-3 bg-slate-50 rounded-xl text-sm font-bold border-none" value={newCard.rate} onChange={e => setNewCard({...newCard, rate: e.target.value})} />
                <input aria-label="Minimum payment ($)" placeholder="Min $" type="number" inputMode="decimal" className="w-full p-3 bg-slate-50 rounded-xl text-sm font-bold border-none" value={newCard.min} onChange={e => setNewCard({...newCard, min: e.target.value})} />
              </div>
              <button onClick={addCard} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-rose-600 transition-colors">Add Card</button>
            </div>
          </section>
        </div>

        {/* Right: Analysis & Charts */}
        <div className="lg:col-span-7 space-y-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-xl relative overflow-hidden flex flex-col justify-center">
               <p className="text-rose-400 text-[10px] font-black uppercase tracking-widest mb-1">Total Interest Paid</p>
               <h3 className="text-4xl font-black text-white">{stats?.status === 'paid' ? `$${Math.round(stats.totalInterestPaid).toLocaleString()}` : '---'}</h3>
               <div className="absolute -right-6 -bottom-6 text-[100px] font-black text-white/5 select-none pointer-events-none tracking-tighter">APR</div>
            </div>
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-center text-center">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Interest This Month</p>
               <h4 className="text-3xl font-black text-slate-900">
                 ${cards.reduce((sum, c) => sum + (c.balance * (c.rate/100)/12), 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
               </h4>
               <p className="text-[9px] font-bold text-rose-500 uppercase mt-2">At today's balances</p>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
             <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">Payoff Trajectory</h4>
             <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats?.schedule || []}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="balance" stroke="#e11d48" strokeWidth={3} fill="#e11d48" fillOpacity={0.1} />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>

          {stats?.status === 'paid' && other?.status === 'paid' && stats.months > 0 && (
            <div className="bg-slate-50 p-8 rounded-[3rem] border border-slate-100">
              <h4 className="text-rose-600 font-black uppercase text-[10px] tracking-widest mb-3">Avalanche vs Snowball on Your Cards</h4>
              <p className="text-slate-700 font-medium leading-relaxed">
                <span className="capitalize">{strategy}</span>: {duration(stats.months)} and ${Math.round(stats.totalInterestPaid).toLocaleString()} of interest.{' '}
                <span className="capitalize">{other.name}</span>: {duration(other.months)} and ${Math.round(other.totalInterestPaid).toLocaleString()} of interest.
              </p>
            </div>
          )}
        </div>
      </div>

      <section className="mt-20 pt-16 border-t border-slate-200 space-y-10">
        <h2 className="text-3xl font-black text-slate-900 leading-tight">How the payoff is worked out</h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900 border-l-4 border-rose-600 pl-6">Each month</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Every card is charged its APR divided by 12, then gets its minimum payment. Whatever is left of your budget goes to the
              priority card. When a card is cleared, its minimum moves to the next one, so the total you pay stays the same until the last bill.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900 border-l-4 border-slate-900 pl-6">Avalanche or snowball</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              Avalanche targets the highest APR and never costs more interest than snowball on the same budget. Snowball targets the
              smallest balance, which closes the first account sooner. If your smallest balance also has the highest rate, the two plans are identical.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-black text-slate-900 border-l-4 border-indigo-600 pl-6">What it leaves out</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              New purchases, late fees, annual fees and rate changes. Many issuers charge interest daily rather than monthly, so a real
              bill can run slightly higher. Minimums stay at the figure you enter; on a real card they usually fall as the balance falls.
            </p>
          </div>
        </div>

        <div className="bg-rose-50 p-10 rounded-[3rem] border border-rose-100 space-y-3">
          <h3 className="text-2xl font-black text-slate-900">What a typical APR costs</h3>
          <p className="text-slate-600 font-medium">
            In the third quarter of 2026, card accounts that were charged interest paid an average of 22.36%, according to the Federal
            Reserve. At that rate a $10,000 balance that never shrinks costs about $186 a month, or $2,236 a year.
          </p>
        </div>
      </section>

      {/* Balance Transfer Calculator Section */}
      {cards.length > 0 && (
        <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
          <h2 className="text-2xl font-black text-slate-900 mb-2">Balance Transfer Calculator</h2>
          <p className="text-sm text-slate-600 mb-6">
            Compares 12 months of interest at the current rate with 12 months at the transfer rate, with the balance unchanged and the fee added to it.
            If the promotional rate lasts less than 12 months, the saving is smaller.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-widest mb-2">Transfer Rate (APR %)</label>
              <input aria-label="Transfer Rate (APR %)" 
                type="number" inputMode="decimal" 
                step="0.1"
                value={balanceTransferRate} 
                onChange={(e) => setBalanceTransferRate(Number(e.target.value))} 
                className="w-full p-4 bg-white border border-slate-200 rounded-xl font-bold" 
                placeholder="0"
              />
              <p className="text-xs text-slate-500 mt-1">Enter 0 for 0% promotional APR</p>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-widest mb-2">Transfer Fee (%)</label>
              <input aria-label="Transfer Fee (%)" 
                type="number" inputMode="decimal" 
                step="0.1"
                value={balanceTransferFee} 
                onChange={(e) => setBalanceTransferFee(Number(e.target.value))} 
                className="w-full p-4 bg-white border border-slate-200 rounded-xl font-bold" 
                placeholder="3"
              />
              <p className="text-xs text-slate-500 mt-1">Typically 3-5% of transferred amount</p>
            </div>
          </div>
          {balanceTransferRate >= 0 && cards.length > 0 && (
            <div className="mt-6 bg-white rounded-2xl p-6 border border-indigo-200">
              {cards.map(card => {
                const t = balanceTransfer(card.balance, card.rate, balanceTransferRate, balanceTransferFee);
                return (
                  <div key={card.id} className="mb-4 pb-4 border-b border-slate-100 last:border-0">
                    <h4 className="font-bold text-slate-900 mb-2">{card.name}</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-600">Transfer Fee</p>
                        <p className="font-bold text-slate-900">${Math.round(t.fee).toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-slate-600">Interest Saved in 12 Months</p>
                        <p className="font-bold text-slate-900">{t.interestSaved < 0 ? '-' : ''}${Math.round(Math.abs(t.interestSaved)).toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-slate-600">Months to Recover the Fee</p>
                        <p className="font-bold text-slate-900">{t.breakEvenMonths === null ? 'Never' : t.breakEvenMonths.toFixed(1)}</p>
                      </div>
                      <div>
                        <p className="text-slate-600">Net After Fee</p>
                        <p className={`font-bold ${t.net > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                          {t.net < 0 ? '-' : ''}${Math.round(Math.abs(t.net)).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href={toolPath(ToolType.BLOG_DEBT_OR_INVEST)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 Should I Pay Off Debt or Invest?</h3>
            <p className="text-sm text-slate-600">Learn when to prioritize debt payoff vs investing based on interest rates and returns.</p>
          </Link>
          <Link href={toolPath(ToolType.EMI_CALC)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💳 Loan EMI Calculator</h3>
            <p className="text-sm text-slate-600">Calculate loan payments and see how extra payments save interest.</p>
          </Link>
          <Link href={toolPath(ToolType.LOAN_COMPARE)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">⚖️ Loan Comparison Tool</h3>
            <p className="text-sm text-slate-600">Compare two loans, or check a refinance break-even.</p>
          </Link>
          <Link href={toolPath(ToolType.INVESTMENT_CALC)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📈 Investment Calculator</h3>
            <p className="text-sm text-slate-600">See what the same monthly amount could grow to once the cards are clear.</p>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="Credit Card Payoff Calculator"
        calculatorUrl="https://quantcurb.com/credit-card-debt-strategist/"
        faqs={[
          {
            question: "What's the difference between Avalanche and Snowball debt payoff methods?",
            answer: "Both pay every minimum and put the spare money on one card at a time. Avalanche picks the card with the highest APR, which gives the lowest total interest. Snowball picks the card with the smallest balance, which clears an account sooner. The calculator shows months and interest for both on your own cards."
          },
          {
            question: "How do I calculate how long it will take to pay off my credit cards?",
            answer: "For one card with a fixed payment: months = -log(1 - balance x r / payment) / log(1 + r), where r is APR / 12. A $5,000 balance at 25% with $150 a month takes 58 months. With several cards there is no single formula, so the calculator runs the balances month by month."
          },
          {
            question: "Should I do a balance transfer to pay off credit card debt?",
            answer: "It helps when the interest you avoid is more than the fee and you can clear the balance before the promotional rate ends. Moving $5,000 from 25% to 0% with a 3% fee costs $150 and avoids about $104 of interest a month, so the fee is recovered in under two months. To finish inside a 15-month offer you would need to pay about $343 a month. Check what rate applies afterwards."
          },
          {
            question: "How much should I pay toward credit card debt each month?",
            answer: "As much as you can after essentials and a small cash buffer, because the effect is large. On $5,000 at 25%, $150 a month takes 58 months and costs $3,625 of interest; $300 a month takes 21 months and costs $1,206. Change the monthly budget above to see your own figures."
          },
          {
            question: "What happens if I only make minimum payments?",
            answer: "Real minimums usually shrink as the balance falls, which stretches the payoff out for years. Even if you keep paying a flat $150 on a $5,000 balance at 25%, it takes 58 months and about $3,625 of interest. Your card statement must also show how long payoff takes if you pay only the minimum."
          },
          {
            question: "Can I negotiate my credit card interest rate?",
            answer: "You can ask; the issuer does not have to agree. Call, mention your payment history and any lower offers you have, and ask about hardship programs if you are struggling. On a $5,000 balance, a rate 3 points lower saves about $150 a year in interest."
          },
          {
            question: "Should I pay off credit cards or invest?",
            answer: "Paying off a card saves its APR for certain. At 22% that is well above the 9.9% a year that US large-company stocks returned on average from 1928 to 2024, and stock returns are not guaranteed. The usual exception is an employer 401(k) match, which is worth taking first."
          },
          {
            question: "How does credit card interest work?",
            answer: "Many issuers calculate it daily: the APR divided by 365, applied to your average daily balance. If you pay the full statement balance by the due date and have a grace period, purchases cost no interest. Once you carry a balance, paying earlier in the month lowers the charge. This calculator uses APR / 12 once a month, which is close but slightly lower."
          }
        ]}
      />

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'Federal Reserve G.19 Consumer Credit, December 7, 2026: average card rates', url: 'https://www.federalreserve.gov/releases/g19/current/' },
          { label: 'CFPB: How does my credit card company calculate the amount of interest I owe?', url: 'https://www.consumerfinance.gov/ask-cfpb/how-does-my-credit-card-company-calculate-the-amount-of-interest-i-owe-en-51/' },
          { label: 'Aswath Damodaran, NYU Stern: historical returns on stocks, bonds and bills, 1928-2024', url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html' },
        ]}
      />
    </div>
  );
};

export default CreditCardPayoff;
