import type { ToolConfig } from "./types";

export const netWorthCalculator: ToolConfig = {
  slug: "net-worth-calculator",
  title: "Net Worth Calculator",
  description:
    "Calculate your net worth by adding assets, subtracting liabilities, and comparing your result with age-based benchmarks.",
  category: "financial",
  customComponent: "NetWorthCalculator",
  metadata: {
    title: "Net Worth Calculator - Assets, Liabilities & Age Benchmark",
    description:
      "Calculate your net worth instantly by totaling assets, subtracting liabilities, and comparing your result with 2026 age-based median benchmarks.",
  },
  pageContent: {
    blocks: [
      {
        type: "text",
        heading: "About the Net Worth Calculator",
        paragraphs: [
          "Net worth is total assets minus total liabilities. Enter current market values for what you own and current payoff balances for what you owe to create a dated snapshot of your financial position.",
          "For meaningful progress, repeat the same calculation quarterly or annually using the same categories and methodology. Compare your result with your age-group median, but pay closest attention to whether the number is growing over time.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a net worth calculator?",
        a: "A net worth calculator totals your current assets and subtracts outstanding liabilities. The result may be positive, zero, or negative, and can be compared with the median for your age group.",
      },
      {
        q: "Is negative net worth bad?",
        a: "No. Negative net worth is common for younger adults, especially when student loans outweigh early assets. The direction of your year-over-year trend matters most.",
      },
      {
        q: "How often should I calculate my net worth?",
        a: "Quarterly is a useful cadence for most people, while an annual calculation is the minimum needed for a meaningful year-over-year comparison.",
      },
      {
        q: "How accurate is the calculation?",
        a: "The arithmetic is exact; accuracy depends on entering current market values for assets and current payoff balances for debts.",
      },
    ],
  },
};
