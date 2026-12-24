import React, { useEffect } from 'react';
import Link from 'next/link';
import { toolPath } from '../../lib/paths';
import { ToolType } from '../../types';
import ToolSources from '../ToolSources';

interface TaxCalculatorsHubProps {
  onNavigate?: (tool: ToolType) => void;
}

const TaxCalculatorsHub: React.FC<TaxCalculatorsHubProps> = ({ onNavigate }) => {
  useEffect(() => {
    // Add CollectionPage schema for SEO
    const schema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Tax Calculators Hub - Free Tax Tools 2026",
      "description": "Six free US tax calculators for tax year 2026: take-home pay, 1099 income, quarterly estimated tax, child tax credit, ACA subsidy and crypto losses.",
      "url": "https://quantcurb.com/tax-calculators/",
      "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": 6,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Child Tax Credit Calculator 2026",
            "url": "https://quantcurb.com/child-tax-credit-calculator/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Quarterly Estimated Tax Calculator 2026",
            "url": "https://quantcurb.com/quarterly-estimated-tax-calculator/"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "ACA Health Insurance Subsidy Calculator 2026-2027",
            "url": "https://quantcurb.com/aca-health-insurance-subsidy-calculator/"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Salary Calculator 2026",
            "url": "https://quantcurb.com/salary-tax-estimator/"
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "1099 Tax Calculator 2026",
            "url": "https://quantcurb.com/freelance-profit-hub/"
          },
          {
            "@type": "ListItem",
            "position": 6,
            "name": "Crypto Tax Loss Harvesting Calculator 2026",
            "url": "https://quantcurb.com/crypto-tax-loss-harvester/"
          }
        ]
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    script.id = 'tax-calculators-hub-schema';
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById('tax-calculators-hub-schema');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  const taxCalculators = [
    {
      id: ToolType.CHILD_TAX_CREDIT,
      title: 'Child Tax Credit Calculator 2026',
      description: 'Tax year 2026 Child Tax Credit: $2,200 per child, up to $1,700 refundable, phase-out above $200,000 ($400,000 joint), with worked examples.',
      icon: '👶',
      keywords: ['CTC', 'ACTC', '$2,200 per child', 'Tax credit']
    },
    {
      id: ToolType.QUARTERLY_TAX,
      title: 'Quarterly Estimated Tax Calculator 2026',
      description: '2026 Form 1040-ES payments for freelancers: 90% / 100% / 110% safe harbors, self-employment tax and the January 15, 2027 deadline.',
      icon: '📅',
      keywords: ['1040-ES', 'Quarterly taxes', 'Freelance taxes', 'Self-employment']
    },
    {
      id: ToolType.ACA_SUBSIDY,
      title: 'ACA Health Insurance Subsidy Calculator 2026-2027',
      description: 'Premium tax credit for 2026 and 2027 coverage from the IRS tables: expected contribution, the 400% FPL cliff and Medicaid eligibility.',
      icon: '🏥',
      keywords: ['ACA', 'Obamacare', 'Health insurance', 'Premium tax credit']
    },
    {
      id: ToolType.SALARY_CALC,
      title: 'Salary and Take-Home Pay Calculator 2026',
      description: 'Take-home pay per paycheck after 2026 federal tax, state tax, Social Security, Medicare, 401(k) and health premiums, for all 50 states and DC.',
      icon: '💰',
      keywords: ['Take home pay', 'Net pay', 'Salary after taxes', 'Paycheck calculator']
    },
    {
      id: ToolType.FREELANCE_PROFIT,
      title: '1099 Tax Calculator 2026',
      description: 'What a freelancer keeps after self-employment, federal and state tax, the real hourly rate, and the W-2 salary with the same take-home pay.',
      icon: '💼',
      keywords: ['1099 taxes', 'Self-employment tax', 'Freelance calculator', 'Contractor rate']
    },
    {
      id: ToolType.CRYPTO_TAX_LOSS,
      title: 'Crypto Tax Loss Harvesting Calculator 2026',
      description: 'Nets coin losses against your gains the way Schedule D does: tax saved in 2026, the $3,000 limit and the loss carried forward.',
      icon: '🪙',
      keywords: ['Schedule D', 'Form 8949', 'Capital loss', 'Wash sale']
    }
  ];

  const taxBlogPosts = [
    {
      id: ToolType.BLOG_CTC_2025,
      title: 'Child Tax Credit 2026',
      description: 'The $2,200 credit, the Social Security number rule and worked refund examples.'
    },
    {
      id: ToolType.BLOG_QUARTERLY_TAX,
      title: 'Quarterly Estimated Taxes 2026',
      description: 'Deadlines, the safe harbors and how the underpayment penalty is figured.'
    },
    {
      id: ToolType.BLOG_ACA_FREELANCERS,
      title: 'ACA Health Insurance for Freelancers 2026',
      description: 'The 400% cliff, MAGI planning and the self-employed health insurance deduction.'
    },
    {
      id: ToolType.BLOG_SE_TAX,
      title: 'Self-Employment Tax Guide 2026',
      description: 'How the 15.3% rate works on Schedule SE, and what lowers it.'
    },
    {
      id: ToolType.BLOG_TAX_DEDUCTIONS,
      title: 'Tax Deductions for Freelancers 2026',
      description: 'Home office, mileage, equipment, health insurance and other write-offs.'
    },
    {
      id: ToolType.BLOG_TAX_BRACKETS,
      title: 'Tax Brackets 2026',
      description: 'The 2026 brackets for single and joint filers, with marginal and effective rates.'
    }
  ];

  return (
    <article className="max-w-7xl mx-auto space-y-16 pb-24">
      <header className="space-y-4">
        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em]">Tax Tools Hub</p>
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
          Free Tax Calculators <span className="text-indigo-600">2026</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed font-medium">
          Six calculators for tax year 2026, the return you file in early 2027. Each one states the rule it applies, what it leaves out and where its figures come from.
        </p>
      </header>

      {/* Tax Calculators Grid */}
      <section>
        <h2 className="text-3xl font-black text-slate-900 mb-8">Tax Calculators</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {taxCalculators.map((calc) => (
            <Link href={toolPath(calc.id)}
              key={calc.id}
             
              className="block text-left bg-white p-8 rounded-3xl border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="text-4xl mb-4">{calc.icon}</div>
              <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                {calc.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                {calc.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {calc.keywords.map((keyword, idx) => (
                  <span key={idx} className="text-[8px] font-black text-slate-400 bg-slate-50 px-2 py-1 rounded-lg uppercase tracking-tighter">
                    {keyword}
                  </span>
                ))}
              </div>
              <div className="mt-4 text-indigo-600 font-bold text-sm flex items-center gap-2">
                Use Calculator <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Tax Guides Section */}
      <section>
        <h2 className="text-3xl font-black text-slate-900 mb-8">Tax Guides</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {taxBlogPosts.map((post) => (
            <Link href={toolPath(post.id)}
              key={post.id}
             
              className="block text-left bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-200 hover:shadow-lg transition-all"
            >
              <h3 className="font-bold text-slate-900 mb-2">{post.title}</h3>
              <p className="text-sm text-slate-600">{post.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 rounded-3xl p-12 border border-slate-200">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Which calculator do you need?</h2>
        <div className="prose prose-slate max-w-none space-y-4 text-slate-700">
          <ul className="list-disc list-inside space-y-2">
            <li><strong>You have a salary:</strong> the salary calculator shows tax and take-home pay per paycheck.</li>
            <li><strong>You are paid on a 1099:</strong> start with the 1099 calculator for what you keep, then the quarterly calculator for what to send the IRS and when. The last 2026 payment is due January 15, 2027.</li>
            <li><strong>You have children:</strong> the child tax credit calculator gives the credit and the part that can be refunded. The salary and quarterly tools show tax before credits.</li>
            <li><strong>You buy your own health insurance:</strong> the ACA calculator covers 2027 plans and the 2026 credit you reconcile on this year&apos;s return.</li>
            <li><strong>You sold coins at a loss:</strong> the crypto calculator shows how much of it counts this year.</li>
          </ul>
          <h3 className="text-xl font-black text-slate-900">2026 and 2027 figures used most often</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead><tr className="border-b border-slate-300"><th className="py-2 pr-4">Item</th><th className="py-2 pr-4">2026</th><th className="py-2 pr-4">2027</th></tr></thead>
              <tbody>
                {[
                  ['Standard deduction, single', '$16,100', '$16,600'],
                  ['Standard deduction, married filing jointly', '$32,200', '$33,200'],
                  ['Standard deduction, head of household', '$24,150', '$24,925'],
                  ['22% bracket starts, single (taxable income)', '$50,400', '$52,025'],
                  ['Social Security wage base', '$184,500', '$192,300'],
                  ['Child tax credit per child (refundable part)', '$2,200 ($1,700)', '$2,300 ($1,800)'],
                ].map(([item, y26, y27]) => (
                  <tr key={item} className="border-b border-slate-200"><td className="py-2 pr-4">{item}</td><td className="py-2 pr-4">{y26}</td><td className="py-2 pr-4">{y27}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'IRS Rev. Proc. 2025-32 (tax year 2026 amounts)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
          { label: 'IRS Rev. Proc. 2026-35 (tax year 2027 amounts)', url: 'https://www.irs.gov/pub/irs-drop/rp-26-35.pdf' },
          { label: 'SSA 2027 fact sheet (wage base for 2026 and 2027)', url: 'https://www.ssa.gov/news/en/cola/factsheets/2027.html' },
        ]}
      />
    </article>
  );
};

export default TaxCalculatorsHub;
