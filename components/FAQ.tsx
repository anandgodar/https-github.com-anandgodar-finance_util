
import React from 'react';
import { ToolType } from '../types';
import ToolSources from './ToolSources';

interface FAQProps {
  onSelectTool?: (tool: ToolType) => void;
}

const FAQ: React.FC<FAQProps> = ({ onSelectTool }) => {
  const sections = [
    {
      title: "Paychecks and Taxes",
      icon: "💰",
      questions: [
        {
          q: "How do I estimate take-home pay from a salary?",
          a: "Subtract pre-tax deductions, then federal income tax, state income tax, Social Security (6.2% up to $184,500 in 2026) and Medicare (1.45%). A single filer in Texas on $100,000 with no deductions keeps $79,180 in 2026: $13,170 of federal income tax and $7,650 of FICA come out.",
          link: ToolType.SALARY_CALC,
          linkText: "Open the salary calculator"
        },
        {
          q: "Is my bonus taxed at a higher rate?",
          a: "No. Employers often withhold a flat 22% of federal tax from bonuses, but on your return a bonus is added to your other wages and taxed at the same brackets. If 22% was more than your real rate, the difference comes back as a refund.",
          link: ToolType.BLOG_BONUS_TAX,
          linkText: "Read how bonus withholding works"
        },
        {
          q: "Why is a freelancer's net so far below the hourly rate?",
          a: "You pay both halves of Social Security and Medicare (15.3% of 92.35% of net profit) on top of income tax, you buy your own benefits, and hours spent on quotes and invoices are unpaid.",
          link: ToolType.FREELANCE_PROFIT,
          linkText: "Open the 1099 calculator"
        },
        {
          q: "When are estimated taxes due for 2026?",
          a: "April 15, June 15 and September 15, 2026, and January 15, 2027. You can skip the January payment if you file your 2026 return and pay the balance by February 1, 2027. Payments are required only if you expect to owe $1,000 or more after withholding and refundable credits.",
          link: ToolType.QUARTERLY_TAX,
          linkText: "Open the quarterly tax calculator"
        },
        {
          q: "How much is the child tax credit?",
          a: "$2,200 per qualifying child under 17 for 2026, of which up to $1,700 can be refunded. It starts to shrink above $200,000 of modified AGI ($400,000 for joint filers). For 2027 the IRS has set $2,300 and $1,800.",
          link: ToolType.CHILD_TAX_CREDIT,
          linkText: "Open the child tax credit calculator"
        },
        {
          q: "At what income does the ACA subsidy stop?",
          a: "At 400% of the federal poverty line. For 2027 coverage that is $63,840 for one person and $132,000 for a family of four in the 48 contiguous states and DC. One dollar over ends the credit.",
          link: ToolType.ACA_SUBSIDY,
          linkText: "Open the ACA calculator"
        },
      ]
    },
    {
      title: "Mortgage and Housing",
      icon: "🏡",
      questions: [
        {
          q: "What is PITI?",
          a: "Principal, interest, taxes and insurance: the full monthly housing cost lenders look at, plus any HOA dues and mortgage insurance. A quote that shows only principal and interest leaves out property tax and homeowners insurance.",
          link: ToolType.MORTGAGE_CALC,
          linkText: "Open the mortgage calculator"
        },
        {
          q: "When is a refinance worth the closing costs?",
          a: "Divide the closing costs by the monthly saving. Example: $300,000 over 30 years costs $1,996 a month at 7% and $1,799 at 6%, a saving of $197. With $6,000 of closing costs you break even after about 31 months. If you may move or refinance again before then, it does not pay.",
          link: ToolType.LOAN_COMPARE,
          linkText: "Compare two loans"
        },
      ]
    },
    {
      title: "Loans and Debt",
      icon: "💳",
      questions: [
        {
          q: "How much does paying extra each month save?",
          a: "Extra money goes to principal, so every later month is charged interest on a smaller balance. Example: on a $300,000, 30-year loan at 6.5%, adding $200 a month ends the loan about 83 months early and saves about $105,000 of interest.",
          link: ToolType.EMI_CALC,
          linkText: "Try an extra payment"
        },
        {
          q: "Avalanche or snowball for credit cards?",
          a: "The avalanche pays the highest APR first and costs the least interest. The snowball pays the smallest balance first and closes accounts sooner. The calculator runs either one, so you can see what the difference is on your own balances.",
          link: ToolType.CREDIT_CARD_PAYOFF,
          linkText: "Compare payoff orders"
        },
      ]
    },
    {
      title: "Investing and Retirement",
      icon: "📈",
      questions: [
        {
          q: "What is the 4% rule?",
          a: "A guideline from studies of past US markets: withdraw 4% of a portfolio in the first year of retirement, raise that amount with inflation, and the money lasted 30 years in most historical periods. It implies saving 25 times yearly spending, so $60,000 a year means $1.5 million. It is not a guarantee, and longer retirements call for a lower rate.",
          link: ToolType.FIRE_PLANNER,
          linkText: "Find your FIRE number"
        },
        {
          q: "How do I adjust a return for inflation?",
          a: "Divide, do not just subtract: 7% growth with 3% inflation is 1.07 / 1.03 - 1 = 3.9% a year in today's money. Subtracting gives 4%, which is close enough for a rough check.",
          link: ToolType.INVESTMENT_CALC,
          linkText: "Project an investment"
        },
        {
          q: "How much can I put in a 401(k) and an IRA?",
          a: "For 2026, $24,500 in a 401(k) ($32,500 from age 50, $35,750 at 60 to 63) and $7,500 in IRAs ($8,600 from age 50). For 2027 the 401(k) limit is $25,500; the IRA limit does not change. Roth IRA contributions have income limits.",
          link: ToolType.RETIREMENT_OPTIMIZER,
          linkText: "Compare 401(k) and IRA"
        },
        {
          q: "Can I sell crypto at a loss and buy it back?",
          a: "Coins you own directly are not covered by the wash sale rule as the law stood in late December 2026. A bill approved by a House committee would change that for sales after September 14, 2026, so check its status before you file.",
          link: ToolType.CRYPTO_TAX_LOSS,
          linkText: "Open the crypto loss calculator"
        },
      ]
    },
    {
      title: "About These Calculators",
      icon: "🧮",
      questions: [
        {
          q: "Where do the tax figures come from?",
          a: "From IRS revenue procedures, the Social Security Administration and each state's revenue department. The tax pages list their sources and the date they were checked, and the Methodology page explains the formulas and what each tool leaves out.",
          link: ToolType.METHODOLOGY,
          linkText: "Read the methodology"
        },
        {
          q: "Is this tax or financial advice?",
          a: "No. The results are estimates from the numbers you enter. They leave out things a preparer would ask about, such as itemized deductions, local taxes and other income. Check anything important with the IRS, your state or a professional.",
          link: ToolType.DISCLAIMER,
          linkText: "Read the disclaimer"
        },
      ]
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-16 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-24">
      <header className="text-center space-y-4">
        <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">Frequently asked questions</div>
        <h1 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">Money questions, <span className="text-indigo-600">short answers</span></h1>
        <p className="text-slate-500 font-medium text-lg max-w-3xl mx-auto leading-relaxed">
          Common questions about paychecks, taxes, mortgages, debt and retirement, each with a link to the calculator or guide that works it out. Tax figures are for 2026 unless a year is given.
        </p>
      </header>

      {/* Category Quick Links */}
      <nav className="flex flex-wrap justify-center gap-3">
        {sections.map(s => (
          <button 
            key={s.title}
            onClick={() => {
              const el = document.getElementById(s.title);
              el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="px-6 py-2 bg-white border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm"
          >
            {s.icon} {s.title}
          </button>
        ))}
      </nav>

      <div className="space-y-24">
        {sections.map((section, idx) => (
          <section key={idx} id={section.title} className="scroll-mt-32 space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-indigo-100">{section.icon}</div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                {section.title}
              </h2>
              <div className="flex-1 h-px bg-slate-100"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {section.questions.map((faq, fIdx) => (
                <article key={fIdx} className="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group flex flex-col h-full">
                  <div className="flex-1">
                    <h3 className="text-xl font-black text-slate-900 mb-6 group-hover:text-indigo-600 transition-colors leading-tight">
                      {faq.q}
                    </h3>
                    <p className="text-slate-600 leading-relaxed font-medium mb-8 text-base">
                      {faq.a}
                    </p>
                  </div>
                  {onSelectTool && (
                    <button 
                      onClick={() => onSelectTool(faq.link)}
                      className="inline-flex items-center gap-3 text-[10px] font-black text-white bg-slate-900 px-6 py-3.5 rounded-2xl hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200 uppercase tracking-widest"
                    >
                      {faq.linkText} <span>→</span>
                    </button>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <ToolSources
        checked="December 24, 2026"
        items={[
          { label: 'IRS Rev. Proc. 2025-32 (2026 tax amounts)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
          { label: 'IRS Rev. Proc. 2026-35 (2027 tax amounts)', url: 'https://www.irs.gov/pub/irs-drop/rp-26-35.pdf' },
          { label: 'IRS 2026 Form 1040-ES (estimated tax rules and dates)', url: 'https://www.irs.gov/pub/irs-pdf/f1040es.pdf' },
          { label: 'IRS Notice 2025-67 and Notice 2026-66 (retirement limits)', url: 'https://www.irs.gov/pub/irs-drop/n-26-66.pdf' },
          { label: 'IRS Rev. Proc. 2026-26 (2027 premium tax credit table)', url: 'https://www.irs.gov/pub/irs-drop/rp-26-26.pdf' },
        ]}
      />
    </div>
  );
};

export default FAQ;
