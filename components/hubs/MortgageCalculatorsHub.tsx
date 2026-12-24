import React, { useEffect } from 'react';
import Link from 'next/link';
import { toolPath } from '../../lib/paths';
import { ToolType } from '../../types';

interface MortgageCalculatorsHubProps {
  onNavigate?: (tool: ToolType) => void;
}

const MortgageCalculatorsHub: React.FC<MortgageCalculatorsHubProps> = ({ onNavigate }) => {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Mortgage Calculators Hub - Free Mortgage Tools 2026",
      "description": "Free mortgage and loan calculators: monthly payment with tax, insurance and PMI, side-by-side loan comparison, refinance break-even, debt-to-income ratio and extra payments.",
      "url": "https://quantcurb.com/mortgage-calculators/",
      "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": 4,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Mortgage Payment Calculator",
            "url": "https://quantcurb.com/mortgage-payment-calculator/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Loan Comparison Tool",
            "url": "https://quantcurb.com/loan-comparison-tool/"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Loan EMI Calculator",
            "url": "https://quantcurb.com/loan-emi-calculator/"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Debt-to-Income Ratio Calculator",
            "url": "https://quantcurb.com/debt-to-income-ratio-calculator/"
          }
        ]
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    script.id = 'mortgage-calculators-hub-schema';
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById('mortgage-calculators-hub-schema');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  const mortgageCalculators = [
    {
      id: ToolType.MORTGAGE_CALC,
      title: 'Mortgage Payment Calculator',
      description: 'Principal, interest, property tax, insurance, HOA and PMI for a 10, 15, 20 or 30-year loan, plus the month PMI can be cancelled and the month it must end.',
      icon: '🏡',
      keywords: ['PITI', 'PMI', 'Property tax', 'HOA']
    },
    {
      id: ToolType.LOAN_COMPARE,
      title: 'Loan Comparison Tool',
      description: 'Two loans side by side, refinance break-even after closing costs, and the loan size a debt-to-income limit allows, with month-by-month schedules.',
      icon: '⚖️',
      keywords: ['Refinance', 'Loan comparison', 'Break-even', 'Schedule']
    },
    {
      id: ToolType.EMI_CALC,
      title: 'Loan EMI Calculator',
      description: 'The fixed monthly payment on any loan, and the months and interest an extra monthly payment saves.',
      icon: '💳',
      keywords: ['EMI', 'Loan repayment', 'Prepayment', 'Interest savings']
    },
    {
      id: ToolType.DTI_CALCULATOR,
      title: 'Debt-to-Income Ratio Calculator',
      description: 'Your housing and total debt ratios, next to the limits used by Fannie Mae, FHA, VA and USDA loans.',
      icon: '📊',
      keywords: ['DTI', '28/36', 'FHA', 'VA']
    }
  ];

  const mortgageBlogPosts = [
    {
      id: ToolType.BLOG_PITI_EXPLAINED,
      title: 'PITI Explained',
      description: 'What each part of the monthly payment covers, with a worked example.'
    },
    {
      id: ToolType.BLOG_HOW_MUCH_HOUSE,
      title: 'How Much House Can I Afford?',
      description: 'The 28/36 guideline, debt-to-income ratios and what the down payment changes.'
    },
    {
      id: ToolType.BLOG_PMI_MATH,
      title: 'How to Remove PMI Faster',
      description: 'The 80% and 78% rules, and what extra payments do to the date.'
    },
    {
      id: ToolType.BLOG_POINTS_BREAK_EVEN,
      title: 'Mortgage Points Break-Even',
      description: 'How long you must keep the loan before paying points pays off.'
    }
  ];

  return (
    <article className="max-w-7xl mx-auto space-y-16 pb-24">
      <header className="space-y-4">
        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em]">Mortgage Tools Hub</p>
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
          Mortgage and Loan <span className="text-indigo-600">Calculators</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed font-medium">
          Work out a monthly payment, compare two offers, check a refinance, or see whether your debts leave room for a mortgage. Free, with no sign-up.
        </p>
      </header>

      <section>
        <h2 className="text-3xl font-black text-slate-900 mb-8">Mortgage Calculators</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mortgageCalculators.map((calc) => (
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

      <section>
        <h2 className="text-3xl font-black text-slate-900 mb-8">Mortgage Guides & Resources</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {mortgageBlogPosts.map((post) => (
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
        <h2 className="text-2xl font-black text-slate-900 mb-6">Which one to use</h2>
        <div className="prose prose-slate max-w-none space-y-4 text-slate-700">
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li><strong>&ldquo;What will this house cost me each month?&rdquo;</strong> Mortgage payment calculator. Enter your own county tax rate and an insurance quote; it does not look them up.</li>
            <li><strong>&ldquo;Can I get approved for it?&rdquo;</strong> Debt-to-income calculator, using the monthly payment from the first tool as your housing payment.</li>
            <li><strong>&ldquo;Which of these two loans is cheaper?&rdquo;</strong> Loan comparison, Compare mode.</li>
            <li><strong>&ldquo;Should I refinance?&rdquo;</strong> Loan comparison, Refinance mode. Use your remaining balance and years left, not the original loan.</li>
            <li><strong>&ldquo;What if I pay extra every month?&rdquo;</strong> Loan EMI calculator. It works for mortgages, car loans and personal loans.</li>
          </ul>
          <p>
            <strong>Example of using them together:</strong> a $400,000 loan at 6.5% for 30 years costs $2,528 a month in principal and interest. Add $600
            of tax and insurance and the housing payment is $3,128. On $10,000 of gross monthly income that is a 31% front-end ratio, and with $500 of other debt
            payments the total ratio is 36%.
          </p>
          <p>
            All of these assume a fixed rate and on-time monthly payments. They do not model adjustable-rate loans, FHA mortgage insurance or the VA funding fee.
          </p>
        </div>
      </section>
    </article>
  );
};

export default MortgageCalculatorsHub;
