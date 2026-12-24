'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import SiteShell from './SiteShell';
import Dashboard from './Dashboard';
import { ToolType } from '../types';
import { toolPath } from '../lib/paths';

// One chunk per page, rendered into the static HTML at build time.
const EMICalculator = dynamic(() => import('./EMICalculator'));
const SalaryCalculator = dynamic(() => import('./SalaryCalculator'));
const InvestmentCalculator = dynamic(() => import('./InvestmentCalculator'));
const LoanComparison = dynamic(() => import('./LoanComparison'));
const MortgageCalculator = dynamic(() => import('./MortgageCalculator'));
const CurrencyConverter = dynamic(() => import('./CurrencyConverter'));
const CreditCardPayoff = dynamic(() => import('./CreditCardPayoff'));
const FIREPlanner = dynamic(() => import('./FIREPlanner'));
const FreelanceHub = dynamic(() => import('./FreelanceHub'));
const InvestmentAcademy = dynamic(() => import('./InvestmentAcademy'));
const ExcelModeler = dynamic(() => import('./ExcelModeler'));
const NetWorthTracker = dynamic(() => import('./NetWorthTracker'));
const EmergencyFundTool = dynamic(() => import('./EmergencyFundTool'));
const RetirementOptimizer = dynamic(() => import('./RetirementOptimizer'));
const DividendReinvestmentCalculator = dynamic(() => import('./DividendReinvestmentCalculator'));
const CryptoTaxLossHarvester = dynamic(() => import('./CryptoTaxLossHarvester'));
const ChildTaxCreditCalculator = dynamic(() => import('./ChildTaxCreditCalculator'));
const QuarterlyTaxCalculator = dynamic(() => import('./QuarterlyTaxCalculator'));
const ACASubsidyCalculator = dynamic(() => import('./ACASubsidyCalculator'));
const DTICalculator = dynamic(() => import('./DTICalculator'));
const OptionsStrategyVisualizer = dynamic(() => import('./OptionsStrategyVisualizer'));
const ValuationAcademy = dynamic(() => import('./ValuationAcademy'));
const DCFGuide = dynamic(() => import('./academy/DCFGuide'));
const WACCGuide = dynamic(() => import('./academy/WACCGuide'));
const GreeksGuide = dynamic(() => import('./academy/GreeksGuide'));
const IronCondorGuide = dynamic(() => import('./academy/IronCondorGuide'));
const FAQ = dynamic(() => import('./FAQ'));
const Methodology = dynamic(() => import('./Methodology'));
const PrivacyPolicy = dynamic(() => import('./PrivacyPolicy'));
const TermsOfUse = dynamic(() => import('./TermsOfUse'));
const Sitemap = dynamic(() => import('./Sitemap'));
const AboutUs = dynamic(() => import('./AboutUs'));
const ContactUs = dynamic(() => import('./ContactUs'));
const Disclaimer = dynamic(() => import('./Disclaimer'));
const TaxCalculatorsHub = dynamic(() => import('./hubs/TaxCalculatorsHub'));
const RetirementCalculatorsHub = dynamic(() => import('./hubs/RetirementCalculatorsHub'));
const MortgageCalculatorsHub = dynamic(() => import('./hubs/MortgageCalculatorsHub'));
const InvestmentCalculatorsHub = dynamic(() => import('./hubs/InvestmentCalculatorsHub'));

type AppShellProps = {
  initialTool: ToolType;
  /** Server-rendered text for the tool (components/ToolProse.tsx): `intro` above it, `prose` below. */
  intro?: React.ReactNode;
  prose?: React.ReactNode;
};

/**
 * Renders one tool or company page. The URL is the only state: moving to
 * another page is a link, so the back button and crawlers both work.
 */
const AppShell: React.FC<AppShellProps> = ({ initialTool, intro, prose }) => {
  const router = useRouter();
  const navigate = (tool: ToolType) => router.push(toolPath(tool));

  const renderTool = () => {
    switch (initialTool) {
      case ToolType.DASHBOARD: return <Dashboard />;
      case ToolType.NET_WORTH: return <NetWorthTracker onNavigate={navigate} />;
      case ToolType.EMERGENCY_FUND: return <EmergencyFundTool onNavigate={navigate} />;
      case ToolType.EMI_CALC: return <EMICalculator onNavigate={navigate} />;
      case ToolType.MORTGAGE_CALC: return <MortgageCalculator onNavigate={navigate} />;
      case ToolType.SALARY_CALC: return <SalaryCalculator onNavigate={navigate} />;
      case ToolType.INVESTMENT_CALC: return <InvestmentCalculator onNavigate={navigate} />;
      case ToolType.LOAN_COMPARE: return <LoanComparison onNavigate={navigate} />;
      case ToolType.CURRENCY_CONV: return <CurrencyConverter />;
      case ToolType.CREDIT_CARD_PAYOFF: return <CreditCardPayoff onNavigate={navigate} />;
      case ToolType.FIRE_PLANNER: return <FIREPlanner onNavigate={navigate} />;
      case ToolType.FREELANCE_PROFIT: return <FreelanceHub onNavigate={navigate} />;
      case ToolType.INVESTMENT_ACADEMY: return <InvestmentAcademy />;
      case ToolType.EXCEL_MODELER: return <ExcelModeler />;
      case ToolType.RETIREMENT_OPTIMIZER: return <RetirementOptimizer onNavigate={navigate} />;
      case ToolType.DRIP_CALCULATOR: return <DividendReinvestmentCalculator />;
      case ToolType.CRYPTO_TAX_LOSS: return <CryptoTaxLossHarvester />;
      case ToolType.CHILD_TAX_CREDIT: return <ChildTaxCreditCalculator onNavigate={navigate} />;
      case ToolType.QUARTERLY_TAX: return <QuarterlyTaxCalculator onNavigate={navigate} />;
      case ToolType.ACA_SUBSIDY: return <ACASubsidyCalculator onNavigate={navigate} />;
      case ToolType.DTI_CALCULATOR: return <DTICalculator onNavigate={navigate} />;
      case ToolType.OPTIONS_STRATEGY_VISUALIZER: return <OptionsStrategyVisualizer />;
      case ToolType.VALUATION_ACADEMY: return <ValuationAcademy setActiveTool={navigate} />;
      case ToolType.ACADEMY_DCF_GUIDE: return <DCFGuide setActiveTool={navigate} />;
      case ToolType.ACADEMY_WACC_GUIDE: return <WACCGuide setActiveTool={navigate} />;
      case ToolType.ACADEMY_GREEKS_GUIDE: return <GreeksGuide setActiveTool={navigate} />;
      case ToolType.ACADEMY_IRON_CONDOR: return <IronCondorGuide setActiveTool={navigate} />;
      case ToolType.FAQ: return <FAQ />;
      case ToolType.METHODOLOGY: return <Methodology />;
      case ToolType.PRIVACY: return <PrivacyPolicy />;
      case ToolType.TERMS: return <TermsOfUse />;
      case ToolType.SITEMAP: return <Sitemap />;
      case ToolType.ABOUT: return <AboutUs />;
      case ToolType.CONTACT: return <ContactUs />;
      case ToolType.DISCLAIMER: return <Disclaimer />;
      case ToolType.TAX_CALCULATORS_HUB: return <TaxCalculatorsHub />;
      case ToolType.RETIREMENT_CALCULATORS_HUB: return <RetirementCalculatorsHub />;
      case ToolType.MORTGAGE_CALCULATORS_HUB: return <MortgageCalculatorsHub />;
      case ToolType.INVESTMENT_CALCULATORS_HUB: return <InvestmentCalculatorsHub />;
      // Every other slug has its own route (guides live under app/blog). A page
      // that lands here would silently show the wrong content, so fail the build.
      default: throw new Error(`AppShell has no component for "${initialTool}"`);
    }
  };

  return (
    <SiteShell activeTool={initialTool}>
      <main>
        {intro}
        {renderTool()}
        {prose}
      </main>
    </SiteShell>
  );
};

export default AppShell;
