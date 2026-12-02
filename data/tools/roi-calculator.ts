import type { ToolConfig } from "./types";

export const roiCalculator: ToolConfig = {
  slug: "roi-calculator",
  title: "ROI Calculator",
  description:
    "Calculate return on investment, annualized ROI, and gross, operating, and net profit margins.",
  category: "financial",
  customComponent: "RoiCalculator",
  metadata: {
    title: "ROI Calculator - Return on Investment & Profit Margin",
    description:
      "Calculate simple and annualized ROI, plus gross, operating, and net profit margins for any investment or business scenario.",
  },
  pageContent: {
    blocks: [
      {
        type: "text",
        heading: "About the ROI Calculator",
        paragraphs: [
          "ROI measures capital efficiency: how much you earned relative to what you invested. Profit margin measures revenue efficiency: how much of each revenue dollar remains after costs.",
          "Use ROI for investment and go/no-go decisions. Use gross, operating, and net margin to locate pricing, overhead, and bottom-line efficiency problems. Together they provide a fuller business diagnosis.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the difference between ROI and profit margin?",
        a: "ROI measures the return earned relative to capital invested. Profit margin measures the percentage of revenue retained after specified costs. ROI is capital-focused; margin is revenue-focused.",
      },
      {
        q: "Can ROI be higher than 100%?",
        a: "Yes. A 200% ROI means the gain was twice the original investment, in addition to receiving the original capital back.",
      },
      {
        q: "What is a good profit margin for a small business?",
        a: "Good margins vary by industry. Compare your gross, operating, and net margins with businesses in the same sector rather than using one universal target.",
      },
      {
        q: "How is annualized ROI calculated?",
        a: "Annualized ROI is (1 + simple ROI) raised to the power of 1 divided by the number of years, minus 1. It makes investments with different holding periods easier to compare.",
      },
    ],
  },
};
