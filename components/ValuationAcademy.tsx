import React from 'react';
import { ToolType } from '../types';

interface ValuationAcademyProps {
  setActiveTool: (tool: ToolType) => void;
}

interface AcademyGuide {
  id: ToolType;
  title: string;
  description: string;
  category: 'Valuation' | 'Options';
  readTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  relatedTool?: ToolType;
}

const ValuationAcademy: React.FC<ValuationAcademyProps> = ({ setActiveTool }) => {
  const guides: AcademyGuide[] = [
    {
      id: ToolType.ACADEMY_DCF_GUIDE,
      title: 'DCF Valuation: A Worked Example You Can Check by Hand',
      description: 'Take one invented company from $100 million of cash flow to $15.56 a share, then see how far the answer moves when the inputs change.',
      category: 'Valuation',
      readTime: '7 min',
      difficulty: 'Intermediate',
      relatedTool: ToolType.EXCEL_MODELER
    },
    {
      id: ToolType.ACADEMY_WACC_GUIDE,
      title: 'WACC Explained: Formula, Current Inputs and a Worked Example',
      description: 'Work out a discount rate with December 2026 Treasury and bond yields, and compare it with January 2026 industry averages.',
      category: 'Valuation',
      readTime: '7 min',
      difficulty: 'Intermediate',
      relatedTool: ToolType.EXCEL_MODELER
    },
    {
      id: ToolType.ACADEMY_GREEKS_GUIDE,
      title: 'Options Greeks: Delta, Theta, Vega, Gamma for Beginners',
      description: 'Follow one 30-day option through price moves, time and volatility, including a case where the stock rises and the option buyer loses 22%.',
      category: 'Options',
      readTime: '7 min',
      difficulty: 'Beginner',
      relatedTool: ToolType.OPTIONS_STRATEGY_VISUALIZER
    },
    {
      id: ToolType.ACADEMY_IRON_CONDOR,
      title: 'Iron Condor Strategy: Max Loss, Breakevens and Odds',
      description: 'A four-option trade that risks $300 to make $200: where it breaks even, how the odds change with the strikes, and what can go wrong.',
      category: 'Options',
      readTime: '7 min',
      difficulty: 'Intermediate',
      relatedTool: ToolType.OPTIONS_STRATEGY_VISUALIZER
    }
  ];

  const categoryColors = {
    'Valuation': 'from-indigo-900 to-purple-900',
    'Options': 'from-emerald-900 to-teal-900'
  };

  const difficultyBadge = {
    'Beginner': 'bg-green-100 text-green-800',
    'Intermediate': 'bg-yellow-100 text-yellow-800',
    'Advanced': 'bg-red-100 text-red-800'
  };

  const groupedGuides = guides.reduce((acc, guide) => {
    if (!acc[guide.category]) acc[guide.category] = [];
    acc[guide.category].push(guide);
    return acc;
  }, {} as Record<string, AcademyGuide[]>);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-5xl">🎓</span>
            <h1 className="text-5xl font-black tracking-tight">Valuation Academy</h1>
          </div>
          <p className="text-xl text-indigo-200 leading-relaxed max-w-3xl">
            Four guides to valuing a company and reading an options trade. Each one is built around a single
            worked example, so you can redo every number yourself.
          </p>
          <div className="flex gap-6 mt-8 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📊</span>
              <div>
                <p className="font-bold">4 guides</p>
                <p className="text-indigo-300">About 7 minutes each</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔗</span>
              <div>
                <p className="font-bold">2 matching tools</p>
                <p className="text-indigo-300">DCF modeler and options visualizer</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <div>
                <p className="font-bold">Worked numbers</p>
                <p className="text-indigo-300">Invented companies, real formulas</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Guides Grid */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        {Object.entries(groupedGuides).map(([category, categoryGuides]) => (
          <div key={category} className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-3xl font-black text-slate-900">{category}</h2>
              <div className="flex-1 h-1 bg-gradient-to-r from-slate-300 to-transparent rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categoryGuides.map((guide) => (
                <div
                  key={guide.id}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer border-2 border-transparent hover:border-indigo-500"
                  onClick={() => setActiveTool(guide.id)}
                >
                  {/* Gradient Header */}
                  <div className={`bg-gradient-to-br ${categoryColors[guide.category]} p-6 rounded-t-2xl`}>
                    <div className="flex items-start justify-between mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${difficultyBadge[guide.difficulty]}`}>
                        {guide.difficulty}
                      </span>
                      <span className="text-white/80 text-sm font-semibold">{guide.readTime}</span>
                    </div>
                    <h3 className="text-xl font-black text-white leading-tight group-hover:text-indigo-200 transition-colors">
                      {guide.title}
                    </h3>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-slate-600 leading-relaxed mb-4">
                      {guide.description}
                    </p>

                    {guide.relatedTool && (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-indigo-600 font-bold">🔧 Try the tool:</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveTool(guide.relatedTool!);
                          }}
                          className="text-indigo-600 hover:text-indigo-800 font-semibold hover:underline"
                        >
                          Open Calculator →
                        </button>
                      </div>
                    )}

                    <div className="mt-4 pt-4 border-t flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {category}
                      </span>
                      <button className="text-indigo-600 font-black text-sm group-hover:translate-x-1 transition-transform">
                        Read Guide →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Reading order and key results */}
      <div className="max-w-4xl mx-auto px-6 pb-16 space-y-12">
        <section className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Which guide to start with</h2>
          <p className="text-slate-700 leading-relaxed">
            <strong>If you want to value a company,</strong> read the <a href="/academy/dcf-valuation-complete-guide/" className="text-indigo-600 font-semibold hover:underline">DCF guide</a> first and the <a href="/academy/wacc-cost-of-capital-explained/" className="text-indigo-600 font-semibold hover:underline">WACC guide</a> second. The DCF guide shows where the discount rate goes. The WACC guide shows how to work it out and why one point either way changes the value of the business by 13% to 20%.
          </p>
          <p className="text-slate-700 leading-relaxed">
            <strong>If you want to understand an options trade,</strong> start with the <a href="/academy/options-greeks-delta-theta-vega-gamma/" className="text-indigo-600 font-semibold hover:underline">Greeks</a>. The <a href="/academy/iron-condor-strategy-guide/" className="text-indigo-600 font-semibold hover:underline">iron condor guide</a> assumes you know what delta, theta and vega are.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">What each worked example shows</h2>
          <div className="bg-white rounded-2xl shadow-lg overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr><th className="p-4 font-black text-slate-900">Guide</th><th className="p-4 font-black text-slate-900">The example</th><th className="p-4 font-black text-slate-900">The result</th></tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">DCF</td><td className="p-4 text-slate-700">$100M of free cash flow growing 5% a year, 9% WACC, $200M of net debt, 100M shares</td><td className="p-4 text-slate-700">$15.56 a share, with 75% of the value coming from years after the forecast</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">WACC</td><td className="p-4 text-slate-700">60% equity, 40% debt, beta 1.2, 5.0% Treasury yield, 6.2% cost of debt</td><td className="p-4 text-slate-700">8.27%</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Greeks</td><td className="p-4 text-slate-700">$100 call on a $100 stock, 30 days left, 25% implied volatility</td><td className="p-4 text-slate-700">Worth $3.04, losing about 5 cents a day</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 text-slate-700">Iron condor</td><td className="p-4 text-slate-700">Sell the $95 put and $105 call, buy the $90 put and $110 call, for a $2.00 credit</td><td className="p-4 text-slate-700">Makes at most $200, loses at most $300, breaks even at $93 and $107</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">The companies and trades are invented. We calculated every figure ourselves; each guide lists its inputs so you can repeat the sum.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Words you will meet</h2>
          <ul className="list-disc list-inside space-y-2 text-slate-700">
            <li><strong>Free cash flow:</strong> cash left after running costs, tax and investment in the business.</li>
            <li><strong>Terminal value:</strong> one figure standing for every year after the forecast ends.</li>
            <li><strong>Enterprise value:</strong> what the whole business is worth, before debt is taken off and cash is added.</li>
            <li><strong>Beta:</strong> how much a stock has moved compared with the market. 1.0 means about the same.</li>
            <li><strong>Implied volatility:</strong> how much movement the option&apos;s price assumes, in percent a year.</li>
            <li><strong>Strike:</strong> the price at which the option lets you buy or sell the stock.</li>
            <li><strong>Breakeven:</strong> the stock price at expiration where the trade neither makes nor loses money.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900">Before you use any of this with money</h2>
          <p className="text-slate-700 leading-relaxed">
            A model repeats back the guesses you feed it. In the DCF guide the same company is worth $1,446 million or $2,249 million depending on two inputs that nobody knows for certain. Options add a second problem: a position can lose its whole value in weeks. Your broker has to give you the <a href="https://www.theocc.com/Company-Information/Documents-and-Archives/Options-Disclosure-Document" className="text-indigo-600 font-semibold hover:underline">options disclosure document</a> before you trade them. These guides are educational and are not investment advice.
          </p>
        </section>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-slate-900 to-indigo-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black mb-4">Looking for something else?</h2>
          <p className="text-xl text-indigo-200 mb-8">
            Paycheck, mortgage, debt and retirement calculators are on the dashboard.
          </p>
          <button
            onClick={() => setActiveTool(ToolType.DASHBOARD)}
            className="bg-white text-indigo-900 px-8 py-4 rounded-xl font-black text-lg hover:bg-indigo-50 transition-all shadow-xl"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default ValuationAcademy;
