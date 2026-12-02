import type { ToolConfig } from "./types";

export const incomeTaxCalculator: ToolConfig = {
  slug: "income-tax-calculator",
  title: "Income Tax Calculator",
  description:
    "Estimate your 2026 federal income tax, effective rate, marginal rate, and refund or balance due.",
  category: "financial",
  customComponent: "IncomeTaxCalculator",
  metadata: {
    title: "Income Tax Calculator - 2026 Federal Brackets, Deductions & Withholding",
    description:
      "Estimate your 2026 federal income tax, taxable income, effective rate, marginal rate, and projected refund or balance due.",
  },
  pageContent: {
    blocks: [
      {
        type: "text",
        heading: "About the Income Tax Calculator",
        paragraphs: [
          "Estimate your 2026 federal income tax by entering gross income, filing status, retirement contributions, deductions, withholding, and credits. The calculator applies each progressive bracket to the income layer it covers, then reports taxable income, marginal rate, effective rate, and your projected refund or balance due.",
          "Tax figures use the 2026 IRS bracket thresholds and standard deductions described in the guide. Actual liability can vary with other income, itemized deductions, credits, state taxes, and changing tax law.",
        ],
      },
      {
        type: "text",
        heading: "How the estimate works",
        paragraphs: [
          "Gross income is reduced by eligible above-the-line contributions and your selected deduction to find taxable income. Each bracket rate is then applied only to the dollars in that bracket, so your marginal rate is not the rate applied to every dollar.",
        ],
        bullets: [
          "Compare standard and itemized deductions",
          "See how retirement contributions change taxable income",
          "Check whether withholding is on track",
        ],
      },
    ],
    faq: [
      {
        q: "What is an income tax calculator?",
        a: "It estimates federal income tax by subtracting deductions from gross income, applying progressive 2026 tax brackets, and comparing the result with your withholding.",
      },
      {
        q: "Is an income tax calculator accurate?",
        a: "The calculation is mathematically exact for the inputs and 2026 brackets provided, but actual returns may differ because of credits, AMT, additional income, and other tax rules.",
      },
      {
        q: "What is the difference between a deduction and a credit?",
        a: "A deduction reduces taxable income. A credit reduces the tax bill directly, dollar for dollar, and is generally more valuable than an equal deduction.",
      },
      {
        q: "How can I reduce taxable income in 2026?",
        a: "Common options include traditional 401(k) contributions, traditional IRA contributions, HSA contributions, and eligible above-the-line adjustments.",
      },
    ],
  },
};
