export type LinkItem = { label: string; href: string };

export type Locale = "vi" | "en";
export type LocalizedText = Record<Locale, string>;
// Existing portfolio entries can be translated incrementally without breaking the UI.
export type LocalizedValue = string;

export type Project = {
  slug: string;
  title: LocalizedValue; industry: LocalizedValue; role: LocalizedValue; duration: LocalizedValue;
  description: LocalizedValue; challenge: LocalizedValue; contribution: LocalizedValue[];
  deliverables: string[]; technologies: string[];
  overview: LocalizedValue; businessContext: LocalizedValue; problem: LocalizedValue;
  users: LocalizedValue[]; discovery: LocalizedValue[]; analysis: LocalizedValue[];
  solution: LocalizedValue; outcome: LocalizedValue; lessons: LocalizedValue[];
};

export type CaseStudy = {
  slug: string;
  title: LocalizedValue; category: LocalizedValue; summary: LocalizedValue; context: LocalizedValue;
  businessProblem: LocalizedValue; stakeholders: LocalizedValue[]; userProblems: LocalizedValue[];
  currentProcess: LocalizedValue[]; painPoints: LocalizedValue[]; rootCause: LocalizedValue;
  proposedSolution: LocalizedValue; futureProcess: LocalizedValue[]; requirements: LocalizedValue[];
  businessRules: LocalizedValue[]; acceptanceCriteria: LocalizedValue[]; impact: LocalizedValue[];
};

export type ArticleSection = {
  id: string;
  heading: LocalizedText;
  body: LocalizedText[];
  checklist?: LocalizedText[];
};
export type Article = {
  slug: string;
  category: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
  sections: ArticleSection[];
  relatedCase: string;
  relatedProject?: string;
} & ({ status: "draft"; publishedOn: null } | { status: "published"; publishedOn: string });

export type SkillGroup = {
  title: LocalizedValue; description: LocalizedValue;
  skills: { name: LocalizedValue; use: LocalizedValue }[];
};
