
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { toolPath } from '../lib/paths';
import { Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import CalculatorFAQ from './CalculatorFAQ';
import { ToolType } from '../types';

import ToolTitle from './ToolTitle';
import { ESTIMATED_TAX_2026, computeEstimatedTax } from '../lib/estimated-tax-2026';
import { SOURCED_STATES, getSourcedStateTax } from '../lib/state-tax-2026';
import { computeSourcedStateTax } from '../lib/paycheck-engine';
type FilingStatus = 'single' | 'married' | 'hoh';
type SafeHarborMethod = 'prior_year' | 'current_year';

// Federal rules (2026 brackets, standard deduction, SE tax, QBI, safe harbors,
// due dates) live in lib/estimated-tax-2026.ts, sourced there, so this island
// and the server-rendered page prose compute the same numbers. State figures
// come from the sourced 2026 state tables in lib/state-tax-2026.
const QUARTERLY_DEADLINES = ESTIMATED_TAX_2026.dueDates.map((d) => ({ quarter: d.quarter, period: d.period, deadline: d.due, iso: d.iso }));
const STATE_OPTIONS = [...SOURCED_STATES].sort((x, y) => x.code.localeCompare(y.code));

interface QuarterlyTaxCalculatorProps {
  onNavigate?: (tool: ToolType) => void;
  initialState?: string;
}

const QuarterlyTaxCalculator: React.FC<QuarterlyTaxCalculatorProps> = ({ onNavigate, initialState }) => {
  const [selfEmploymentIncome, setSelfEmploymentIncome] = useState<number>(120000);
  const [w2Income, setW2Income] = useState<number>(0);
  const [withholding, setWithholding] = useState<number>(0);
  const [paymentsMade, setPaymentsMade] = useState<number>(0);
  const [priorYearTax, setPriorYearTax] = useState<number>(22000);
  const [priorYearAGI, setPriorYearAGI] = useState<number>(100000);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>('single');
  const [stateCode, setStateCode] = useState<string>(initialState || 'CA');
  const [businessExpenses, setBusinessExpenses] = useState<number>(12000);
  const [safeHarborMethod, setSafeHarborMethod] = useState<SafeHarborMethod>('prior_year');

  const calculations = useMemo(() => {
    const r = computeEstimatedTax({
      selfEmploymentIncome,
      businessExpenses,
      w2Income,
      withholding,
      priorYearTax,
      priorYearAgi: priorYearAGI,
      filingStatus,
    });

    // State income tax, shown separately: states run their own estimated-tax
    // rules and due dates, so it is NOT part of the federal payments below.
    // The sourced tables model wage tax; applied to AGI here as a rough guide.
    const spec = getSourcedStateTax(stateCode);
    const stateTax = spec ? computeSourcedStateTax(spec, r.agi, w2Income, filingStatus, r.incomeTax).tax : 0;

    const chosenTarget = safeHarborMethod === 'prior_year' ? r.priorYearTarget : r.currentYearTarget;
    const quarterlyPayment = r.belowMinimum ? 0 : Math.max(0, chosenTarget - Math.max(0, withholding || 0)) / 4;

    // Still owed for the year: required annual payment less withholding (r.estimatedPaymentsNeeded) less payments made.
    const stillOwed = r.belowMinimum ? 0 : Math.max(0, r.estimatedPaymentsNeeded - Math.max(0, paymentsMade || 0));

    return {
      ...r,
      stillOwed,
      netSEIncome: r.netProfit,
      federalTax: r.incomeTax,
      stateTax,
      stateName: spec?.name ?? stateCode,
      priorYearSafeHarbor: r.priorYearTarget,
      currentYearSafeHarbor: r.currentYearTarget,
      recommendedSafeHarbor: r.requiredAnnual,
      quarterlyPayment,
      effectiveTaxRate: r.agi > 0 ? (r.totalTax / r.agi) * 100 : 0,
      isHighEarner: r.priorYearPct > 1,
    };
  }, [selfEmploymentIncome, w2Income, withholding, paymentsMade, priorYearTax, priorYearAGI, filingStatus, stateCode, businessExpenses, safeHarborMethod]);

  const usd = (n: number) => `$${Math.round(n).toLocaleString()}`;

  const taxBreakdownData = [
    { name: 'Federal Income Tax', value: calculations.federalTax, color: '#4f46e5' },
    { name: 'Self-Employment Tax', value: calculations.seTax, color: '#f59e0b' },
    { name: 'State Tax', value: calculations.stateTax, color: '#10b981' }
  ].filter(item => item.value > 0);

  // Generate .ics calendar file for quarterly payments
  const downloadCalendar = () => {
    const events = QUARTERLY_DEADLINES.map((q) => {
      const amount = calculations.quarterlyPayment;

      // All-day event: ICS wants YYYYMMDD, and each deadline already carries
      // its own year (Q4 falls in January of the following year).
      const dateStr = q.iso.replace(/-/g, '');

      return `BEGIN:VEVENT
UID:quarterly-tax-${q.quarter}-${Date.now()}@quantcurb.com
DTSTAMP:${dateStr}T120000Z
DTSTART;VALUE=DATE:${dateStr}
SUMMARY:Quarterly Tax Payment ${q.quarter} - $${amount.toFixed(2)}
DESCRIPTION:Pay ${q.quarter} estimated tax for ${q.period}. Amount: $${amount.toFixed(2)}${q.quarter === 'Q4' ? `. If you missed earlier payments, the total still to pay for 2026 is $${calculations.stillOwed.toFixed(2)}` : ''}\\n\\nPay online at: https://www.irs.gov/payments\\n\\nCalculated using ${safeHarborMethod === 'prior_year' ? 'Prior Year Safe Harbor' : 'Current Year Safe Harbor'} method.
LOCATION:IRS Direct Pay (www.irs.gov/payments)
STATUS:CONFIRMED
BEGIN:VALARM
TRIGGER:-P7D
ACTION:DISPLAY
DESCRIPTION:Quarterly tax payment due in 7 days
END:VALARM
END:VEVENT`;
    }).join('\n');

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//QuantCurb//Quarterly Tax Calculator//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:Quarterly Estimated Taxes 2026
X-WR-TIMEZONE:America/New_York
X-WR-CALDESC:Quarterly estimated tax payment schedule with safe harbor amounts
${events}
END:VCALENDAR
`.replace(/\n/g, '\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `quarterly-taxes-2026-${safeHarborMethod}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 pb-24">
      <header>
        <ToolTitle className="text-3xl font-black text-slate-900">
          Quarterly Tax <span className="text-indigo-600">Calculator 2026</span>
        </ToolTitle>
        <p className="text-slate-500 mt-2 max-w-3xl font-medium">
          Federal estimated tax payments (IRS Form 1040-ES) for tax year 2026, using the 2026 brackets and standard deduction, self-employment tax and the safe harbor rules.
          With these inputs: <strong>{usd(calculations.quarterlyPayment)}</strong> per quarter if paid in four equal parts, and <strong>{usd(calculations.stillOwed)}</strong> still to pay for 2026 by January 15, 2027.
        </p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Input Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b pb-4">
              Income Estimation
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Self-Employment Income (Annual)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl">$</span>
                <input aria-label="Self-Employment Income (Annual)"
                  type="number" inputMode="decimal"
                  min="0"
                  step="1000"
                  value={selfEmploymentIncome}
                  onChange={(e) => setSelfEmploymentIncome(Number(e.target.value))}
                  className="w-full pl-10 p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">Freelance, 1099, business income</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                W-2 Income (Annual)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl">$</span>
                <input aria-label="W-2 Income (Annual)"
                  type="number" inputMode="decimal"
                  min="0"
                  step="1000"
                  value={w2Income}
                  onChange={(e) => setW2Income(Number(e.target.value))}
                  className="w-full pl-10 p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">Employment income with withholding</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Federal Tax Withheld (Annual)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl">$</span>
                <input aria-label="Federal Tax Withheld (Annual)"
                  type="number" inputMode="decimal"
                  min="0"
                  step="500"
                  value={withholding}
                  onChange={(e) => setWithholding(Number(e.target.value))}
                  className="w-full pl-10 p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">Federal income tax withheld from W-2 pay for 2026; it counts toward the safe harbor</p>
            </div>

            <div>
              <label htmlFor="payments-made" className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Estimated payments already made for 2026 ($)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl">$</span>
                <input id="payments-made"
                  type="number" inputMode="decimal"
                  min="0"
                  step="500"
                  value={paymentsMade}
                  onChange={(e) => setPaymentsMade(Number(e.target.value))}
                  className="w-full pl-10 p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">The total of your 2026 federal payments so far; leave 0 if you have paid none</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Business Expenses (Annual)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl">$</span>
                <input aria-label="Business Expenses (Annual)"
                  type="number" inputMode="decimal"
                  min="0"
                  step="1000"
                  value={businessExpenses}
                  onChange={(e) => setBusinessExpenses(Number(e.target.value))}
                  className="w-full pl-10 p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">Deductible Schedule C expenses</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                  Filing Status
                </label>
                <select aria-label="Filing Status"
                  value={filingStatus}
                  onChange={(e) => setFilingStatus(e.target.value as FilingStatus)}
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="single">Single</option>
                  <option value="married">Married</option>
                  <option value="hoh">Head of HH</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                  State
                </label>
                <select aria-label="State"
                  value={stateCode}
                  onChange={(e) => setStateCode(e.target.value)}
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500"
                >
                  {STATE_OPTIONS.map((st) => (
                    <option key={st.code} value={st.code}>{st.code}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 shadow-sm space-y-6">
            <h3 className="text-sm font-black text-indigo-900 uppercase tracking-widest border-b border-indigo-200 pb-4">
              Safe Harbor Method
            </h3>

            <div>
              <label className="block text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">
                Prior Year Tax Liability
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400 font-bold text-xl">$</span>
                <input aria-label="Prior Year Tax Liability"
                  type="number" inputMode="decimal"
                  min="0"
                  step="1000"
                  value={priorYearTax}
                  onChange={(e) => setPriorYearTax(Number(e.target.value))}
                  className="w-full pl-10 p-4 bg-white border-none rounded-2xl font-black text-xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <p className="text-xs text-indigo-500 mt-2">From 2025 tax return (Line 24)</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">
                Prior Year AGI
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400 font-bold text-xl">$</span>
                <input aria-label="Prior Year AGI"
                  type="number" inputMode="decimal"
                  min="0"
                  step="1000"
                  value={priorYearAGI}
                  onChange={(e) => setPriorYearAGI(Number(e.target.value))}
                  className="w-full pl-10 p-4 bg-white border-none rounded-2xl font-black text-xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <p className="text-xs text-indigo-500 mt-2">Determines 100% vs 110% rule</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">
                Payment Strategy
              </label>
              <div className="space-y-2">
                <label className="flex items-center p-3 bg-white rounded-xl cursor-pointer hover:bg-indigo-50 transition">
                  <input
                    type="radio"
                    value="prior_year"
                    checked={safeHarborMethod === 'prior_year'}
                    onChange={(e) => setSafeHarborMethod(e.target.value as SafeHarborMethod)}
                    className="mr-3"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-700">Prior Year Safe Harbor</p>
                    <p className="text-xs text-slate-500">
                      {calculations.isHighEarner ? '110%' : '100%'} of 2025 tax
                    </p>
                  </div>
                </label>
                <label className="flex items-center p-3 bg-white rounded-xl cursor-pointer hover:bg-indigo-50 transition">
                  <input
                    type="radio"
                    value="current_year"
                    checked={safeHarborMethod === 'current_year'}
                    onChange={(e) => setSafeHarborMethod(e.target.value as SafeHarborMethod)}
                    className="mr-3"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-700">Current Year Safe Harbor</p>
                    <p className="text-xs text-slate-500">90% of 2026 estimated tax</p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quarterly Payment Card */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-[2.5rem] p-10 text-white relative shadow-2xl overflow-hidden">
            <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-2">
              {calculations.belowMinimum ? 'No Estimated Payments Required' : 'Quarterly Payment (Each)'}
            </p>
            <h3 className="text-6xl font-black tracking-tighter mb-4">
              {usd(calculations.quarterlyPayment)}
            </h3>
            <div className="flex gap-8 text-sm">
              <div>
                <p className="text-indigo-200 text-xs uppercase">Annual Total</p>
                <p className="text-2xl font-black">{usd(calculations.quarterlyPayment * 4)}</p>
              </div>
              <div>
                <p className="text-indigo-200 text-xs uppercase">Federal Effective Rate</p>
                <p className="text-2xl font-black">{calculations.effectiveTaxRate.toFixed(1)}%</p>
              </div>
            </div>
            <div className="absolute -right-10 -bottom-10 text-[180px] text-white/5 font-black">1040-ES</div>
          </div>

          {/* Still owed by the last due date */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-2">
              Still to Pay by January 15, 2027
            </h4>
            <p className="text-4xl font-black text-slate-900">{usd(calculations.stillOwed)}</p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              {calculations.belowMinimum
                ? 'You expect to owe under $1,000 after withholding, so no estimated payments are required.'
                : `Required annual payment ${usd(calculations.recommendedSafeHarbor)} (the smaller safe harbor), minus ${usd(Math.max(0, withholding || 0))} withheld and ${usd(Math.max(0, paymentsMade || 0))} already paid.`}
            </p>
            {!calculations.belowMinimum && (
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                If you missed or underpaid the April, June or September installment, you may still owe an underpayment charge for the days it was late, even if you pay this amount in January.
              </p>
            )}
          </div>

          {/* Payment Schedule */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">
                2026 Schedule, Four Equal Payments
              </h4>
              <button
                onClick={downloadCalendar}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95"
              >
                <span>📅</span>
                Download Calendar
              </button>
            </div>
            <div className="space-y-4">
              {QUARTERLY_DEADLINES.map((deadline, idx) => (
                <div key={deadline.quarter} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-indigo-50 transition">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-indigo-600 text-white rounded-xl flex items-center justify-center">
                      <p className="text-2xl font-black">{deadline.quarter}</p>
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900">{deadline.period}</p>
                      <p className="text-xs text-slate-500">Due: <strong>{deadline.deadline}</strong></p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-slate-900">
                      {usd(calculations.quarterlyPayment)}
                    </p>
                    <p className="text-xs text-slate-400">Payment {idx + 1} of 4</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-green-50 rounded-2xl border border-green-200">
              <p className="text-xs text-green-800 leading-relaxed">
                The download is a calendar file (.ics) for Apple, Google or Outlook calendars, with a reminder seven days before each date. It includes 2026 dates that have already passed.
              </p>
            </div>
          </div>

          {/* Tax Breakdown Chart */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">
              Tax Breakdown
            </h4>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={taxBreakdownData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {taxBreakdownData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                  <p className="text-xs font-bold text-indigo-600 uppercase mb-1">Federal Income Tax</p>
                  <p className="text-2xl font-black text-slate-900">{usd(calculations.federalTax)}</p>
                  <p className="text-xs text-slate-500 mt-1">After the {usd(calculations.standardDeduction)} standard deduction{calculations.qbiApplied ? ` and a ${usd(calculations.qbiDeduction)} QBI deduction` : ' (QBI deduction not applied above the 2026 threshold)'}</p>
                </div>
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                  <p className="text-xs font-bold text-amber-600 uppercase mb-1">Self-Employment Tax</p>
                  <p className="text-2xl font-black text-slate-900">{usd(calculations.seTax)}</p>
                  <p className="text-xs text-slate-500 mt-1">15.3% of 92.35% of net profit; the 12.4% part stops at $184,500 minus W-2 wages{calculations.additionalMedicare > 0 ? ` (+${usd(calculations.additionalMedicare)} Additional Medicare Tax)` : ''}</p>
                </div>
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <p className="text-xs font-bold text-emerald-600 uppercase mb-1">{calculations.stateName} Income Tax (separate)</p>
                  <p className="text-2xl font-black text-slate-900">{usd(calculations.stateTax)}</p>
                  <p className="text-xs text-slate-500 mt-1">Rough guide from our sourced 2026 state tables, treating income like wages. Not included in the federal payments: states set their own estimated-tax rules and due dates.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Safe Harbor Strategy Section */}
          <div className="bg-gradient-to-br from-indigo-900 to-purple-900 p-8 rounded-3xl shadow-2xl border border-indigo-800">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">🛡️</span>
              <div>
                <h4 className="text-lg font-black text-white uppercase tracking-wider">Safe Harbors</h4>
                <p className="text-xs text-indigo-300">Two ways to avoid the underpayment penalty</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/20">
                <p className="text-xs font-black text-indigo-300 uppercase tracking-widest mb-2">
                  Prior Year Safe Harbor
                </p>
                <p className="text-3xl font-black text-white">
                  {usd(calculations.priorYearSafeHarbor)}
                </p>
                <p className="text-xs text-indigo-200 mt-2">
                  {calculations.isHighEarner ? '110%' : '100%'} of 2025 tax
                </p>
                <p className="text-[10px] text-indigo-300 mt-1">
                  {calculations.isHighEarner && '2025 AGI over $150,000'}
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/20">
                <p className="text-xs font-black text-purple-300 uppercase tracking-widest mb-2">
                  Current Year Safe Harbor
                </p>
                <p className="text-3xl font-black text-white">
                  {usd(calculations.currentYearSafeHarbor)}
                </p>
                <p className="text-xs text-purple-200 mt-2">90% of 2026 estimated</p>
                <p className="text-[10px] text-purple-300 mt-1">Requires accurate income forecast</p>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 rounded-2xl border-2 border-green-400 shadow-xl">
                <p className="text-xs font-black text-green-50 uppercase tracking-widest mb-2">
                  ✓ Required Annual Payment
                </p>
                <p className="text-3xl font-black text-white">
                  {usd(calculations.recommendedSafeHarbor)}
                </p>
                <p className="text-xs text-green-50 font-bold mt-2">Minimum to avoid penalties</p>
                <p className="text-[10px] text-green-100 mt-1">
                  {calculations.belowMinimum ? 'Under $1,000 owed after withholding: no estimates required' : `${usd(calculations.estimatedPaymentsNeeded / 4)} per quarter after ${usd(Math.max(0, withholding || 0))} withholding`}
                </p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur p-6 rounded-2xl border border-white/10">
              <h5 className="text-sm font-black text-white mb-3 flex items-center gap-2">
                Which one to use
              </h5>
              <div className="space-y-2 text-sm text-indigo-100 leading-relaxed">
                <p>
                  <strong className="text-white">What they do:</strong> The IRS won't charge underpayment penalties if you pay at least one of these amounts, even if you ultimately owe more at tax time.
                </p>
                <p>
                  <strong className="text-white">Prior year:</strong> The amount is known from your 2025 return, so it works well when income is rising or hard to predict.
                </p>
                <p>
                  <strong className="text-white">Current year:</strong> Lower if your income fell in 2026, but if you guess too low you miss the 90% mark and owe a penalty on the shortfall.
                </p>
                <p className="text-xs text-green-300 bg-green-900/30 p-3 rounded-lg mt-3">
                  If you pay only the prior-year safe harbor in a year your income rose, set the difference aside in savings until April: the safe harbor removes the penalty, not the tax, and the balance is due with your return.
                </p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-white/5 border border-white/10 rounded-2xl">
              <p className="text-xs text-indigo-100">
                <strong className="text-white">If you miss the safe harbor:</strong> the penalty (Form 2210) is interest on each installment&apos;s shortfall for the days it is late, at the IRS underpayment rate: {ESTIMATED_TAX_2026.underpaymentRatesText}.
                Your expected 2026 balance after withholding is {usd(Math.max(0, calculations.totalTax - Math.max(0, withholding || 0)))}{calculations.belowMinimum ? ', under the $1,000 level at which estimated payments are required.' : '.'}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Explainer */}
      <section className="mt-16 pt-12 border-t border-slate-200 space-y-12">
        <header className="max-w-3xl">
          <h3 className="text-xs font-black text-indigo-500 uppercase tracking-widest mb-4">
            Understanding Estimated Taxes
          </h3>
          <h2 className="text-4xl font-black text-slate-900 leading-tight">
            How <span className="text-indigo-600">Form 1040-ES</span> payments work
          </h2>
          <p className="text-slate-500 mt-4 text-lg font-medium leading-relaxed">
            Estimated payments are how you pay tax on income with no withholding: freelance profit, rent, investments. They are required if you expect to owe $1,000 or more after withholding.
            The penalty for paying too little is interest on each late or short installment; meeting a safe harbor avoids it.
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="space-y-4">
            <h4 className="text-xl font-black text-slate-900 border-l-4 border-indigo-600 pl-6">
              Safe Harbor Rules
            </h4>
            <div className="text-slate-600 text-sm leading-relaxed font-medium space-y-3">
              <p><strong>100% Prior Year Rule:</strong> Pay 100% of the tax on your 2025 return (110% if 2025 AGI was over $150,000, or $75,000 married filing separately). The 2025 return must cover 12 months.</p>
              <p><strong>90% Current Year Rule:</strong> Pay 90% of current year's estimated tax liability.</p>
              <p><strong>No Penalty:</strong> If each installment meets either test on time, there is no underpayment penalty even if you owe more in April. The same is true if you had no tax liability for 2025 (a full 12-month year, as a U.S. citizen or resident).</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xl font-black text-slate-900 border-l-4 border-purple-600 pl-6">
              Payment Deadlines 2026
            </h4>
            <div className="text-slate-600 text-sm leading-relaxed font-medium space-y-3">
              <p><strong>Q1:</strong> April 15, 2026 (Jan-Mar income)</p>
              <p><strong>Q2:</strong> June 15, 2026 (Apr-May income)</p>
              <p><strong>Q3:</strong> September 15, 2026 (Jun-Aug income)</p>
              <p><strong>Q4:</strong> January 15, 2027 (Sep-Dec income); not needed if you file and pay in full by February 1, 2027</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xl font-black text-slate-900 border-l-4 border-emerald-600 pl-6">
              Who Must Pay?
            </h4>
            <div className="text-slate-600 text-sm leading-relaxed font-medium space-y-3">
              <p><strong>Freelancers & 1099 contractors</strong> - No withholding on payments received.</p>
              <p><strong>Self-employed business owners</strong> - Schedule C, LLC, sole proprietor income.</p>
              <p><strong>Gig workers</strong> - Uber, DoorDash, Airbnb, Etsy sellers.</p>
              <p><strong>Investment income earners</strong> - Significant dividends, capital gains, rental income.</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-8">
            Common Scenarios
          </h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <p className="text-xs font-black text-indigo-600 uppercase mb-2">New Freelancer</p>
              <p className="text-sm font-bold text-slate-800">First year 1099</p>
              <p className="text-xs text-slate-500 mt-2">Last year&apos;s W-2 tax still counts: 100% of the total tax on your 2025 return is a safe harbor even if this is your first year freelancing.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <p className="text-xs font-black text-indigo-600 uppercase mb-2">Variable Income</p>
              <p className="text-sm font-bold text-slate-800">Fluctuating monthly</p>
              <p className="text-xs text-slate-500 mt-2">The annualized income method (Form 2210, Schedule AI) matches each installment to what you had earned by then.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <p className="text-xs font-black text-rose-600 uppercase mb-2">High Growth Year</p>
              <p className="text-sm font-bold text-slate-800">Income doubled</p>
              <p className="text-xs text-slate-500 mt-2">Pay the prior-year amount and save the rest for April, when the balance is due.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <p className="text-xs font-black text-emerald-600 uppercase mb-2">Side Hustle</p>
              <p className="text-sm font-bold text-slate-800">W-2 + 1099 income</p>
              <p className="text-xs text-slate-500 mt-2">Raise W-4 withholding at the job or make quarterly payments; both count toward the safe harbor.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Metadata Section */}
      <section className="grid md:grid-cols-2 gap-12 pt-12 border-t border-slate-100">
        <div className="space-y-4">
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">How it works</h4>
          <p className="text-sm text-slate-500 leading-relaxed font-medium">
            We estimate your 2026 federal tax (income tax after the standard deduction and, below the 2026 threshold, the 20% QBI deduction, plus self-employment tax), then apply the safe harbors:
            <strong>100%/110% of 2025 tax</strong> vs <strong>90% of 2026 tax</strong>, less withholding, split into four payments. The January figure uses the smaller of the two and also subtracts what you have already paid. Credits (such as the Child Tax Credit) are not modeled; subtract them yourself.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Related Tools</h4>
          <ul className="text-sm text-slate-500 space-y-2 font-medium">
            <li>• <a href="/freelance-profit-hub/" className="font-bold text-indigo-600 hover:underline">1099 Tax Calculator</a>: take-home pay from freelance revenue</li>
            <li>• <a href="/aca-health-insurance-subsidy-calculator/" className="font-bold text-indigo-600 hover:underline">ACA Subsidy Calculator</a>: marketplace credit at your income</li>
            <li>• <a href="/child-tax-credit-calculator/" className="font-bold text-indigo-600 hover:underline">Child Tax Credit Calculator</a>: a credit to subtract from the tax here</li>
          </ul>
        </div>
      </section>


      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href={toolPath(ToolType.BLOG_QUARTERLY_TAX)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 Quarterly Estimated Taxes Guide 2026</h3>
            <p className="text-sm text-slate-600">Deadlines, the safe harbors and how the penalty is figured.</p>
          </Link>
          <Link href={toolPath(ToolType.FREELANCE_PROFIT)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💼 Freelance Hub</h3>
            <p className="text-sm text-slate-600">Take-home pay, real hourly rate and W-2 equivalent for freelancers.</p>
          </Link>
          <Link href={toolPath(ToolType.BLOG_SE_TAX)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 Self-Employment Tax Guide 2026</h3>
            <p className="text-sm text-slate-600">How the 15.3% rate, the wage base and the half deduction work.</p>
          </Link>
          <Link href={toolPath(ToolType.BLOG_HOME_OFFICE)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 Home Office Deduction 2026</h3>
            <p className="text-sm text-slate-600">Simplified and regular methods compared, with who qualifies.</p>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="Quarterly Tax Calculator"
        calculatorUrl="https://quantcurb.com/quarterly-estimated-tax-calculator/"
        faqs={[
          {
            question: "Who needs to pay quarterly estimated taxes?",
            answer: "You need to pay quarterly estimated taxes if you're self-employed, a freelancer, or have income not subject to withholding (like rental income, dividends, or capital gains). Generally, if you expect to owe $1,000 or more in taxes for the year after subtracting withholding and credits, you must pay quarterly."
          },
          {
            question: "What are quarterly tax payment deadlines?",
            answer: "Quarterly estimated tax deadlines are: Q1 (Jan-Mar): April 15, Q2 (Apr-May): June 15, Q3 (Jun-Aug): September 15, Q4 (Sep-Dec): January 15 of the following year. If a deadline falls on a weekend or legal holiday, it moves to the next business day. For 2026 the dates are April 15, June 15 and September 15, 2026 and January 15, 2027 (IRS 2026 Form 1040-ES)."
          },
          {
            question: "What is the safe harbor rule for quarterly taxes?",
            answer: "Safe harbor rules let you avoid underpayment penalties if you pay either: 1) 100% of last year's tax (110% if last year's AGI was over $150,000), or 2) 90% of this year's tax, counting withholding toward either. The prior year amount is easier to use because it is already known. The calculator shows both."
          },
          {
            question: "How do I calculate quarterly estimated tax payments?",
            answer: "Estimate your federal tax for the year (income tax plus self-employment tax, minus credits), take the smaller of 90% of it or 100%/110% of last year's tax, subtract expected withholding, and divide by 4. For example, a $20,000 safe-harbor target with no withholding means $5,000 per quarter. State estimated tax is figured separately under your state's rules."
          },
          {
            question: "What happens if I miss a quarterly tax payment?",
            answer: `Missing quarterly payments results in underpayment penalties. The penalty is interest on the amount each installment was short, for the number of days it was late, at the IRS underpayment rate (${ESTIMATED_TAX_2026.underpaymentRatesText}). Paying a late installment as soon as possible stops the clock for that installment.`
          },
          {
            question: "Do I need to pay quarterly taxes if I have a W-2 job?",
            answer: "If you have a W-2 job with withholding, you may not need quarterly payments if your withholding covers your tax liability. However, if you also have self-employment income, you may need to pay quarterly on that income. Enter your W-2 pay and withholding above and the calculator counts both."
          },
          {
            question: "What is self-employment tax?",
            answer: "Self-employment tax is 15.3% (12.4% Social Security + 2.9% Medicare) on 92.35% of net self-employment profit; the 12.4% part stops at the 2026 wage base of $184,500 (minus any W-2 wages). This is in addition to income tax. W-2 employees split this with their employer (7.65% each), but self-employed pay the full 15.3%. You can deduct 50% of SE tax on your income tax return."
          },
          {
            question: "Can I adjust my quarterly payments during the year?",
            answer: "Yes. Refigure the year's tax when your income changes and spread what is left over the remaining installments. A bigger later payment does not erase a shortfall on an earlier installment unless you use the annualized income method on Form 2210. Paying the prior-year safe harbor each quarter avoids the guesswork."
          }
        ]}
      />
    </div>
  );
};

export default QuarterlyTaxCalculator;
