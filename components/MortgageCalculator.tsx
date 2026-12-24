import React, { useMemo, useState } from 'react';
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import AdPlacement from './AdPlacement';
import CalculatorFAQ from './CalculatorFAQ';
import ToolSources from './ToolSources';
import { ToolType } from '../types';
import { clampNumber } from '../lib/clamp-number';

import ToolTitle from './ToolTitle';
interface AmortizationEntry {
  month: number;
  principal: number;
  interest: number;
  balance: number;
}

// #region calc
interface MortgageInputs {
  homePrice: number;
  downPaymentPercent: number;
  interestRate: number;
  termYears: number;
  propertyTaxRate: number;
  insuranceMonthly: number;
  hoaMonthly: number;
  pmiRate: number;
}

const computeMortgage = (raw: MortgageInputs) => {
  const homePrice = clampNumber(raw.homePrice, 0, 1e9);
  const downPct = clampNumber(raw.downPaymentPercent, 0, 100);
  const months = Math.round(clampNumber(raw.termYears, 1, 50) * 12);
  const r = clampNumber(raw.interestRate, 0, 50) / 1200;
  const loanAmount = homePrice * (1 - downPct / 100);
  const monthlyPI = r > 0 ? (loanAmount * r) / (1 - Math.pow(1 + r, -months)) : loanAmount / months;

  const amortization: AmortizationEntry[] = [];
  let balance = loanAmount;
  let totalInterest = 0;
  // Homeowners Protection Act: PMI can be cancelled on written request once the
  // scheduled balance reaches 80% of original value, ends automatically at 78%,
  // and at the latest the month after the midpoint of the loan term.
  let pmiRequestMonth: number | null = null;
  let pmiDropMonth: number | null = null;
  let crossoverMonth: number | null = null; // principal part first exceeds interest part
  for (let month = 1; month <= months && loanAmount > 0; month += 1) {
    const interest = balance * r;
    const principal = Math.min(balance, monthlyPI - interest);
    balance = month === months ? 0 : balance - principal;
    totalInterest += interest;
    if (pmiRequestMonth === null && balance <= homePrice * 0.8) pmiRequestMonth = month;
    if (pmiDropMonth === null && balance <= homePrice * 0.78) pmiDropMonth = month;
    if (crossoverMonth === null && principal > interest) crossoverMonth = month;
    amortization.push({ month, principal, interest, balance });
  }

  const needsPmi = downPct < 20 && loanAmount > 0;
  if (needsPmi) pmiDropMonth = Math.min(pmiDropMonth ?? months, Math.floor(months / 2) + 1);
  const monthlyTaxes = (homePrice * clampNumber(raw.propertyTaxRate, 0, 100)) / 1200;
  const monthlyInsurance = clampNumber(raw.insuranceMonthly, 0, 1e6);
  const monthlyHOA = clampNumber(raw.hoaMonthly, 0, 1e6);
  const monthlyPMI = needsPmi ? (loanAmount * clampNumber(raw.pmiRate, 0, 20)) / 1200 : 0;

  return {
    loanAmount,
    monthlyPrincipal: amortization[0]?.principal ?? 0,
    monthlyInterest: amortization[0]?.interest ?? 0,
    monthlyTaxes,
    monthlyInsurance,
    monthlyHOA,
    monthlyPMI,
    totalMonthlyPayment: monthlyPI + monthlyTaxes + monthlyInsurance + monthlyHOA + monthlyPMI,
    totalInterest,
    amortization,
    needsPmi,
    pmiRequestMonth: needsPmi ? pmiRequestMonth : null,
    pmiDropMonth: needsPmi ? pmiDropMonth : null,
    crossoverMonth,
  };
};
// #endregion calc

interface MortgageCalculatorProps {
  onNavigate?: (tool: ToolType) => void;
}

const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({ onNavigate }) => {
  const [homePrice, setHomePrice] = useState<number>(500000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(7.21);
  const [termYears, setTermYears] = useState<number>(30);
  const [propertyTaxRate, setPropertyTaxRate] = useState<number>(1.1);
  const [insuranceMonthly, setInsuranceMonthly] = useState<number>(140);
  const [hoaMonthly, setHoaMonthly] = useState<number>(0);
  const [pmiRate, setPmiRate] = useState<number>(0.85);

  const calculations = useMemo(
    () =>
      computeMortgage({
        homePrice,
        downPaymentPercent,
        interestRate,
        termYears,
        propertyTaxRate,
        insuranceMonthly,
        hoaMonthly,
        pmiRate,
      }),
    [homePrice, downPaymentPercent, interestRate, termYears, propertyTaxRate, insuranceMonthly, hoaMonthly, pmiRate]
  );

  const chartData = calculations.amortization.map((entry) => ({
    month: entry.month,
    principal: entry.principal,
    interest: entry.interest,
    balance: entry.balance,
  }));

  const formatCurrency = (value: number) =>
    value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: Array<{ value: number; name: string }>;
    label?: number | string;
  }) => {
    if (!active || !payload?.length) {
      return null;
    }
    return (
      <div className="rounded-2xl bg-gray-950 border border-gray-800 px-4 py-3 text-xs text-gray-100">
        <p className="text-sm font-bold text-emerald-300">Payment {label}</p>
        <div className="mt-2 space-y-1">
          {payload.map((item) => (
            <div key={item.name} className="flex justify-between gap-4 text-[11px]">
              <span className="text-gray-400">{item.name}</span>
              <span className="text-gray-100">{formatCurrency(item.value)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <article className="max-w-6xl mx-auto space-y-10 pb-24">
      <header className="space-y-2">
        <p className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em]">PITI Mortgage Calculator</p>
        <ToolTitle className="text-4xl font-black text-slate-900">Mortgage PITI Calculator</ToolTitle>
        <p className="text-slate-500 text-sm max-w-2xl">
          Monthly principal, interest, property tax, insurance, HOA and PMI for a fixed-rate loan, plus the month PMI can
          be cancelled and the month it ends by law.
        </p>
      </header>

      {/* Featured Snippet Optimization - Definition Box */}
      <section className="bg-indigo-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-4">What is PITI in a Mortgage Payment?</h2>
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-700 leading-relaxed font-medium mb-4">
            <strong>PITI</strong> stands for <strong>Principal, Interest, Taxes, and Insurance</strong> - the four components that make up your total monthly mortgage payment.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
            <li><strong>Principal:</strong> The amount you're paying down on your loan balance</li>
            <li><strong>Interest:</strong> The cost of borrowing money from the lender</li>
            <li><strong>Taxes:</strong> Property taxes. State averages for owner-occupied homes in 2024 ran from 0.29% of home value a year in Hawaii to 1.88% in New Jersey (Tax Foundation)</li>
            <li><strong>Insurance:</strong> Homeowners insurance, plus PMI (private mortgage insurance) on most conventional loans with less than 20% down</li>
          </ul>
          <p className="text-slate-600 text-sm mt-4">
            The calculator uses the rates you type in. It does not look up your county's tax rate or an insurance quote, so replace the starting values with your own.
          </p>
        </div>
      </section>

      <section className="grid lg:grid-cols-[1.2fr_1fr] gap-8">
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-black">Loan Inputs</h2>
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <label className="space-y-2 text-xs font-bold text-slate-500">
                Home Price
                <input
                  type="number" inputMode="decimal"
                  value={homePrice}
                  onChange={(event) => setHomePrice(Number(event.target.value))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-black text-slate-700"
                />
              </label>
              <label className="space-y-2 text-xs font-bold text-slate-500">
                Down Payment (%)
                <input
                  type="number" inputMode="decimal"
                  value={downPaymentPercent}
                  onChange={(event) => setDownPaymentPercent(Number(event.target.value))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-black text-slate-700"
                />
              </label>
              <label className="space-y-2 text-xs font-bold text-slate-500">
                Interest Rate (%)
                <input
                  type="number" inputMode="decimal"
                  step="0.01"
                  value={interestRate}
                  onChange={(event) => setInterestRate(Number(event.target.value))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-black text-slate-700"
                />
              </label>
              <label className="space-y-2 text-xs font-bold text-slate-500">
                Loan Term
                <select
                  value={termYears}
                  onChange={(event) => setTermYears(Number(event.target.value))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-black text-slate-700"
                >
                  {[10, 15, 20, 30].map((y) => <option key={y} value={y}>{y} years</option>)}
                </select>
              </label>
              <label className="space-y-2 text-xs font-bold text-slate-500">
                Property Tax Rate (% annually)
                <input
                  type="number" inputMode="decimal"
                  step="0.01"
                  value={propertyTaxRate}
                  onChange={(event) => setPropertyTaxRate(Number(event.target.value))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-black text-slate-700"
                />
              </label>
              <label className="space-y-2 text-xs font-bold text-slate-500">
                Insurance ($/mo)
                <input
                  type="number" inputMode="decimal"
                  value={insuranceMonthly}
                  onChange={(event) => setInsuranceMonthly(Number(event.target.value))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-black text-slate-700"
                />
              </label>
              <label className="space-y-2 text-xs font-bold text-slate-500">
                HOA Fees ($/mo)
                <input
                  type="number" inputMode="decimal"
                  value={hoaMonthly}
                  onChange={(event) => setHoaMonthly(Number(event.target.value))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-black text-slate-700"
                  placeholder="0"
                />
              </label>
              <label className="space-y-2 text-xs font-bold text-slate-500">
                PMI Rate (% annually)
                <input
                  type="number" inputMode="decimal"
                  step="0.01"
                  value={pmiRate}
                  onChange={(event) => setPmiRate(Number(event.target.value))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-black text-slate-700"
                />
              </label>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              The starting rate, 7.21%, is Freddie Mac&apos;s average for a 30-year fixed mortgage in the week of December 24, 2026
              (15-year: 6.59%). Every other starting value is an example. PMI is priced on the original loan amount.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-black">Monthly PITI + HOA</p>
              <p className="mt-4 text-4xl font-black text-slate-900">
                {formatCurrency(calculations.totalMonthlyPayment)}
              </p>
              <div className="mt-4 space-y-2 text-sm text-slate-500">
                <div className="flex justify-between"><span>Principal</span><span>{formatCurrency(calculations.monthlyPrincipal)}</span></div>
                <div className="flex justify-between"><span>Interest</span><span>{formatCurrency(calculations.monthlyInterest)}</span></div>
                <div className="flex justify-between"><span>Taxes</span><span>{formatCurrency(calculations.monthlyTaxes)}</span></div>
                <div className="flex justify-between"><span>Insurance</span><span>{formatCurrency(calculations.monthlyInsurance)}</span></div>
                {calculations.monthlyHOA > 0 && (
                  <div className="flex justify-between"><span>HOA</span><span>{formatCurrency(calculations.monthlyHOA)}</span></div>
                )}
                <div className="flex justify-between"><span>PMI</span><span>{formatCurrency(calculations.monthlyPMI)}</span></div>
                <div className="flex justify-between border-t border-slate-100 pt-2"><span>Total interest over {termYears} years</span><span>{formatCurrency(calculations.totalInterest)}</span></div>
              </div>
            </div>
            <div className="bg-gray-950 rounded-3xl p-6 shadow-2xl border border-gray-800 text-gray-100">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-black">PMI Removal</p>
              <p className="mt-4 text-3xl font-black text-emerald-300">
                {calculations.needsPmi ? `Month ${calculations.pmiDropMonth}` : 'Not required'}
              </p>
              <p className="mt-3 text-sm text-gray-400">
                {calculations.needsPmi
                  ? `Your servicer must end PMI here: the scheduled balance reaches 78% of the purchase price, or the loan passes its midpoint. You can ask in writing for it to be cancelled from month ${calculations.pmiRequestMonth}, when the balance is scheduled to reach 80%.`
                  : 'With 20% or more down, conventional lenders generally do not require PMI.'}
              </p>
              {calculations.crossoverMonth !== null && (
                <p className="mt-4 text-xs text-gray-400">
                  From month {calculations.crossoverMonth}, more of each payment goes to principal than to interest.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-gray-950 rounded-3xl border border-gray-800 p-6 shadow-2xl">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-black">Principal vs Interest</h2>
          <div className="mt-6 h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ left: 10, right: 16 }}>
                <CartesianGrid stroke="#333" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis
                  yAxisId="left"
                  stroke="#6b7280"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `$${Math.round(value).toLocaleString('en-US')}`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#6b7280"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${Math.round(value / 1000)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="principal"
                  name="Principal"
                  stackId="piti"
                  stroke="#4AF6C3"
                  fill="#4AF6C3"
                  fillOpacity={0.15}
                />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="interest"
                  name="Interest"
                  stackId="piti"
                  stroke="#FF433D"
                  fill="#FF433D"
                  fillOpacity={0.2}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="balance"
                  name="Loan balance"
                  stroke="#FFA028"
                  strokeWidth={2}
                  dot={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Reassessment gap: how the tax line can differ from the seller's bill */}
      <section className="bg-white border border-slate-200 rounded-3xl p-8">
        <h2 className="text-2xl font-black text-slate-900 mb-4">Why Your Tax Bill May Not Match the Seller&apos;s</h2>
        <div className="prose prose-slate max-w-none space-y-4">
          <p className="text-slate-700 leading-relaxed font-medium">
            The Taxes line above is <strong>Home Price x Property Tax Rate / 12</strong>. A listing or the seller&apos;s last bill
            can be much lower, because it is based on the seller&apos;s assessed value, not on what you are paying. Where a sale
            triggers a reassessment, the bill moves up after you close.
          </p>
          <p className="text-slate-700 leading-relaxed font-medium">
            <strong>Example with made-up figures:</strong> a home assessed at $310,000 sells for $450,000, and the tax rate is 1.35%.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
            <li><strong>Seller&apos;s bill:</strong> $310,000 x 1.35% = $4,185 a year, about $349 a month</li>
            <li><strong>After reassessment at the sale price:</strong> $450,000 x 1.35% = $6,075 a year, about $506 a month</li>
            <li><strong>Difference:</strong> $1,890 a year, about 45% more, with the loan unchanged</li>
          </ul>
          <p className="text-slate-700 leading-relaxed font-medium">
            California is the clearest case. Under Proposition 13 a property is reassessed to market value when ownership changes,
            and between sales its assessed value can rise by no more than 2% a year. Other states and counties set their own rules, and some assess only a fraction of market value,
            so ask the county assessor how a sale is treated and what the rate is applied to.
          </p>
        </div>
      </section>

      {/* Year-two escrow shortage */}
      <section className="bg-white border border-slate-200 rounded-3xl p-8">
        <h2 className="text-2xl font-black text-slate-900 mb-4">Why Your Payment Can Jump in Year Two</h2>
        <div className="prose prose-slate max-w-none space-y-4">
          <p className="text-slate-700 leading-relaxed font-medium">
            If you pay taxes and insurance through escrow, your servicer compares what it collected with what it paid once a year
            and sends you an annual escrow statement. If the tax or insurance bills came in higher than the estimate, two things
            happen: the monthly escrow amount goes up to match the new bills, and the shortage has to be dealt with.
          </p>
          <p className="text-slate-700 leading-relaxed font-medium">What the servicer may do about a shortage is set by federal rule (12 CFR 1024.17(f)(3)):</p>
          <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
            <li><strong>Less than one month&apos;s escrow payment:</strong> leave it, bill it within 30 days, or spread it over at least 12 months</li>
            <li><strong>One month&apos;s escrow payment or more:</strong> leave it, or spread it over at least 12 months. A lump sum cannot be required</li>
          </ul>
          <p className="text-slate-700 leading-relaxed font-medium">
            The servicer may also hold a cushion of up to one-sixth of the yearly escrow payments. This calculator does not model
            escrow accounts, so rerun it with the new tax and insurance figures when your statement arrives.
          </p>
        </div>
      </section>

      {/* Ad Placement */}
      <div className="mt-8">
        <AdPlacement size="responsive" position="bottom" lazy={true} />
      </div>

      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate?.(ToolType.BLOG_PITI_EXPLAINED)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 PITI Explained</h3>
            <p className="text-sm text-slate-600">What each part of the monthly payment covers, with a worked example.</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.BLOG_HOW_MUCH_HOUSE)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💰 How Much House Can I Afford?</h3>
            <p className="text-sm text-slate-600">Use the 28/36 rule to determine your maximum home price.</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.BLOG_PMI_MATH)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">🧾 How to Remove PMI Faster</h3>
            <p className="text-sm text-slate-600">The 80% and 78% rules and what extra payments do to the date.</p>
          </button>
          <button
            onClick={() => onNavigate?.(ToolType.LOAN_COMPARE)}
            className="text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">⚖️ Loan Comparison Tool</h3>
            <p className="text-sm text-slate-600">Compare two loan offers, or check a refinance break-even.</p>
          </button>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="Mortgage Calculator"
        calculatorUrl="https://quantcurb.com/mortgage-payment-calculator"
        faqs={[
          {
            question: "What is PITI in a mortgage payment?",
            answer: "PITI stands for principal, interest, taxes and insurance, the parts of a typical monthly mortgage payment. Principal pays down the loan, interest is the cost of borrowing, taxes are your property tax, and insurance is homeowners insurance plus PMI if the lender requires it. HOA dues are separate; this calculator adds them on top."
          },
          {
            question: "How do I calculate my mortgage payment?",
            answer: "For a fixed-rate loan, principal and interest = P x r / (1 - (1 + r)^-n), where P is the loan amount, r is the yearly rate divided by 12 and n is the number of payments. A $400,000 loan at 6.5% for 30 years comes to $2,528 a month. Then add one-twelfth of the yearly property tax, one-twelfth of the yearly insurance premium, and any PMI and HOA dues. The calculator above does the same sums from your inputs."
          },
          {
            question: "What is PMI and when does it drop?",
            answer: "PMI protects the lender, not you, and is usually required on a conventional loan with less than 20% down. Under the federal Homeowners Protection Act you can ask in writing to cancel it when the balance is scheduled to reach 80% of the original value (or sooner if extra payments get you there), if you have a good payment history, no junior liens and the home has not lost value. The servicer must end it when the balance is scheduled to reach 78%, or the month after the midpoint of the loan term if that comes first, as long as you are current. FHA and VA loans follow different rules."
          },
          {
            question: "How much house can I afford?",
            answer: "A common starting point is the 28/36 guideline: housing costs (PITI plus HOA) up to 28% of gross monthly income and all debt payments up to 36%. On $100,000 a year ($8,333 a month) that is about $2,333 for housing and $3,000 for all debt. It is a rule of thumb, not a legal limit, and many loan programs allow more. Our debt-to-income calculator shows both ratios."
          },
          {
            question: "What are property tax rates by state?",
            answer: "In 2024, the average property tax on owner-occupied homes was highest in New Jersey and Illinois (1.88% of home value) and lowest in Hawaii (0.29%), according to the Tax Foundation; Texas averaged 1.40% and California 0.70%. Rates differ a lot between counties in the same state. This calculator does not look the rate up, so enter the one from your county assessor or a recent bill."
          },
          {
            question: "Why is my actual payment higher than this estimate?",
            answer: "Usually because the tax or insurance figure was too low. The Taxes line here is the home price times the rate you enter, so a rate worked out from the seller's old bill will understate it if the home is reassessed after the sale. For example, at a 1.35% rate the tax on a $310,000 assessment is about $349 a month, and on a $450,000 sale price it is about $506. Insurance quotes, HOA dues and PMI can also differ from what you typed in."
          },
          {
            question: "Can my servicer demand an escrow shortage as a lump sum?",
            answer: "Only a small one. Under Regulation X (12 CFR 1024.17), a shortage of less than one month's escrow payment can be left alone, billed within 30 days, or spread over at least 12 months. A shortage of one month's escrow payment or more can only be left alone or spread over at least 12 months. The servicer may also keep a cushion of up to one-sixth of the yearly escrow payments."
          },
          {
            question: "Should I pay extra on my mortgage?",
            answer: "Extra principal shortens the loan and cuts interest. On a $400,000, 30-year loan at 6.5%, an extra $200 every month pays it off 67 months (about 5 and a half years) early and saves about $111,900 in interest. Compare that with what else the money could do, such as paying off a higher-rate card or getting an employer 401(k) match. This calculator does not model extra payments; our loan EMI calculator does."
          },
          {
            question: "What's the difference between a 15-year and 30-year mortgage?",
            answer: "The 15-year loan costs more each month and far less in total. For $400,000 at the same 6.5% rate, the 30-year payment is $2,528 with $510,178 of total interest, and the 15-year payment is $3,484 with $227,197. Rates on 15-year loans are usually lower too: Freddie Mac's averages for the week of December 24, 2026 were 6.59% for 15 years and 7.21% for 30. Change the Loan Term above to see both."
          },
          {
            question: "What are closing costs?",
            answer: "Closing costs typically run from 2% to 5% of the purchase price, not counting the down payment, according to the Consumer Financial Protection Bureau. On a $500,000 home that is $10,000 to $25,000. This calculator leaves them out."
          }
        ]}
      />

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'CFPB: When can I remove private mortgage insurance (PMI) from my loan?', url: 'https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/' },
          { label: '12 CFR 1024.17 (Regulation X): escrow accounts', url: 'https://www.law.cornell.edu/cfr/text/12/1024.17' },
          { label: 'California State Board of Equalization, Publication 29: California Property Tax, An Overview', url: 'https://www.boe.ca.gov/proptaxes/pdf/pub29.pdf' },
          { label: 'Tax Foundation, Facts & Figures 2026, Table 32: property taxes as a share of owner-occupied home value, 2024', url: 'https://taxfoundation.org/wp-content/uploads/2026/05/TaxFoundation_FactsFigures26-5-28.pdf' },
          { label: 'CFPB: Figure out how much you want to spend (closing costs)', url: 'https://www.consumerfinance.gov/owning-a-home/prepare/figure-out-how-much-you-want-to-spend/' },
          { label: 'Freddie Mac mortgage rate survey, December 24, 2026', url: 'https://www.globenewswire.com/news-release/2026/12/24/3427322/0/en/mortgage-rates-average-7-21.html' },
        ]}
      />
    </article>
  );
};

export default MortgageCalculator;
