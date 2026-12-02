import type { ToolConfig } from "./types";

export const creditCardPayoffCalculator: ToolConfig = {
  slug: "credit-card-payoff-calculator",
  title: "Credit Card Payoff Calculator",
  description:
    "Compare minimum payments, debt avalanche, and debt snowball strategies to pay off credit card debt faster.",
  category: "financial",
  customComponent: "CreditCardPayoffCalculator",
  metadata: {
    title: "Credit Card Payoff Calculator - Avalanche vs. Snowball",
    description:
      "Compare credit card payoff timelines and interest using minimum payments, debt avalanche, or debt snowball strategies.",
  },
  pageContent: {
    blocks: [
      {
        type: "text",
        heading: "About the Credit Card Payoff Calculator",
        paragraphs: [
          "Compare minimum payments, debt avalanche, and debt snowball strategies across up to three cards. Avalanche attacks the highest APR first to minimize interest; snowball attacks the smallest balance first for faster account wins.",
          "The projection assumes constant APRs, no new charges, and a consistent payment. Actual card issuers may calculate interest daily using different statement-cycle timing and fees.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a credit card payoff calculator?",
        a: "It projects the payoff time and interest cost for one or more balances under a chosen monthly payment and payoff strategy.",
      },
      {
        q: "Should I use avalanche or snowball?",
        a: "Avalanche targets the highest APR and usually minimizes interest. Snowball targets the smallest balance first and can provide faster motivational wins.",
      },
      {
        q: "How does credit card interest get calculated?",
        a: "This calculator uses the daily periodic rate, APR divided by 365, applied over a 30-day billing cycle before payments are allocated.",
      },
      {
        q: "Does the calculator include new charges or fees?",
        a: "No. Projections assume no new charges, constant APRs, and consistent monthly payments. Actual issuer terms may produce different results.",
      },
    ],
  },
};
