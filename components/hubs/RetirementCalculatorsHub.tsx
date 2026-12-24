import React, { useEffect } from 'react';
import Link from 'next/link';
import { toolPath } from '../../lib/paths';
import { ToolType } from '../../types';
import ToolSources from '../ToolSources';

interface RetirementCalculatorsHubProps {
  onNavigate?: (tool: ToolType) => void;
}

const RetirementCalculatorsHub: React.FC<RetirementCalculatorsHubProps> = ({ onNavigate }) => {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Retirement Calculators Hub - Free Retirement Planning Tools 2026",
      "description": "Four free calculators for retirement saving: 401(k) and IRA comparison, FIRE number, investment growth and dividend reinvestment.",
      "url": "https://quantcurb.com/retirement-calculators/",
      "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": 4,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "401(k) and IRA Calculator 2026",
            "url": "https://quantcurb.com/retirement-account-optimizer/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "FIRE Calculator 2026",
            "url": "https://quantcurb.com/early-retirement-fire-planner/"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Investment Calculator 2026",
            "url": "https://quantcurb.com/wealth-investment-projector/"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Dividend Reinvestment Calculator",
            "url": "https://quantcurb.com/dividend-reinvestment-calculator/"
          }
        ]
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    script.id = 'retirement-calculators-hub-schema';
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById('retirement-calculators-hub-schema');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  const retirementCalculators = [
    {
      id: ToolType.RETIREMENT_OPTIMIZER,
      title: '401(k) and IRA Calculator 2026',
      description: 'The same monthly contribution in a 401(k) with match, a traditional IRA and a Roth IRA, after tax and in today\'s dollars, with the 2026 limits applied.',
      icon: '🎯',
      keywords: ['401k', 'IRA', 'Roth', 'Employer match']
    },
    {
      id: ToolType.FIRE_PLANNER,
      title: 'FIRE Calculator 2026',
      description: 'The savings that would cover your yearly spending at a withdrawal rate you choose, and how long it may take to get there.',
      icon: '🔥',
      keywords: ['FIRE', 'Early retirement', '4% rule', 'Financial independence']
    },
    {
      id: ToolType.INVESTMENT_CALC,
      title: 'Investment Calculator 2026',
      description: 'Project a balance from a starting amount and monthly contributions, with an inflation-adjusted view.',
      icon: '📈',
      keywords: ['Compound interest', 'Monthly investing', 'Investment growth', 'Inflation']
    },
    {
      id: ToolType.DRIP_CALCULATOR,
      title: 'Dividend Reinvestment Calculator',
      description: 'Reinvesting dividends compared with taking them in cash, after tax, at a yield and price growth you set.',
      icon: '💹',
      keywords: ['DRIP', 'Dividend yield', 'Passive income', 'Compounding']
    }
  ];

  const retirementBlogPosts = [
    {
      id: ToolType.BLOG_ROTH_TRAD_401K,
      title: 'Roth vs Traditional 401(k)',
      description: 'The choice as a bet on your tax bracket, with worked examples at 12%, 22% and 24%.'
    },
    {
      id: ToolType.BLOG_ROTH_TRADITIONAL,
      title: 'Roth IRA vs Traditional IRA 2026',
      description: 'Income limits, deduction rules, withdrawals and worked examples by tax bracket.'
    },
    {
      id: ToolType.BLOG_401K_VS_IRA,
      title: '401(k) vs IRA 2026',
      description: 'Limits, match, withdrawals and which to fund first.'
    },
    {
      id: ToolType.BLOG_FIRE_GUIDE,
      title: 'How to find your FIRE number',
      description: 'The 4% rule, savings-rate timelines and the ACA cliff early retirees plan around.'
    }
  ];

  return (
    <article className="max-w-7xl mx-auto space-y-16 pb-24">
      <header className="space-y-4">
        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em]">Retirement Tools Hub</p>
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
          Free Retirement Calculators <span className="text-indigo-600">2026</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed font-medium">
          Four calculators for deciding where to save, how much, and what it could grow to. Every projection rests on a return you choose; none of them predicts the market.
        </p>
      </header>

      <section>
        <h2 className="text-3xl font-black text-slate-900 mb-8">Retirement Calculators</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {retirementCalculators.map((calc) => (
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
        <h2 className="text-3xl font-black text-slate-900 mb-8">Retirement Guides</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {retirementBlogPosts.map((post) => (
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
        <h2 className="text-2xl font-black text-slate-900 mb-6">Contribution limits for 2026 and 2027</h2>
        <div className="space-y-4 text-slate-700">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead><tr className="border-b border-slate-300"><th className="py-2 pr-4">Limit</th><th className="py-2 pr-4">2026</th><th className="py-2 pr-4">2027</th></tr></thead>
              <tbody>
                {[
                  ['401(k) employee contributions', '$24,500', '$25,500'],
                  ['Extra from age 50', '$8,000', '$8,500'],
                  ['Extra at ages 60 to 63, instead of the above', '$11,250', '$11,750'],
                  ['Employee plus employer money, before catch-up', '$72,000', '$75,000'],
                  ['IRA, traditional and Roth together', '$7,500', '$7,500'],
                  ['Extra IRA amount from age 50', '$1,100', '$1,100'],
                  ['Roth IRA phase-out, single or head of household', '$153,000 to $168,000', '$158,000 to $173,000'],
                  ['Roth IRA phase-out, married filing jointly', '$242,000 to $252,000', '$250,000 to $260,000'],
                ].map(([item, y26, y27]) => (
                  <tr key={item} className="border-b border-slate-200"><td className="py-2 pr-4">{item}</td><td className="py-2 pr-4">{y26}</td><td className="py-2 pr-4">{y27}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            401(k) contributions for 2026 come out of pay by December 31, 2026. IRA contributions for 2026 can be made until April 15, 2027.
          </p>
          <p>
            <strong>Where to start:</strong> if your employer matches 401(k) contributions, use the 401(k) and IRA calculator with your match percentage. If you want to stop working early, the FIRE calculator starts from your yearly spending instead.
          </p>
        </div>
      </section>

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'IRS Notice 2025-67 (2026 retirement plan and IRA limits)', url: 'https://www.irs.gov/pub/irs-drop/n-25-67.pdf' },
          { label: 'IRS Notice 2026-66 (2027 retirement plan and IRA limits)', url: 'https://www.irs.gov/pub/irs-drop/n-26-66.pdf' },
          { label: 'IRS: 401(k) limit increases to $25,500 for 2027', url: 'https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500' },
        ]}
      />
    </article>
  );
};

export default RetirementCalculatorsHub;
