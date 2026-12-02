import type { ToolConfig } from "./types";

export const fourOhOneKPlanner: ToolConfig = {
  slug: "401k-planner",
  title: "401(k) Planner",
  description:
    "Project your 401(k) balance, employer match, investment growth, and retirement income using compound growth.",
  category: "financial",
  customComponent: "FourOhOneKPlanner",
  metadata: {
    title: "401(k) Planner - Retirement Savings & Employer Match Calculator",
    description:
      "Project your 401(k) balance, employer match, compound growth, and estimated retirement income.",
  },
  pageContent: {
    blocks: [
      {
        type: "text",
        heading: "About the 401(k) Planner",
        paragraphs: [
          "The planner compounds your current balance, annual contributions, and employer match over your working years. A 15% combined savings rate is a common benchmark, and contributing enough to capture the full match is the first priority.",
          "Results are estimates based on your return assumption. Actual market returns vary, so test conservative and optimistic scenarios before making retirement decisions.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a 401(k) calculator?",
        a: "It projects your retirement balance by applying compound growth to your current balance, contributions, employer match, return assumption, and years until retirement.",
      },
      {
        q: "What is the 4% rule?",
        a: "The 4% rule estimates sustainable first-year retirement withdrawals. A $1,000,000 balance would support about $40,000 per year, or $3,333 per month, before taxes.",
      },
      {
        q: "What if I am behind on retirement savings?",
        a: "Increase contributions gradually, capture the full employer match, consider catch-up contributions, and model a later retirement date or different return assumptions.",
      },
    ],
  },
};
