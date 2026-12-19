# Component Registry — initial inventory (2026-12-19)

Source: repository tree and selected route/component inspection. Inventory only; props, accessibility, runtime behavior and remaining components must be reviewed during PF-001. Never infer readiness from file presence.

| Group | Components / file names | Intended reuse |
|---|---|---|
| UI | Badge, Button, Container, Icon, SectionTitle | basic controls, spacing, labels and titles |
| Layout | Footer, LanguageSwitcher, Navbar, PageContainer | shared layout, routes and locale navigation |
| Sections | AboutPreview, Articles, CaseStudies, ContactCTA, Hero, Projects, Skills | composition on home and overview routes |
| Project | ProjectCard, ProjectFilter, ProjectMeta | portfolio project views |
| Case Study | CaseStudyHeader, CaseStudySection, Deliverables, ProcessDiagram | consistent case detail and diagrams |

Sources: components/ui, components/layout, components/sections, components/project, components/case-study. Content contracts: types/content.ts, data/*, locales/*, lib/i18n.ts; theme styles in app/globals.css.
Before implementing: read the relevant source, list reuse candidates in task/PR, identify gaps, add new shared component only if justified, update registry after coordinated review. Existing AGENTS.md remains authoritative.
