import type { ToolConfig } from "./types";

export const ageDifferenceCalculator: ToolConfig = {
  slug: "age-difference-calculator",
  title: "Age Difference Calculator",
  description:
    "Calculate precise age gaps between two individuals. Accounts for leap years and varying month lengths for mathematical accuracy.",
  category: "date-time",
  customComponent: "AgeDifferenceCalculator",
  pageContent: {
    blocks: [
      {
        type: "text",
        heading: "About the Age Difference Calculator.",
        paragraphs: [
          "Comparing two dates of birth manually can be surprisingly complex when you factor in varying month lengths and leap years. The JamroTools Age Difference Calculator is a precision web utility designed to instantly compute the exact chronological gap between two individuals, events, or historical dates. Built for speed and accuracy, this online tool calculates the difference down to the exact year, month, and day.",
          "Whether you are comparing ages for a relationship, verifying age gaps for legal documentation, or conducting genealogical research, this calculator eliminates manual counting errors. By simply entering two dates, our tool runs the calendar logic instantly in your browser, providing a clear, formatted breakdown of the exact time that separates them.",
        ],
      },
      {
        type: "text",
        heading: "Perfect for Everyday and Professional Use",
        paragraphs: [
          "Understanding the precise age gap between two dates is useful across multiple scenarios. When you use this calculator, you instantly turn raw calendar dates into readable chronological data.",
          "Whether you are settling a friendly debate or processing official documents, this calculator gives you the exact chronological data you need in seconds.",
        ],
        bullets: [
          "Relationship & Compatibility Tracking: Quickly determine the exact age gap between you and your partner down to the day.",
          "Genealogical & Historical Research: Accurately calculate the time between the births of historical figures or ancestors without manually tracking centuries of leap years.",
          "Legal & Administrative Verification: Ensure age differences meet specific legal thresholds for contracts, guardianship, or insurance policies.",
        ],
      },
    ],
    faq: [
      {
        q: "What is an age difference calculator?",
        a: "An age difference calculator is an automated digital tool that determines the exact span of time between two distinct dates, most commonly two dates of birth. Instead of just subtracting birth years, the calculator accounts for specific months, varying days in a month, and leap years to provide a highly accurate age gap expressed in years, months, and days.",
      },
      {
        q: "How do you calculate the exact age difference between two people manually?",
        a: "To calculate the age difference manually, you must align both birth dates and subtract the older person's date from the younger person's date.\n* First, subtract the days. If the younger person's day is smaller, borrow a month (typically 30 or 31 days) to complete the subtraction.\n* Next, subtract the months. If you need to borrow, take 12 months from the year column.\n* Finally, subtract the years. Using an online calculator bypasses this complex borrowing process and prevents human error.",
      },
      {
        q: "Does this calculator account for leap years?",
        a: "Yes, a high-quality age difference calculator automatically factors in leap years. A leap year adds an extra day (February 29) to the calendar every four years. If the time span between your two dates includes a leap year, the calculator adjusts the total day count internally so your final age gap is 100% historically and mathematically accurate.",
      },
      {
        q: "What is the mathematical formula for finding an age gap?",
        a: "In plain text, the basic chronological formula for finding an age gap is:\nAge Gap = Younger Person's Date of Birth - Older Person's Date of Birth\nWhen doing simple year-only math, you just subtract the older birth year from the younger birth year (e.g., 1995 - 1990 = 5 years). However, for precise dates, borrowing days and months is required, which is why digital calculators are preferred.",
      },
      {
        q: "What is the \"half your age plus seven\" rule?",
        a: "The \"half your age plus seven\" rule is a popular societal formula used to determine the socially acceptable minimum age of a dating partner. The plain text formula is:\nMinimum Partner Age = (Your Current Age / 2) + 7\nFor example, if you are 30 years old, half your age is 15. Add 7, and the rule suggests your youngest acceptable partner is 22. This calculator can help you determine your exact age gap to see where you fall within this cultural rule.",
      },
      {
        q: "Can I calculate the age difference between someone who is alive and someone who has passed away?",
        a: "Yes. The calculator strictly measures the time between two specific dates, regardless of life status. You simply enter the deceased person's date of birth as one input, and the living person's date of birth as the second input. The tool will output the exact chronological gap between when those two individuals were born.",
      },
      {
        q: "Why do some calculators show age difference in total days?",
        a: "Showing an age difference in total days (e.g., \"1,500 days apart\") removes the variability of months, which can have 28, 29, 30, or 31 days. Total days provide an absolute, unified measurement of time. This is often used by statisticians, programmers, and medical professionals who require a standardized unit of time rather than a conversational \"years and months\" format.",
      },
      {
        q: "Is the age difference calculator only for human ages?",
        a: "No, you can use the age difference calculator for any two dates in history. You can use it to find the age gap between two pets, the time between the construction of two historical monuments, or the difference between the founding dates of two companies. As long as you have a starting date and an ending date, the tool will calculate the gap.",
      },
    ],
  },
};
