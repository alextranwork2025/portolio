import type { SkillGroup } from "@/types/content";

export const skillGroups: SkillGroup[] = [
  {
    title: "Business Analysis",
    description: "Used to clarify problems, structure ambiguity, and align teams before solution design.",
    skills: [
      { name: "Requirement Gathering", use: "Run interviews, workshops, and document analysis to surface needs." },
      { name: "Stakeholder Analysis", use: "Map influence, goals, concerns, and approval paths." },
      { name: "Business Process Modeling", use: "Visualize as-is and to-be flows for shared understanding." },
      { name: "Gap Analysis", use: "Compare current capability against business objectives." },
      { name: "Root Cause Analysis", use: "Separate symptoms from operational or system-level causes." },
      { name: "Impact Analysis", use: "Assess downstream effects across teams, data, and workflows." },
    ],
  },
  {
    title: "Documentation",
    description: "Used to turn analysis into artifacts that business, product, and engineering can act on.",
    skills: [
      { name: "BRD", use: "Frame business goals, scope, stakeholders, and measurable outcomes." },
      { name: "SRS", use: "Define functional and non-functional requirements with system behavior." },
      { name: "User Stories", use: "Break needs into sprint-ready increments with acceptance criteria." },
      { name: "BPMN", use: "Model operational flows, exceptions, and handoffs." },
      { name: "UML", use: "Clarify actors, use cases, states, and relationships." },
      { name: "Wireframes", use: "Make conversations concrete before detailed UI design begins." },
    ],
  },
  {
    title: "Product",
    description: "Used to connect requirements with customer value, business outcomes, and delivery choices.",
    skills: [
      { name: "User Journey", use: "Understand motivations, touchpoints, blockers, and decision moments." },
      { name: "Product Discovery", use: "Explore options before committing engineering effort." },
      { name: "MVP", use: "Define a smallest valuable release with clear learning goals." },
      { name: "Feature Analysis", use: "Assess feasibility, value, effort, and dependency." },
      { name: "Prioritization", use: "Balance impact, urgency, risk, and strategic fit." },
    ],
  },
  {
    title: "Technical",
    description: "Used to communicate clearly with engineering and reason about system behavior.",
    skills: [
      { name: "SQL", use: "Inspect data patterns, validate assumptions, and define reporting logic." },
      { name: "REST API", use: "Describe endpoints, payloads, errors, and integration behavior." },
      { name: "GraphQL", use: "Understand data selection and schema-driven collaboration." },
      { name: "Database", use: "Reason about entities, relationships, constraints, and migrations." },
      { name: "Git", use: "Collaborate around specs, documentation, and product artifacts." },
      { name: "React / Next.js", use: "Bridge frontend feasibility with product requirements." },
    ],
  },
  {
    title: "Tools",
    description: "Used to keep discovery, delivery, and decisions visible to the whole team.",
    skills: [
      { name: "Jira", use: "Manage backlog, epics, stories, acceptance criteria, and sprint readiness." },
      { name: "Confluence", use: "Maintain living documentation and decision logs." },
      { name: "Figma", use: "Review flows, annotate behavior, and collaborate with designers." },
      { name: "Miro", use: "Facilitate workshops, mapping, and prioritization sessions." },
      { name: "Notion", use: "Structure research notes, learning logs, and portfolio knowledge." },
      { name: "Excel", use: "Analyze business data, compare scenarios, and model rules." },
    ],
  },
];
