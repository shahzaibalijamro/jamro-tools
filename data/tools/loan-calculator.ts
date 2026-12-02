import type { ToolConfig } from "./types";

export const loanCalculator: ToolConfig = {
  slug: "loan-calculator",
  title: "Loan Calculator",
  description:
    "Plan your financial future with our precise loan estimator. Adjust parameters to see your monthly payments, interest totals, and payoff timeline.",
  category: "financial",
  customComponent: "LoanCalculator",
  pageContent: {
    blocks: [
      {
        type: "text",
        heading: "About the Loan Calculator",
        paragraphs: [
          "Borrowing money—whether for a new vehicle, a personal emergency, or a small business expansion—requires absolute financial clarity. The JamroTools Loan Calculator is a precision financial utility designed to instantly compute your future monthly payments, total interest costs, and full loan payoff schedule. Built as a fast, privacy-first web tool, it processes complex financial mathematics directly within your browser, ensuring you get real-time answers without exposing your personal financial data.",
          "Rather than relying on a lender's vague estimates or confusing terms, you can input your exact loan amount, interest rate, and repayment term to see exactly how much your debt will cost. By breaking down the true lifetime cost of a loan, this calculator empowers you to compare different lending offers side-by-side, negotiate better terms, and borrow with total confidence.",
        ],
      },
      {
        type: "text",
        heading: "Take Control of Your Debt Strategy",
        paragraphs: [
          "Understanding the mechanics of a loan is the best way to protect your personal net worth. When you use this calculator, you transform complex banking terms into a clear, actionable budget.",
          "Whether you are evaluating a personal loan to consolidate credit card debt or calculating the monthly costs of a new auto loan, this tool provides the exact financial data required to make a smart borrowing decision.",
        ],
        bullets: [
          "Determine Fixed Monthly Costs: Instantly calculate your exact monthly payment obligation so you can accurately adjust your household budget before signing any paperwork.",
          "Analyze Total Lifetime Interest: Look beyond the monthly payment to see exactly how much money the bank is charging you in interest over the full lifespan of the loan.",
          "Optimize Your Loan Term: Easily test scenarios to see how shortening your loan (e.g., 3 years instead of 5 years) raises your monthly payment but saves you thousands of dollars in total interest.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a loan calculator?",
        a: "A loan calculator is an automated digital finance tool that determines your exact monthly payment and total interest costs based on a specific set of borrowing variables. By entering the total amount you wish to borrow (the principal), the annual interest rate, and the length of the loan (the term), the tool instantly computes your payment schedule so you can evaluate the affordability of the debt.",
      },
      {
        q: "What is the difference between a loan's Principal and Interest?",
        a: "Every loan payment is divided into two parts. The Principal is the actual amount of money you borrowed from the lender; paying this down reduces your total debt balance. The Interest is the fee the lender charges you for the privilege of borrowing their money, calculated as a percentage of your remaining principal balance.",
      },
      {
        q: "What is the difference between an Interest Rate and an APR?",
        a: "The Interest Rate is the base percentage the lender charges you to borrow the money. The APR (Annual Percentage Rate) is a broader, more accurate metric that includes the base interest rate plus any mandatory lender fees, origination fees, and closing costs. When comparing two loan offers, always compare the APR, as it reflects the true total cost of borrowing the money.",
      },
      {
        q: "How does a loan term affect my monthly payments?",
        a: "The \"term\" is the amount of time you have to pay the loan back. A longer term (like 72 months) spreads your debt out, resulting in lower, more affordable monthly payments—but it significantly increases the total interest you will pay over time. A shorter term (like 36 months) forces a much higher monthly payment but drastically reduces the total interest you pay to the bank.",
      },
      {
        q: "What is loan amortization?",
        a: "Amortization is the financial process of paying off debt through a schedule of fixed, equal monthly payments over a specific period. In an amortized loan, your early payments are heavily weighted toward paying off the interest. As the months pass and your principal balance shrinks, a larger percentage of your fixed monthly payment automatically shifts toward paying down the actual principal.",
      },
      {
        q: "What is the plain-text formula for calculating a monthly loan payment?",
        a: "To manually calculate the fixed monthly payment for an amortized loan, financial institutions use a complex equation utilizing the principal (P), the monthly interest rate (r), and the total number of months (n). The plain-text formula is:\nMonthly Payment = [ P * (r * (1 + r)^n) ] / [ ((1 + r)^n) - 1 ]\nBecause this formula requires calculating exponents (represented by the ^ symbol), using an automated online calculator is the safest way to guarantee accuracy and avoid manual math errors.",
      },
      {
        q: "Will paying extra each month save me money?",
        a: "Yes. If your lender does not charge prepayment penalties, making extra payments directly reduces your core principal balance. Because your monthly interest charge is calculated based on how much principal you owe, reducing that balance early means you will pay less interest over the life of the loan and pay off your debt months or even years ahead of schedule.",
      },
      {
        q: "Does using an online loan calculator affect my credit score?",
        a: "No, using an online calculator does not affect your credit score in any way. Calculators do not require your personal information or Social Security Number, and they do not trigger a \"hard inquiry\" or a \"soft pull\" on your credit report. They are simply mathematical utilities that run hypothetical numbers to help you budget safely.",
      },
    ],
  },
};
