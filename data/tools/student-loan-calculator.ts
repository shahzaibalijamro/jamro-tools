import type { ToolConfig } from "./types";

export const studentLoanCalculator: ToolConfig = {
  slug: "student-loan-calculator",
  title: "Student Loan Calculator",
  description:
    "Compare Standard, Tiered Standard, IBR, and RAP student loan repayment estimates side by side.",
  category: "financial",
  customComponent: "StudentLoanCalculator",
  metadata: {
    title: "Student Loan Calculator - Standard vs. Income-Driven Plans",
    description:
      "Compare Standard, Tiered Standard, IBR, and RAP student loan payments and projected costs using your balance, interest rate, and income.",
  },
  pageContent: {
    blocks: [
      {
        type: "text",
        heading: "About the Student Loan Calculator",
        paragraphs: [
          "Compare the monthly payment and long-term cost of Standard, Tiered Standard, IBR, and RAP repayment approaches. Fixed-plan calculations use standard loan amortization, while income-driven figures are estimates based on the income information entered.",
          "Lower income-driven payments can improve monthly cash flow but may extend repayment and increase accumulated interest. Confirm eligibility and current program terms with Federal Student Aid or your loan servicer.",
        ],
      },
    ],
    faq: [
      {
        q: "How does a student loan repayment calculator work?",
        a: "Fixed plans use the standard amortization formula. Income-driven plans estimate payments from income and household inputs, but actual payments are recalculated using current program rules and tax information.",
      },
      {
        q: "Which repayment plan costs the least?",
        a: "Standard repayment generally minimizes total interest because it pays the balance off over ten years. Income-driven plans prioritize monthly affordability and potential forgiveness.",
      },
      {
        q: "Are income-driven forgiveness amounts taxable?",
        a: "Under the rules described in the source article, IDR forgiveness beginning in 2026 may be federally taxable, while qualifying PSLF forgiveness remains federally tax-free. Verify current rules before enrolling.",
      },
      {
        q: "What happened to the SAVE plan?",
        a: "The article states that SAVE was eliminated under the 2025 legislation and that RAP becomes available as the replacement income-driven option for new borrowers beginning in July 2026.",
      },
    ],
  },
};
