import type { ToolConfig } from "./types";

export const wordCounterCalculator: ToolConfig = {
  slug: "word-counter",
  title: "Word Counter",
  description:
    "Count words, characters, sentences, and estimated reading time instantly. Paste text and get live statistics — fast, private, and browser-based.",
  category: "text-tools",
  customComponent: "WordCounterCalculator",
  pageContent: {
    blocks: [
      {
        type: "text",
        heading: "About the Word Counter.",
        paragraphs: [
          "Whether you are drafting an SEO-optimized article, a university research paper, or a targeted social media campaign, hitting the right length is critical for your success. The JamroTools Word Counter is a precision text-analysis utility designed to give you an instant, comprehensive breakdown of your content. Built as a fully online platform that relies on your active internet connection, this tool processes your text directly in your browser, delivering lightning-fast, real-time results without the need for offline software or bulky word processors.",
          "Instead of just giving you a single number, this tool provides a complete x-ray of your text. By simply pasting your content into the interface, you instantly see your total word count, character count (both with and without spaces), and sentence structure metrics, allowing you to edit and format your content with total confidence.",
        ],
      },
      {
        type: "text",
        heading: "Optimize Your Writing for Every Platform",
        paragraphs: [
          "Different platforms demand different content lengths. Using this online calculator helps you tailor your writing to meet strict external guidelines.",
          "Whether you are a copywriter auditing a landing page or a student finalizing a thesis, this word counter gives you the exact typographical data required to publish perfectly formatted text.",
        ],
        bullets: [
          "SEO & Content Marketing: Hit exact word count targets to satisfy search engine algorithms and ensure your title tags and meta descriptions stay within Google’s strict character display limits.",
          "Academic & Professional Writing: Verify that your essays, grant proposals, and professional reports meet the minimum or maximum length requirements set by professors or publishers.",
          "Social Media Management: Prevent your text from being truncated by tracking platform-specific character limits for platforms like X (Twitter), LinkedIn, and Instagram.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a word counter tool?",
        a: "A word counter is a digital text-analysis tool that automatically calculates the total number of words, characters, sentences, and paragraphs within a given piece of text. It is used by writers, editors, students, and SEO professionals to ensure their content meets specific length requirements or stays within platform-imposed character limits.",
      },
      {
        q: "What is the exact difference between word count and character count?",
        a: "Word count measures the total number of complete words in your text, regardless of how long those individual words are. Character count measures every single keystroke you make. For example, the phrase \"Search Engine Optimization\" is exactly 3 words long, but it has a character count of 26 (including the spaces between the words).",
      },
      {
        q: "Why do some character counts include spaces while others do not?",
        a: "Most writing platforms and databases view a space as a distinct keystroke, which is why \"Characters (with spaces)\" is the standard metric used for social media limits and database entry fields. However, \"Characters (without spaces)\" is occasionally used in specific academic assignments, translation billing, or coding environments to measure the raw density of the actual text without formatting gaps.",
      },
      {
        q: "How does a software tool actually count words?",
        a: "Digital word counters use a simple parsing algorithm to identify words. The software looks for \"delimiters\"—which are usually spaces, line breaks, or specific punctuation marks like hyphens. Every time the algorithm detects a cluster of letters or numbers separated by a space, it registers that cluster as one single word.",
      },
      {
        q: "What is the ideal word count for an SEO blog post?",
        a: "While there is no single magic number that guarantees a number-one ranking, comprehensive SEO data suggests that the ideal word count for a standard, informative blog post is typically between 1,500 and 2,000 words. Long-form content tends to perform better in organic search because it allows for greater topic depth, naturally includes more semantic keywords, and earns more backlinks.",
      },
      {
        q: "What are the standard character limits for Google search results?",
        a: "To ensure your web pages look clean on a search engine results page (SERP) without being cut off with an ellipsis (...), you must adhere to strict character limits. An SEO Title Tag should generally stay under 60 characters. A Meta Description should generally stay between 150 and 160 characters.",
      },
      {
        q: "What are the character limits for major social media platforms?",
        a: "Every social media platform enforces its own character limits to control how content is displayed to users. As a general rule:\n* X (formerly Twitter): 280 characters for standard users.\n* LinkedIn: 3,000 characters for a standard post.\n* Instagram: 2,200 characters for a caption (though it truncates in the feed after about 125 characters).",
      },
      {
        q: "Is it safe to paste confidential documents into an online word counter?",
        a: "Yes. The Word Counter processes text directly in your browser. Your text is not uploaded, saved, or sent to an external server.",
      },
    ],
  },
};
