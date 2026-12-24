import React, { useEffect } from 'react';
import Link from 'next/link';
import { toolPath } from '../../lib/paths';
import { ToolType } from '../../types';

interface InvestmentCalculatorsHubProps {
  onNavigate?: (tool: ToolType) => void;
}

const InvestmentCalculatorsHub: React.FC<InvestmentCalculatorsHubProps> = ({ onNavigate }) => {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Investment Calculators Hub - Free Investment Tools 2026",
      "description": "Free investment calculators: compound growth with monthly contributions, dividend reinvestment, FIRE planning, discounted cash flow valuation and options payoffs.",
      "url": "https://quantcurb.com/investment-calculators/",
      "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": 5,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Investment Growth Calculator",
            "url": "https://quantcurb.com/wealth-investment-projector/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Dividend Reinvestment Calculator",
            "url": "https://quantcurb.com/dividend-reinvestment-calculator/"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "FIRE Calculator",
            "url": "https://quantcurb.com/early-retirement-fire-planner/"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "DCF Calculator",
            "url": "https://quantcurb.com/excel-power-modeler/"
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Options Strategy Visualizer",
            "url": "https://quantcurb.com/options-strategy-visualizer/"
          }
        ]
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    script.id = 'investment-calculators-hub-schema';
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById('investment-calculators-hub-schema');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  const investmentCalculators = [
    {
      id: ToolType.INVESTMENT_CALC,
      title: 'Investment Growth Calculator',
      description: 'A starting amount plus monthly contributions, in future dollars and in today\'s dollars, or the monthly amount a goal needs.',
      icon: '📈',
      keywords: ['Compound interest', 'Monthly investing', 'Inflation', 'Goals']
    },
    {
      id: ToolType.DRIP_CALCULATOR,
      title: 'Dividend Reinvestment Calculator',
      description: 'Reinvesting dividends against taking them in cash, after tax, with the monthly income at three points along the way.',
      icon: '💹',
      keywords: ['DRIP', 'Dividend yield', 'Passive income', 'Compounding']
    },
    {
      id: ToolType.FIRE_PLANNER,
      title: 'FIRE Calculator',
      description: 'The amount you need to stop working, the age you would reach it, Coast and Barista FIRE, and a Monte Carlo stress test.',
      icon: '🔥',
      keywords: ['FIRE', 'Early retirement', '4% rule', 'Coast FIRE']
    },
    {
      id: ToolType.EXCEL_MODELER,
      title: 'DCF Calculator',
      description: 'What a business is worth from five years of cash flow and a terminal value, with a growth and discount-rate grid.',
      icon: '🧮',
      keywords: ['DCF', 'WACC', 'Terminal value', 'Valuation']
    },
    {
      id: ToolType.OPTIONS_STRATEGY_VISUALIZER,
      title: 'Options Strategy Visualizer',
      description: 'Profit, loss and breakevens at expiration for calls, puts and spreads, plus an estimate before expiration.',
      icon: '📉',
      keywords: ['Options', 'Spreads', 'Breakeven', 'Black-Scholes']
    }
  ];

  const investmentBlogPosts = [
    {
      id: ToolType.BLOG_COST_WAITING,
      title: 'The Cost of Waiting to Invest',
      description: 'What a delayed start does to the final balance, with worked numbers.'
    },
    {
      id: ToolType.BLOG_FIRE_GUIDE,
      title: 'FIRE Calculator Guide',
      description: 'Complete guide to FIRE, the 4% rule, Lean FIRE vs Fat FIRE, and early retirement strategies.'
    },
    {
      id: ToolType.BLOG_DEBT_OR_INVEST,
      title: 'Should I Pay Off Debt or Invest?',
      description: 'How to compare a certain saving on interest with an uncertain return.'
    }
  ];

  return (
    <article className="max-w-7xl mx-auto space-y-16 pb-24">
      <header className="space-y-4">
        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em]">Investment Tools Hub</p>
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
          Investment <span className="text-indigo-600">Calculators</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl leading-relaxed font-medium">
          Project savings growth, plan early retirement, weigh dividends, value a business or map an options position. Free, with no sign-up.
        </p>
      </header>

      <section>
        <h2 className="text-3xl font-black text-slate-900 mb-8">Investment Calculators</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {investmentCalculators.map((calc) => (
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
        <h2 className="text-3xl font-black text-slate-900 mb-8">Investment Guides & Resources</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {investmentBlogPosts.map((post) => (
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
            <li><strong>&ldquo;What will $500 a month grow to?&rdquo;</strong> Investment growth calculator. It also works backwards from a goal.</li>
            <li><strong>&ldquo;When could I stop working?&rdquo;</strong> FIRE calculator. Its return input is after inflation, unlike the growth calculator&apos;s.</li>
            <li><strong>&ldquo;Is it worth reinvesting my dividends?&rdquo;</strong> Dividend reinvestment calculator.</li>
            <li><strong>&ldquo;What is this company worth?&rdquo;</strong> DCF calculator.</li>
            <li><strong>&ldquo;What can I lose on this options trade?&rdquo;</strong> Options strategy visualizer.</li>
          </ul>
          <p>
            <strong>The return you enter decides most of the answer.</strong> $500 a month for 30 years grows to about $416,100 at 5% and $745,200 at 8%. US
            large-company stocks averaged 9.94% a year from 1928 to 2024 before inflation, fees and tax
            (<a href="https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html" className="text-indigo-600 font-semibold hover:underline" rel="noopener" target="_blank">Damodaran, NYU Stern</a>),
            with large losses along the way, so try a lower figure as well.
          </p>
          <p>These are projections from the numbers you type in, not forecasts or advice, and none of them uses live market prices.</p>
        </div>
      </section>
    </article>
  );
};

export default InvestmentCalculatorsHub;
