import type { Article } from "@/types/content";

export const articles: Article[] = [
  {
    slug: "writing-requirements-that-reduce-ambiguity",
    title: "Writing Requirements That Reduce Ambiguity",
    category: "Requirement Engineering",
    description: "A practical approach to making requirements testable, readable, and useful for delivery teams.",
    date: "2026-02-18",
    readingTime: "6 min read",
    cover: "/images/article-requirements.svg",
    sections: [
      {
        heading: "Start With The Decision",
        body: ["A requirement is useful when it helps someone make a better decision. Before writing fields and screens, I clarify what decision the requirement supports, who owns it, and what evidence is needed."],
      },
      {
        heading: "Make The Rule Observable",
        body: ["Ambiguity hides in words like quickly, normally, or sufficient. I replace vague language with conditions, examples, exceptions, and acceptance criteria that can be tested."],
      },
      {
        heading: "Keep Context Nearby",
        body: ["Teams move faster when requirements include the business reason, impacted users, constraints, and links to supporting artifacts. Good documentation reduces repeated meetings."],
      },
    ],
  },
  {
    slug: "ai-for-business-analysis",
    title: "Where AI Helps Business Analysts",
    category: "AI for Business Analyst",
    description: "How AI can support discovery synthesis, documentation drafts, and stakeholder communication without replacing judgment.",
    date: "2026-03-12",
    readingTime: "5 min read",
    cover: "/images/article-ai.svg",
    sections: [
      {
        heading: "Synthesis, Not Ownership",
        body: ["AI is useful for organizing notes, extracting themes, and drafting first-pass artifacts. The BA still owns context, trade-offs, stakeholder trust, and final judgment."],
      },
      {
        heading: "Better Questions",
        body: ["A strong AI workflow helps generate missing-question lists, edge cases, and alternate interpretations before a stakeholder review."],
      },
      {
        heading: "Validation Is The Work",
        body: ["Generated requirements should be validated against source evidence, business rules, and delivery constraints. AI makes review more important, not less."],
      },
    ],
  },
  {
    slug: "from-process-map-to-product-insight",
    title: "From Process Map To Product Insight",
    category: "Product Management",
    description: "Using process analysis to find product opportunities, not only document current operations.",
    date: "2026-04-09",
    readingTime: "7 min read",
    cover: "/images/article-process.svg",
    sections: [
      {
        heading: "Look For Repeated Friction",
        body: ["A process map reveals more than sequence. It shows handoffs, delays, rework, duplicate data entry, and decisions that users make outside the system."],
      },
      {
        heading: "Separate Policy From Habit",
        body: ["Some steps exist because policy requires them. Others exist because the system does not support the real workflow. Product insight begins when those are separated."],
      },
      {
        heading: "Turn Findings Into Options",
        body: ["The best output is not a prettier diagram. It is a set of solution options with impact, risk, and implementation considerations."],
      },
    ],
  },
];
