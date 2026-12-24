import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

import { usStates, getStateBySlug } from '../../../lib/state-data';
import StateSalaryCalculatorClient from './StateSalaryCalculatorClient';
import StatePaycheckDepth, { buildTakeHomeRows } from './StatePaycheckDepth';
import { getSourcedStateTax } from '../../../lib/state-tax-2026';

import { fitTitle, clampDescription } from '../../../lib/seo';
// Generate breadcrumb schema
function generateBreadcrumbSchema(stateName: string, stateSlug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://quantcurb.com/'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Salary Calculator',
        item: 'https://quantcurb.com/salary-tax-estimator/'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${stateName} Salary Calculator`,
        item: `https://quantcurb.com/salary-tax-estimator/${stateSlug}/`
      }
    ]
  };
}

type PageProps = {
  params: {
    state: string;
  };
};

export const dynamic = 'force-static';
export const dynamicParams = false; // Only pre-defined states are allowed

// Generate static params for all 50 states + DC
export function generateStaticParams() {
  return usStates.map((state) => ({
    state: state.slug
  }));
}

// Dynamic SEO metadata for each state
export function generateMetadata({ params }: PageProps): Metadata {
  const stateData = getStateBySlug(params.state);

  if (!stateData) {
    return {
      title: 'Salary Tax Calculator',
      description: 'Calculate your take-home pay after taxes.'
    };
  }

  const stateNameLower = stateData.name.toLowerCase();
  const noTax = stateData.taxStatus === 'none';
  const sourced = getSourcedStateTax(stateData.abbreviation);

  // Sourced states lead the description with the state's rate and a computed $60k figure.
  let description = `Free 2026 ${stateData.name} paycheck calculator. See your take-home pay after federal${noTax ? '' : ` and ${stateData.name} state`} income tax, Social Security and Medicare.${noTax ? ` ${stateData.name} has no state income tax.` : ''}`;
  if (sourced) {
    const r60 = buildTakeHomeRows(sourced).find((r) => r.salary === 60000);
    const net60 = r60 ? `$${Math.round(r60.net).toLocaleString('en-US')}` : '';
    // The $60k net already subtracts any employee payroll contributions (SDI, PFML, UC…), so say so.
    const hasPayroll = sourced.payrollDeductions.length > 0;
    const after =
      sourced.wageTax.kind === 'none'
        ? hasPayroll
          ? 'federal tax, FICA & payroll'
          : 'federal tax & FICA'
        : hasPayroll
          ? 'federal & state tax, FICA & payroll'
          : 'federal & state tax, FICA';
    const lead = `${stateData.name}: ${sourced.rateLead}. 2026 paycheck calculator: $60k takes home ${net60}/yr after ${after}.`;
    // Keep the whole sentence intact: drop the tail rather than let clampDescription cut it mid-phrase.
    const withTail = `${lead} Biweekly table, sourced rates.`;
    description = withTail.length <= 155 ? withTail : lead;
  }

  return {
    title: fitTitle(`${stateData.name} Paycheck Calculator 2026: Take-Home Pay`, `${stateData.name} Paycheck Calculator 2026`),
    description: clampDescription(description),
    keywords: `${stateData.name} paycheck calculator, what is my take home pay ${stateNameLower}, ${stateNameLower} salary calculator, ${stateNameLower} income tax calculator, net pay ${stateNameLower}, how much tax in ${stateNameLower}, ${stateNameLower} tax rate`,
    alternates: {
      canonical: `https://quantcurb.com/salary-tax-estimator/${stateData.slug}/`
    },
    openGraph: {
      title: `${stateData.name} Paycheck Calculator 2026 | Calculate Take Home Pay`,
      description: `Free ${stateData.name} salary calculator. Calculate your net pay after federal and state taxes.`,
      url: `https://quantcurb.com/salary-tax-estimator/${stateData.slug}/`,
      type: 'website',
    }
  };
}

export default function StateSalaryPage({ params }: PageProps) {
  const stateData = getStateBySlug(params.state);

  const sourced = stateData ? getSourcedStateTax(stateData.abbreviation) : undefined;

  // Every state and DC has a sourced 2026 spec (lib/state-tax-2026); a page without one must not render.
  if (!stateData || !sourced) {
    notFound();
  }

  const breadcrumbSchema = generateBreadcrumbSchema(stateData.name, stateData.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <StateSalaryCalculatorClient
        stateCode={stateData.abbreviation}
        stateName={stateData.name}
        stateDescription={sourced.summary}
        depthContent={<StatePaycheckDepth spec={sourced} />}
      />
    </>
  );
}
