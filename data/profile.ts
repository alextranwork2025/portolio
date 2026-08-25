import type { LinkItem } from "@/types/content";

export const profile = {
  name: "Alex Nguyen",
  shortName: "Alex.",
  role: "Business Analyst",
  location: "Ho Chi Minh City, Vietnam",
  experience: "4+ years",
  focus: "AI-powered Business Analysis and digital transformation",
  email: "alex.nguyen@example.com",
  linkedin: "https://www.linkedin.com",
  github: "https://github.com",
  headline: "Turning Business Problems into Clear Digital Solutions.",
  intro:
    "I bridge the gap between business needs and technology, turning complex requirements into clear, actionable solutions. My work combines structured discovery, stakeholder alignment, and product thinking so teams can build the right thing with less ambiguity.",
};

export const navigation: LinkItem[] = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Articles", href: "/articles" },
  { label: "Contact", href: "/contact" },
];

export const workflow = [
  {
    step: "Understand",
    text: "Clarify business objectives, constraints, stakeholders, and success measures.",
  },
  {
    step: "Discover",
    text: "Identify user needs, process gaps, dependencies, and decision points.",
  },
  {
    step: "Analyze",
    text: "Map processes, requirements, rules, data flows, risks, and trade-offs.",
  },
  {
    step: "Define",
    text: "Translate insights into BRDs, SRS, user stories, criteria, and models.",
  },
  {
    step: "Design",
    text: "Collaborate with product and engineering to shape feasible solution options.",
  },
  {
    step: "Validate",
    text: "Review assumptions, resolve ambiguity, and confirm requirements with stakeholders.",
  },
  {
    step: "Deliver",
    text: "Support sprint planning, UAT, implementation, and post-release learning.",
  },
];

export const timeline = [
  {
    title: "Developer",
    text: "Built an early technical foundation and learned how systems are shaped by constraints.",
  },
  {
    title: "Business Analyst",
    text: "Moved closer to the problem space: discovery, requirements, process mapping, and stakeholder alignment.",
  },
  {
    title: "Product Thinking",
    text: "Expanded from documenting needs to evaluating opportunities, impact, and product decisions.",
  },
  {
    title: "AI-powered Business Analysis",
    text: "Exploring how AI can accelerate analysis, documentation, communication, and validation workflows.",
  },
];
