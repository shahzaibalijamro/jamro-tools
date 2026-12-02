import type { ToolConfig } from "./types";

export const homeAffordabilityCalculator: ToolConfig = {
  slug: "home-affordability-calculator",
  title: "Home Affordability Calculator",
  description:
    "High-precision financial analysis tool to determine your purchasing power based on debt-to-income ratios and real-time ownership costs.",
  category: "financial",
  customComponent: "HomeAffordabilityCalculator",
  pageContent: {
    blocks: [
      {
        type: "text",
        heading: "About the Home Affordability Calculator",
        paragraphs: [
          "Before you fall in love with a property listing or start attending open houses, you need to know exactly what your budget can handle. The JamroTools Home Affordability Calculator is a comprehensive financial utility designed to help you determine your true purchasing power. Operating entirely online directly in your browser, this tool processes your income, debts, and local market factors to generate a realistic maximum home price without requiring any offline downloads or personal data collection.",
          "Rather than just calculating a basic mortgage payment, this tool looks at your complete financial picture. By entering your annual household income, monthly debts, estimated down payment, and current interest rates, the calculator instantly evaluates your financial health the same way a mortgage lender would, giving you a safe and accurate target price for your home search.",
        ],
      },
      {
        type: "text",
        heading: "Optimize Your Home Search",
        paragraphs: [
          "Understanding your maximum affordability is the most important step in the real estate process. Using this calculator helps you transition from dreaming about homeownership to executing a financially sound plan.",
          "Whether you are a first-time homebuyer preparing for pre-approval or an experienced owner looking to upgrade, this calculator provides the exact financial data required to buy with confidence.",
        ],
        bullets: [
          "Determine Your Maximum Purchase Price: Instantly translate your current salary and monthly expenses into a concrete maximum home value so you only look at houses you can actually afford.",
          "Factor in the True Costs: Go beyond the base principal and interest by factoring in property taxes, homeowners insurance, HOA fees, and potential Private Mortgage Insurance (PMI) to see your actual monthly obligation.",
          "Protect Your Debt-to-Income Ratio: See exactly how your existing car loans, student loans, and credit card minimums restrict your borrowing power, helping you decide if you need to pay down debt before buying.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a home affordability calculator?",
        a: "A home affordability calculator is a digital real estate tool that estimates the maximum home price a person can comfortably afford to buy. By analyzing your gross income, existing monthly debts, available down payment, and current mortgage interest rates, the tool calculates a safe maximum monthly housing payment and translates that into an overall target purchase price.",
      },
      {
        q: "What is the 28/36 rule in real estate?",
        a: "The 28/36 rule is the gold standard used by mortgage lenders to determine housing affordability. The rule states that a household should spend a maximum of 28% of its gross (pre-tax) monthly income on total housing expenses. Furthermore, no more than 36% of the gross monthly income should go toward total debt (housing plus car loans, credit cards, student loans).",
      },
      {
        q: "What is a Debt-to-Income (DTI) ratio?",
        a: "Your Debt-to-Income (DTI) ratio compares your total monthly debt payments to your gross monthly income. Lenders use this to measure your ability to manage monthly payments. If your DTI is too high (typically above 43%), lenders will view you as a high-risk borrower.",
      },
      {
        q: "How does my down payment affect home affordability?",
        a: "A larger down payment drastically impacts what you can afford. It reduces the total money borrowed, lowering monthly payments. Putting down at least 20% of the purchase price also eliminates Private Mortgage Insurance (PMI), freeing up more budget for the house itself.",
      },
      {
        q: "What are the hidden costs of homeownership?",
        a: "Beyond the base mortgage (Principal and Interest), you must include property taxes, homeowners insurance, and Homeowners Association (HOA) fees. You should also budget 1% to 2% of the home's value annually for maintenance.",
      },
      {
        q: "Does a home affordability calculator guarantee mortgage pre-approval?",
        a: "No. It provides a highly educated estimate. To get officially pre-approved, a licensed lender must pull your credit score, verify employment, and review bank statements.",
      },
      {
        q: "How do rising interest rates impact my budget?",
        a: "Interest rates have a massive impact. When rates rise, more of your payment goes toward interest rather than the principal. Even a 1% increase in mortgage rates can reduce your total purchasing power by tens of thousands of dollars.",
      },
    ],
  },
};
