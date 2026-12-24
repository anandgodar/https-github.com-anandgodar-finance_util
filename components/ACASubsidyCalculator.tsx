
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { toolPath } from '../lib/paths';
import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import CalculatorFAQ from './CalculatorFAQ';
import { ToolType } from '../types';

import ToolTitle from './ToolTitle';
import { COVERAGE_RULES, DEFAULT_COVERAGE_YEAR, computePremiumCredit, povertyLine, ptcPovertyLine, type Band, type CoverageYear } from '../lib/aca-ptc';
type FilingStatus = 'single' | 'married' | 'hoh' | 'mfs';

// Rules, tables and poverty guidelines live in lib/aca-ptc.ts (sourced there)
// so this island and the server-rendered page prose compute the same numbers.
// State Medicaid expansion status. KFF's tracker (updated 3 Dec 2026) counts
// 41 adopters including DC and 10 non-adopters, matching this table. Wisconsin
// has not expanded but covers childless adults up to 100% FPL under a waiver
// (Wisconsin DHS, approved through 2029), so it has no coverage gap.
const MEDICAID_EXPANSION_STATES: Record<string, { expanded: boolean; name: string }> = {
  AL: { expanded: false, name: 'Alabama' }, AK: { expanded: true, name: 'Alaska' }, AZ: { expanded: true, name: 'Arizona' },
  AR: { expanded: true, name: 'Arkansas' }, CA: { expanded: true, name: 'California' }, CO: { expanded: true, name: 'Colorado' },
  CT: { expanded: true, name: 'Connecticut' }, DC: { expanded: true, name: 'District of Columbia' }, DE: { expanded: true, name: 'Delaware' }, FL: { expanded: false, name: 'Florida' },
  GA: { expanded: false, name: 'Georgia' }, HI: { expanded: true, name: 'Hawaii' }, ID: { expanded: true, name: 'Idaho' },
  IL: { expanded: true, name: 'Illinois' }, IN: { expanded: true, name: 'Indiana' }, IA: { expanded: true, name: 'Iowa' },
  KS: { expanded: false, name: 'Kansas' }, KY: { expanded: true, name: 'Kentucky' }, LA: { expanded: true, name: 'Louisiana' },
  ME: { expanded: true, name: 'Maine' }, MD: { expanded: true, name: 'Maryland' }, MA: { expanded: true, name: 'Massachusetts' },
  MI: { expanded: true, name: 'Michigan' }, MN: { expanded: true, name: 'Minnesota' }, MS: { expanded: false, name: 'Mississippi' },
  MO: { expanded: true, name: 'Missouri' }, MT: { expanded: true, name: 'Montana' }, NE: { expanded: true, name: 'Nebraska' },
  NV: { expanded: true, name: 'Nevada' }, NH: { expanded: true, name: 'New Hampshire' }, NJ: { expanded: true, name: 'New Jersey' },
  NM: { expanded: true, name: 'New Mexico' }, NY: { expanded: true, name: 'New York' }, NC: { expanded: true, name: 'North Carolina' },
  ND: { expanded: true, name: 'North Dakota' }, OH: { expanded: true, name: 'Ohio' }, OK: { expanded: true, name: 'Oklahoma' },
  OR: { expanded: true, name: 'Oregon' }, PA: { expanded: true, name: 'Pennsylvania' }, RI: { expanded: true, name: 'Rhode Island' },
  SC: { expanded: false, name: 'South Carolina' }, SD: { expanded: true, name: 'South Dakota' }, TN: { expanded: false, name: 'Tennessee' },
  TX: { expanded: false, name: 'Texas' }, UT: { expanded: true, name: 'Utah' }, VT: { expanded: true, name: 'Vermont' },
  VA: { expanded: true, name: 'Virginia' }, WA: { expanded: true, name: 'Washington' }, WV: { expanded: true, name: 'West Virginia' },
  WI: { expanded: false, name: 'Wisconsin' }, WY: { expanded: false, name: 'Wyoming' },
};

interface ACASubsidyCalculatorProps {
  onNavigate?: (tool: ToolType) => void;
}

const ACASubsidyCalculator: React.FC<ACASubsidyCalculatorProps> = ({ onNavigate }) => {
  const [householdIncome, setHouseholdIncome] = useState<number>(50000);
  const [householdSize, setHouseholdSize] = useState<number>(2);
  const [stateCode, setStateCode] = useState<string>('CA');
  const [filingStatus, setFilingStatus] = useState<FilingStatus>('single');
  const [coverageYear, setCoverageYear] = useState<CoverageYear>(DEFAULT_COVERAGE_YEAR);
  // The second-lowest-cost Silver plan for the household, from HealthCare.gov
  // or the state marketplace. It already reflects everyone's ages and the
  // county, which is why the calculator asks for it instead of guessing one:
  // without it we show the expected contribution, which is exact.
  const [benchmarkInput, setBenchmarkInput] = useState<string>('');
  const rules = COVERAGE_RULES[coverageYear];

  const calculations = useMemo(() => {
    const enteredBenchmark = Number(benchmarkInput);
    const hasBenchmark = benchmarkInput.trim() !== '' && enteredBenchmark > 0;
    const credit = computePremiumCredit({
      income: householdIncome,
      size: householdSize,
      year: coverageYear,
      stateCode,
      benchmarkMonthly: hasBenchmark ? enteredBenchmark : null,
    });
    const fpl = credit.povertyLine;
    const fplPercentage = credit.fplPct;

    const medicaidExpanded = MEDICAID_EXPANSION_STATES[stateCode]?.expanded || false;
    const stateName = MEDICAID_EXPANSION_STATES[stateCode]?.name || 'Unknown';

    // Medicaid: expansion states cover adults up to 138% FPL, measured with the
    // current year's guidelines. Non-expansion states set their own (much lower)
    // limits for parents and generally exclude other adults, so no figure is
    // assumed for them; below 100% FPL there is no marketplace credit either.
    const medicaidFpl = povertyLine(rules.medicaidGuidelineYear, householdSize, stateCode);
    const wiWaiver = stateCode === 'WI';
    const medicaidEligible = medicaidExpanded
      ? householdIncome <= medicaidFpl * 1.38
      : wiWaiver && householdIncome <= medicaidFpl;
    const inCoverageGap = !medicaidExpanded && !wiWaiver && fplPercentage < 100;

    // Married filing separately: generally no credit (2026 Form 8962
    // instructions; exceptions for abuse, abandonment and some separated filers).
    const filingSeparately = filingStatus === 'mfs';
    const eligibleForCredit = credit.applicablePct !== null && !filingSeparately;
    const maxPremiumPercentage = credit.applicablePct ?? 0;
    // Cost-sharing reductions come with a credit-eligible marketplace plan.
    const csrEligible = eligibleForCredit && !medicaidEligible && fplPercentage >= 100 && fplPercentage <= 250;
    let csrLevel = 'None';
    if (csrEligible) {
      if (fplPercentage <= 150) csrLevel = '94% Actuarial Value (Silver)';
      else if (fplPercentage <= 200) csrLevel = '87% Actuarial Value (Silver)';
      else csrLevel = '73% Actuarial Value (Silver)';
    }

    return {
      fpl,
      fplPercentage,
      medicaidFpl,
      medicaidExpanded,
      medicaidEligible,
      inCoverageGap,
      hasBenchmark,
      benchmarkPremium: hasBenchmark ? enteredBenchmark : 0,
      expectedMonthly: credit.expectedMonthly,
      monthlySubsidy: eligibleForCredit && !medicaidEligible ? credit.creditMonthly ?? 0 : 0,
      annualSubsidy: eligibleForCredit && !medicaidEligible ? credit.creditAnnual ?? 0 : 0,
      monthlyPremiumAfterSubsidy: credit.netBenchmarkMonthly ?? 0,
      filingSeparately,
      wiWaiver,
      maxPremiumPercentage,
      eligibleForCredit,
      csrEligible,
      csrLevel,
      stateName
    };
  }, [householdIncome, householdSize, stateCode, filingStatus, coverageYear, benchmarkInput, rules]);

  // Worked examples for the explainer, computed from the selected year's rules.
  const scenario = (income: number, size: number, st?: string) => {
    const r = computePremiumCredit({ income, size, year: coverageYear, stateCode: st });
    return { pct: Math.round(r.fplPct), ap: r.applicablePct, monthly: Math.round(r.expectedMonthly) };
  };
  const sLow = scenario(20000, 1), sMid = scenario(45000, 3), sFree = scenario(65000, 1), sGap = scenario(12000, 1, 'TX');
  const fmt$ = (n: number) => `$${Math.round(n).toLocaleString()}`;
  const money = (n: number) => `$${Math.round(n).toLocaleString()}`;
  const band = (i: number) => rules.bands[i];
  const bandText = (b: Band) => (b[2] === b[3] ? `${b[2].toFixed(2)}%` : `${b[2].toFixed(2)}-${b[3].toFixed(2)}%`);

  const subsidyBreakdownData = [
    { name: 'Your Cost', value: calculations.monthlyPremiumAfterSubsidy, color: '#10b981' },
    { name: 'Federal Subsidy', value: calculations.monthlySubsidy, color: '#4f46e5' }
  ].filter(item => item.value > 0);

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 pb-24">
      <header>
        <ToolTitle className="text-3xl font-black text-slate-900">
          ACA Health Insurance <span className="text-indigo-600">Subsidy Calculator {coverageYear}</span>
        </ToolTitle>
        <p className="text-slate-500 mt-2 max-w-3xl font-medium">
          Estimate your {coverageYear} Affordable Care Act (ACA) Premium Tax Credit and monthly subsidy on the HealthCare.gov marketplace, using the IRS {rules.revProc} percentages and the {rules.ptcGuidelineYear} poverty guidelines.
          It also checks Medicaid, cost-sharing reductions and the coverage gap for your state.
          {calculations.monthlySubsidy > 0 && (
            <strong> Estimated subsidy: {money(calculations.monthlySubsidy)}/month</strong>
          )}
        </p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Input Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b pb-4">
              Household Information
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Annual Household Income (MAGI)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl">$</span>
                <input aria-label="Annual Household Income (MAGI)"
                  type="number" inputMode="decimal"
                  min="0"
                  step="1000"
                  value={householdIncome}
                  onChange={(e) => setHouseholdIncome(Number(e.target.value))}
                  className="w-full pl-10 p-4 bg-slate-50 border-none rounded-2xl font-black text-xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">Modified Adjusted Gross Income</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Household Size
              </label>
              <input aria-label="Household Size"
                type="number" inputMode="decimal"
                min="1"
                max="15"
                value={householdSize}
                onChange={(e) => setHouseholdSize(Number(e.target.value))}
                className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-2xl text-slate-700 focus:ring-2 focus:ring-indigo-500"
              />
              <p className="text-xs text-slate-400 mt-2">Number of people in household</p>
            </div>

            <div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                  State
                </label>
                <select aria-label="State"
                  value={stateCode}
                  onChange={(e) => setStateCode(e.target.value)}
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500"
                >
                  {Object.entries(MEDICAID_EXPANSION_STATES).map(([code, data]) => (
                    <option key={code} value={code}>{code}</option>
                  ))}
                </select>
              </div>
            </div>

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
                <option value="married">Married Filing Jointly</option>
                <option value="hoh">Head of Household</option>
                <option value="mfs">Married Filing Separately</option>
              </select>
              <p className="text-xs text-slate-400 mt-2">Only filing separately changes the result: it generally rules out the credit.</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Coverage Year
              </label>
              <select aria-label="Coverage Year"
                value={coverageYear}
                onChange={(e) => setCoverageYear(Number(e.target.value) as CoverageYear)}
                className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500"
              >
                <option value={2027}>2027 coverage (enrolling now)</option>
                <option value={2026}>2026 coverage (filing your 2026 return)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Benchmark Silver Premium (monthly)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                <input aria-label="Benchmark Silver Premium (monthly)"
                  type="number" inputMode="decimal"
                  min="0"
                  placeholder="Monthly, from HealthCare.gov"
                  value={benchmarkInput}
                  onChange={(e) => setBenchmarkInput(e.target.value)}
                  className="w-full pl-9 p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">The second-lowest-cost Silver plan HealthCare.gov or your state marketplace quotes for your household (it already reflects ages and county). Without it you see your expected contribution only.</p>
            </div>
          </div>

          {/* State Info Card */}
          <div className={`p-6 rounded-3xl border shadow-sm ${
            calculations.medicaidExpanded
              ? 'bg-emerald-50 border-emerald-200'
              : 'bg-amber-50 border-amber-200'
          }`}>
            <p className="text-xs font-black uppercase tracking-widest mb-2" style={{
              color: calculations.medicaidExpanded ? '#059669' : '#d97706'
            }}>
              {calculations.stateName}
            </p>
            <p className="text-sm font-bold text-slate-800 mb-2">
              {calculations.medicaidExpanded ? 'Medicaid Expanded' : 'No Medicaid Expansion'}
            </p>
            <p className="text-xs text-slate-600">
              {calculations.medicaidExpanded
                ? 'Medicaid covers up to 138% FPL'
                : calculations.wiWaiver
                  ? 'BadgerCare Plus covers adults up to 100% FPL'
                  : 'Coverage gap may exist below 100% FPL'}
            </p>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Eligibility Status */}
          {calculations.medicaidEligible ? (
            <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-[2.5rem] p-10 text-white relative shadow-2xl overflow-hidden">
              <p className="text-emerald-200 text-xs font-bold uppercase tracking-widest mb-2">
                Income Within the Medicaid Limit
              </p>
              <h3 className="text-5xl font-black tracking-tighter mb-4">
                Likely Medicaid
              </h3>
              <p className="text-emerald-100 text-lg">
                Your income is under the adult Medicaid limit in {calculations.stateName}, so there is no marketplace credit at this income. Apply through the marketplace or your state Medicaid office.
                {coverageYear === 2027 && calculations.medicaidExpanded && ' From January 1, 2027 adults aged 19 to 64 in the expansion group generally must show 80 hours a month of work, school or other qualifying activity, with exemptions; states may hold off disenrolling people for it until June 30, 2027 (CMS).'}
              </p>
              <div className="absolute -right-10 -bottom-10 text-[180px] text-white/5 font-black">✓</div>
            </div>
          ) : calculations.inCoverageGap ? (
            <div className="bg-gradient-to-br from-rose-600 to-pink-600 rounded-[2.5rem] p-10 text-white relative shadow-2xl overflow-hidden">
              <p className="text-rose-200 text-xs font-bold uppercase tracking-widest mb-2">
                Coverage Gap
              </p>
              <h3 className="text-5xl font-black tracking-tighter mb-4">
                No Subsidy Available
              </h3>
              <p className="text-rose-100 text-lg">
                {calculations.stateName} has not expanded Medicaid, and marketplace credits start at 100% FPL.
                Parents may still qualify under the state's own (lower) Medicaid limit, so check with the state Medicaid office; community health centers charge on a sliding fee scale.
              </p>
              <div className="absolute -right-10 -bottom-10 text-[180px] text-white/5 font-black">⚠</div>
            </div>
          ) : !calculations.eligibleForCredit ? (
            <div className="bg-gradient-to-br from-slate-700 to-slate-900 rounded-[2.5rem] p-10 text-white relative shadow-2xl overflow-hidden">
              <p className="text-slate-300 text-xs font-bold uppercase tracking-widest mb-2">
                {calculations.fplPercentage.toFixed(0)}% of the poverty line
              </p>
              <h3 className="text-5xl font-black tracking-tighter mb-4">
                No Premium Tax Credit
              </h3>
              <p className="text-slate-200 text-lg">
                {calculations.filingSeparately
                  ? 'Married people who file separate returns generally cannot take the credit. There are exceptions for victims of domestic abuse or spousal abandonment and for some spouses living apart (Form 8962 instructions).'
                  : calculations.fplPercentage > 400
                  ? `For ${coverageYear} coverage there is no credit above 400% FPL (${money(calculations.fpl * 4)} for this household). You pay the full premium of whatever plan you pick.`
                  : 'Below 100% FPL there is generally no marketplace credit; check Medicaid with your state.'}
              </p>
            </div>
          ) : !calculations.hasBenchmark ? (
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-[2.5rem] p-10 text-white relative shadow-2xl overflow-hidden">
              <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-2">
                Your Expected Contribution ({calculations.maxPremiumPercentage.toFixed(2)}% of income)
              </p>
              <h3 className="text-6xl font-black tracking-tighter mb-4">
                {money(calculations.expectedMonthly)}/mo
              </h3>
              <p className="text-indigo-100 text-base">
                Your credit is the benchmark Silver premium minus this amount. Enter the benchmark HealthCare.gov quotes for your household to see the credit in dollars.
              </p>
              <div className="absolute -right-10 -bottom-10 text-[180px] text-white/5 font-black">ACA</div>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-[2.5rem] p-10 text-white relative shadow-2xl overflow-hidden">
              <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-2">
                Monthly Premium Tax Credit
              </p>
              <h3 className="text-6xl font-black tracking-tighter mb-4">
                {money(calculations.monthlySubsidy)}
              </h3>
              <div className="flex gap-8 text-sm">
                <div>
                  <p className="text-indigo-200 text-xs uppercase">Your Monthly Cost</p>
                  <p className="text-2xl font-black">{money(calculations.monthlyPremiumAfterSubsidy)}</p>
                </div>
                <div>
                  <p className="text-indigo-200 text-xs uppercase">Annual Subsidy</p>
                  <p className="text-2xl font-black">{money(calculations.annualSubsidy)}</p>
                </div>
              </div>
              <div className="absolute -right-10 -bottom-10 text-[180px] text-white/5 font-black">ACA</div>
            </div>
          )}

          {/* Subsidy Breakdown Chart */}
          {!calculations.medicaidEligible && !calculations.inCoverageGap && calculations.eligibleForCredit && calculations.hasBenchmark && (
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">
                Premium Breakdown
              </h4>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={subsidyBreakdownData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {subsidyBreakdownData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <p className="text-xs font-bold text-slate-400 uppercase mb-1">Benchmark Premium</p>
                    <p className="text-2xl font-black text-slate-900">${calculations.benchmarkPremium.toFixed(0)}/mo</p>
                    <p className="text-xs text-slate-500 mt-1">Your benchmark Silver plan (second-lowest cost)</p>
                  </div>
                  <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                    <p className="text-xs font-bold text-indigo-600 uppercase mb-1">Federal Subsidy</p>
                    <p className="text-2xl font-black text-slate-900">-${calculations.monthlySubsidy.toFixed(0)}/mo</p>
                    <p className="text-xs text-indigo-600 mt-1">Premium Tax Credit (PTC)</p>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                    <p className="text-xs font-bold text-emerald-600 uppercase mb-1">Your Monthly Cost</p>
                    <p className="text-3xl font-black text-emerald-700">${calculations.monthlyPremiumAfterSubsidy.toFixed(0)}</p>
                    <p className="text-xs text-emerald-600 mt-1">
                      {`${calculations.maxPremiumPercentage.toFixed(2)}% of income for the benchmark plan`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* FPL and CSR Info */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                Federal Poverty Level
              </p>
              <p className="text-3xl font-black text-indigo-600">
                {calculations.fplPercentage.toFixed(0)}%
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {rules.ptcGuidelineYear} poverty line: {money(calculations.fpl)}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                Income Contribution
              </p>
              <p className="text-3xl font-black text-purple-600">
                {calculations.maxPremiumPercentage.toFixed(2)}%
              </p>
              <p className="text-xs text-slate-500 mt-1">Expected share of income for the benchmark plan ({rules.revProc})</p>
            </div>

            <div className={`p-6 rounded-2xl border shadow-sm ${
              calculations.csrEligible
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-slate-50 border-slate-100'
            }`}>
              <p className="text-xs font-black uppercase tracking-widest mb-2" style={{
                color: calculations.csrEligible ? '#059669' : '#94a3b8'
              }}>
                Cost-Sharing Reduction
              </p>
              <p className={`text-2xl font-black ${calculations.csrEligible ? 'text-emerald-700' : 'text-slate-400'}`}>
                {calculations.csrEligible ? 'Eligible' : 'Not Eligible'}
              </p>
              <p className="text-xs text-slate-500 mt-1">{calculations.csrLevel}</p>
            </div>
          </div>

        </div>
      </div>

      {/* Explainer */}
      <section className="mt-16 pt-12 border-t border-slate-200 space-y-12">
        <header className="max-w-3xl">
          <h3 className="text-xs font-black text-indigo-500 uppercase tracking-widest mb-4">
            Understanding ACA Subsidies
          </h3>
          <h2 className="text-4xl font-black text-slate-900 leading-tight">
            How the <span className="text-indigo-600">marketplace credit</span> is figured
          </h2>
          <p className="text-slate-500 mt-4 text-lg font-medium leading-relaxed">
            The premium tax credit lowers the monthly price of a marketplace plan for households with income between 100% and 400% of the federal poverty level who are not offered affordable coverage at work and do not qualify for Medicaid or Medicare.
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="space-y-4">
            <h4 className="text-xl font-black text-slate-900 border-l-4 border-indigo-600 pl-6">
              Premium Tax Credit (PTC)
            </h4>
            <div className="text-slate-600 text-sm leading-relaxed font-medium space-y-3">
              <p><strong>Advance or Year-End:</strong> Take subsidy monthly (advance) or claim when filing taxes.</p>
              <p><strong>Income-Based:</strong> For {coverageYear} you are expected to pay {bandText(band(0))} to {band(5)[2].toFixed(2)}% of income toward the benchmark Silver plan ({rules.revProc}); the credit covers the rest.</p>
              <p><strong>Cliff Is Back:</strong> The enhanced subsidies expired after 2025, so for {coverageYear} coverage households above 400% FPL get no premium tax credit. Check HealthCare.gov in case Congress changes the law.</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xl font-black text-slate-900 border-l-4 border-purple-600 pl-6">
              Cost-Sharing Reductions (CSR)
            </h4>
            <div className="text-slate-600 text-sm leading-relaxed font-medium space-y-3">
              <p><strong>100-150% FPL:</strong> 94% Actuarial Value (lower deductibles/copays)</p>
              <p><strong>150-200% FPL:</strong> 87% Actuarial Value</p>
              <p><strong>200-250% FPL:</strong> 73% Actuarial Value</p>
              <p><strong>Must choose Silver plan</strong> to receive CSR benefits.</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xl font-black text-slate-900 border-l-4 border-emerald-600 pl-6">
              Medicaid Expansion
            </h4>
            <div className="text-slate-600 text-sm leading-relaxed font-medium space-y-3">
              <p><strong>Expanded States:</strong> Adults qualify for Medicaid up to 138% FPL</p>
              <p><strong>Non-Expanded States:</strong> Adults without children generally cannot get Medicaid, and parents only under the state's own lower limit, while marketplace credits start at 100% FPL. That leaves a coverage gap. Wisconsin is an exception: it covers adults up to 100% FPL.</p>
              <p><strong>40 states and DC</strong> have adopted the expansion and 10 states have not (KFF tracker, updated 3 Dec 2026).</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-8">
            Income Scenarios & Subsidies
          </h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <p className="text-xs font-black text-emerald-600 uppercase mb-2">Low Income</p>
              <p className="text-sm font-bold text-slate-800">$20k/yr, Single</p>
              <p className="text-xs text-slate-500 mt-2"><strong>~{sLow.pct}% FPL:</strong> Medicaid eligible (if expanded state)</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <p className="text-xs font-black text-indigo-600 uppercase mb-2">Moderate Income</p>
              <p className="text-sm font-bold text-slate-800">$45k/yr, Household of 3</p>
              <p className="text-xs text-slate-500 mt-2"><strong>~{sMid.pct}% FPL:</strong> pays about {sMid.ap?.toFixed(1)}% of income (~{fmt$(sMid.monthly)}/mo) for the benchmark plan + CSR eligible</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <p className="text-xs font-black text-purple-600 uppercase mb-2">Freelancer</p>
              <p className="text-sm font-bold text-slate-800">$65k/yr, Single</p>
              <p className="text-xs text-slate-500 mt-2"><strong>~{sFree.pct}% FPL:</strong> {sFree.ap === null ? `no premium tax credit in ${coverageYear} (above the 400% cliff)` : `pays about ${sFree.ap.toFixed(1)}% of income`}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <p className="text-xs font-black text-rose-600 uppercase mb-2">Coverage Gap</p>
              <p className="text-sm font-bold text-slate-800">$12k/yr in TX (non-expanded)</p>
              <p className="text-xs text-slate-500 mt-2"><strong>~{sGap.pct}% FPL:</strong> No Medicaid, no subsidy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Metadata Section */}
      <section className="grid md:grid-cols-2 gap-12 pt-12 border-t border-slate-100">
        <div className="space-y-4">
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">How it works</h4>
          <p className="text-sm text-slate-500 leading-relaxed font-medium">
            We divide your household income by the poverty line for your household size ({rules.ptcGuidelineYear} guidelines for {coverageYear} coverage; Alaska and Hawaii use their own), drop the decimals as Form 8962 does, look up the applicable percentage in {rules.revProc}, and subtract that expected contribution from the benchmark Silver premium you enter. Cost-sharing reductions use the same percentage; Medicaid is checked against the {rules.medicaidGuidelineYear} guidelines.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Related Tools</h4>
          <ul className="text-sm text-slate-500 space-y-2 font-medium">
            <li>• <a href="/freelance-profit-hub/" className="font-bold text-indigo-600 hover:underline">1099 Tax Calculator</a>: what a freelancer keeps after tax</li>
            <li>• <a href="/quarterly-estimated-tax-calculator/" className="font-bold text-indigo-600 hover:underline">Quarterly Tax Calculator</a>: estimated payments on the same income</li>
            <li>• <a href="/early-retirement-fire-planner/" className="font-bold text-indigo-600 hover:underline">FIRE Planner</a>: early retirement number</li>
          </ul>
        </div>
      </section>

      {/* Related Resources Section */}
      <section className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Related Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href={toolPath(ToolType.BLOG_ACA_FREELANCERS)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📖 ACA Health Insurance for Freelancers 2026</h3>
            <p className="text-sm text-slate-600">MAGI planning, the 400% cliff and the self-employed health insurance deduction.</p>
          </Link>
          <Link href={toolPath(ToolType.FREELANCE_PROFIT)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">💼 Freelance Hub</h3>
            <p className="text-sm text-slate-600">Estimate net profit, self-employment tax and take-home pay from 1099 income.</p>
          </Link>
          <Link href={toolPath(ToolType.QUARTERLY_TAX)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">📊 Quarterly Tax Calculator</h3>
            <p className="text-sm text-slate-600">Estimate federal tax and the 1040-ES payments on self-employment income.</p>
          </Link>
          <Link href={toolPath(ToolType.FIRE_PLANNER)}
           
            className="block text-left bg-white rounded-2xl p-6 border border-indigo-200 hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-2">🔥 FIRE Planner</h3>
            <p className="text-sm text-slate-600">Set the income you would draw in early retirement, which also sets your credit.</p>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <CalculatorFAQ
        calculatorName="ACA Subsidy Calculator"
        calculatorUrl="https://quantcurb.com/aca-health-insurance-subsidy-calculator/"
        faqs={[
          {
            question: "How do I calculate my ACA subsidy?",
            answer: "Your ACA subsidy (Premium Tax Credit) is the benchmark premium for your household (the second-lowest-cost Silver plan where you live, at your ages) minus an expected contribution set by your household income (MAGI) as a percentage of the poverty line. Enter your income, household size, state and the benchmark premium HealthCare.gov quotes for your household to see the credit."
          },
          {
            question: "What income qualifies for ACA subsidy?",
            answer: `For ${coverageYear} coverage, premium tax credits are available if your income is between 100% and 400% of the Federal Poverty Level (FPL), using the ${rules.ptcGuidelineYear} guidelines: ${fmt$(ptcPovertyLine(coverageYear, 1))}-${fmt$(ptcPovertyLine(coverageYear, 1) * 4)} for a single person and ${fmt$(ptcPovertyLine(coverageYear, 4))}-${fmt$(ptcPovertyLine(coverageYear, 4) * 4)} for a family of 4 in the 48 contiguous states and DC (Alaska and Hawaii are higher). Below 100% FPL you may qualify for Medicaid in expansion states. Because the enhanced subsidies expired after 2025, income above 400% FPL gets no credit for ${coverageYear} unless Congress changes the law.`
          },
          {
            question: "What is Modified Adjusted Gross Income (MAGI)?",
            answer: "For the premium tax credit, MAGI is your adjusted gross income plus tax-exempt interest, excluded foreign earned income and the untaxed part of Social Security benefits. For most people it equals AGI. Household income adds the MAGI of your spouse and of dependents who must file a return. If you are self-employed, start from net profit minus half the self-employment tax and other above-the-line deductions."
          },
          {
            question: "Am I eligible for Medicaid or ACA subsidy?",
            answer: "In Medicaid expansion states (most states), you're eligible for Medicaid if income is up to 138% of FPL. Above that and up to 400% FPL you can get marketplace credits if you have no affordable employer offer. In non-expansion states, Medicaid generally covers parents only below a state-set limit far under the poverty line and excludes other adults, creating a 'coverage gap' below 100% FPL (Wisconsin, which covers adults up to 100% FPL, has none). From January 1, 2027 many expansion adults aged 19 to 64 must also show 80 hours a month of work or other qualifying activity (CMS)."
          },
          {
            question: "How much will I pay for health insurance with ACA subsidy?",
            answer: `For ${coverageYear}, the expected contribution toward the benchmark Silver plan (${rules.revProc}) is ${bandText(band(0))} of income below 133% FPL, ${bandText(band(1))} at 133-150%, ${bandText(band(2))} at 150-200%, ${bandText(band(3))} at 200-250%, ${bandText(band(4))} at 250-300%, and ${bandText(band(5))} at 300-400%. Above 400% FPL there is no credit, so you pay the full premium. The credit is the benchmark premium minus that contribution; enter your own benchmark Silver premium for an exact figure.`
          },
          {
            question: "What is the coverage gap?",
            answer: "The coverage gap exists in non-Medicaid expansion states (like Texas, Florida, Georgia) for adults without children. Income below 100% FPL is too low for marketplace credits, and those states do not cover most adults without children. If your income may reach 100% FPL during the year, estimate it carefully: that is where the credit starts."
          },
          {
            question: "Do I qualify for Cost-Sharing Reductions (CSR)?",
            answer: "Cost-Sharing Reductions (CSR) are available if your income is 100-250% of FPL and you choose a Silver plan. They lower deductibles, copays and the out-of-pocket maximum. A standard Silver plan pays about 70% of covered costs on average; the reduced versions pay about 94% (100-150% FPL), 87% (150-200%) or 73% (200-250%)."
          },
          {
            question: "Do I have to pay back advance credit if my income ends up higher?",
            answer: "Yes, in full from 2026 on. Advance payments are reconciled on Form 8962 with your tax return; for tax years beginning after 2025 the old income-based repayment caps no longer apply, so any excess advance credit is repaid in full (IRS, 2026 Form 8962 instructions, What's New). If your income ends up above 400% FPL you repay all of it. Report income changes to the marketplace during the year to keep the advance close to the final credit."
          },
          {
            question: "How does age affect my ACA premium?",
            answer: "Under federal rules an insurer can charge a 64-year-old up to three times what it charges a 21-year-old; some states set a narrower range. The credit rises with the benchmark premium, so below 400% FPL the benchmark plan still costs you the same share of income. Above 400% you pay the full age-rated price. Enter the benchmark HealthCare.gov quotes for your household's actual ages."
          }
        ]}
      />
    </div>
  );
};

export default ACASubsidyCalculator;
