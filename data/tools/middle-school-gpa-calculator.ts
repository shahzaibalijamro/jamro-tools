import type { ToolConfig } from "./types";

export const middleSchoolGpaCalculator: ToolConfig = {
  slug: "middle-school-gpa-calculator",
  title: "Middle School GPA Calculator",
  description:
    "Calculate your semester GPA by entering course grades and credits. Ideal for middle school students tracking academic progress toward high school honors.",
  category: "educational",
  customComponent: "MiddleSchoolGpaCalculator",
  pageContent: {
    blocks: [
      {
        type: "text",
        heading: "About the Middle School GPA Calculator.",
        paragraphs: [
          "Middle school is a critical transitional period where students learn the study habits they will carry into high school and beyond. However, trying to figure out an overall grade average by looking at a report card full of mixed letters and percentages can be confusing. The JamroTools Middle School GPA Calculator is a fast, streamlined web utility designed to instantly convert your letter or percentage grades into a standard 4.0 Grade Point Average.",
          "Operating entirely online, this tool removes the guesswork from academic tracking. By simply selecting your grades for each class, the calculator processes the math in real-time within your browser, providing an accurate, immediate snapshot of your current academic standing without requiring any manual math or complicated spreadsheets.",
        ],
      },
      {
        type: "text",
        heading: "Build a Foundation for High School Success",
        paragraphs: [
          "Understanding how a GPA works before high school is one of the best ways to set a student up for long-term academic success. Using this calculator helps parents and students transform confusing report cards into actionable educational data.",
          "Whether you are a parent reviewing a mid-term progress report or a student aiming for the middle school honor roll, this calculator provides the precise academic data required to reach your educational goals.",
        ],
        bullets: [
          "Track Academic Progress: Instantly see how a single low grade in math or science brings down an overall average, allowing you to identify exactly where tutoring or extra study time is needed.",
          "Qualify for Advanced Placements: Many high schools use 7th and 8th-grade GPAs to determine which students are eligible for freshman Honors, Advanced Placement (AP), or accelerated STEM tracks.",
          "Master the GPA System: By learning how Grade Points are calculated now, students will not be caught off guard when their grades officially begin counting toward college admissions in the 9th grade.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a middle school GPA calculator?",
        a: "A middle school GPA (Grade Point Average) calculator is a digital educational tool that converts a student's individual class grades into a single, standardized numerical value. By assigning a specific point value to every letter grade earned and averaging them together, the tool provides a clear, overall metric of a student's academic performance on a standard 4.0 scale.",
      },
      {
        q: "What is the plain-text formula for calculating a GPA?",
        a: "The mathematical formula for finding a standard unweighted GPA is:\nGPA = Total Grade Points / Total Number of Classes\nTo do this manually, you must first convert every letter grade into its corresponding point value (e.g., an A is 4 points, a B is 3 points). Add all of those points together to find your \"Total Grade Points,\" and then divide that number by the total number of classes you took.",
      },
      {
        q: "What is the standard middle school grading scale?",
        a: "Most middle schools across the United States use a standard unweighted 4.0 grading scale. The standard point conversions are:\n* A (90-100%): 4.0 points\n* B (80-89%): 3.0 points\n* C (70-79%): 2.0 points\n* D (60-69%): 1.0 point\n* F (0-59%): 0.0 points",
      },
      {
        q: "Does a middle school GPA matter for college admissions?",
        a: "No. Colleges and universities only look at your high school transcript, which includes your grades from 9th through 12th grade. Your middle school GPA is essentially a \"practice run.\" However, a strong middle school GPA is still highly important because it dictates whether you are placed in the advanced high school classes that colleges do care about.",
      },
      {
        q: "Do middle school grades go on my high school transcript?",
        a: "Generally, standard middle school classes do not appear on a high school transcript. There is one major exception: if a middle school student takes a verified high school-level course (such as Algebra I, Geometry, or a high school-level Foreign Language), the grade for that specific class often carries over to the high school transcript and affects their permanent high school GPA.",
      },
      {
        q: "Do middle schools use weighted or unweighted GPAs?",
        a: "The vast majority of middle schools use an unweighted GPA, meaning the highest possible score is a 4.0, and all classes are treated equally. Weighted GPAs (which go up to a 5.0) are usually reserved for high schools to reward students for taking highly rigorous, college-level Advanced Placement (AP) or International Baccalaureate (IB) courses.",
      },
      {
        q: "Are electives included in my middle school GPA?",
        a: "Yes, unless your specific school district states otherwise, elective classes like Physical Education, Art, Band, and Computer Science count toward your overall GPA exactly the same as core classes like English, Math, and Science. Getting an 'A' in Art provides the exact same 4.0 grade points as getting an 'A' in History.",
      },
      {
        q: "Why is my calculated GPA slightly different from my official report card?",
        a: "If the online calculator gives you a slightly different number than your official report card, it is likely due to \"credit weighting.\" Some middle schools assign different credit values to different classes. For example, a core math class that meets every day might be worth 1.0 credits, while a health class that only meets twice a week might be worth 0.5 credits. Check your school's specific student handbook to see if they use variable class credits.",
      },
    ],
  },
};
