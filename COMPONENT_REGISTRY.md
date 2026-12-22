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

## MVP reuse
Reused Navbar, Footer, Hero, AboutPreview, ContactCTA, Container, PageContainer, SectionTitle, Button, Badge and CaseStudySection. Added ExampleList (shared locale-aware project/case filtering) and ExampleDetail (one common case detail template) because the legacy project cards and case routes could not share bilingual structured demonstration data without breaking older contracts.

## v1.1 Sprint 1 reuse
Reused Container, Button, Badge, Icon, SectionTitle, Hero, Navbar, LanguageSwitcher, Footer, ContactCTA, PageContainer and ExampleList. Added ExperienceGrid to share CV-backed project summaries between Home and Projects without duplicating content; ExampleList retains detailed simulation links and gains optional filters for the featured section.

## v1.1 Sprint 2 reuse
ExperienceGrid now consumes data/experience.ts for summaries and detail links. Added ExperienceDetail, reusing PageContainer, Badge, Button, Icon and CaseStudySection; actual experience is kept distinct from simulated ExampleDetail, preserving existing routes.

## v1.1 Sprint 3 reuse
ExampleDetail retains its route contract and reuses PageContainer, Button, Badge, Icon, Deliverables, and enhanced ProcessDiagram (optional steps and ordered flow variant; default unchanged). CaseArtifact renders responsive decision matrices, traceable rules and Given/When/Then scenarios from localized data/case-artifacts.ts. A local Section wrapper supports case anchor navigation without modifying the shared CaseStudySection used in real project detail.

## v1.1 Sprint 4 reuse
RootDocument consolidates existing theme bootstrap and font imports for locale-specific server-rendered root layouts and the locale redirect. Navbar, Hero, LanguageSwitcher, ProcessDiagram and About retain existing behavior with contrast corrections. Page metadata is centralized in lib/seo.ts; no new UI library, content tracking, or dependencies.
ExampleList cards now render on the server; ExampleFilter is the isolated client boundary carrying only localized card nodes and filter state, rather than all bilingual case content. Home without filters uses no ExampleFilter hydration.

## v1.2 Knowledge Hub reuse
Reuse PageContainer, Container, SectionTitle, Button, Badge, Icon, ExampleFilter, Navbar, ArticlesSection and existing article routes. ArticlesSection/ArticleGrid render only visible localized card data server-side; detail uses an anchor sidebar and related links. data/articles.ts is server-only with explicit draft/published state, date and related records. Navigation and homepage omit Knowledge Hub until at least one visible article. Preview shows clearly labeled drafts; production only published entries and sitemap only published routes.

## v1.3 Payroll Validation Lab reuse
Reuse PageContainer, SectionTitle, Button, Badge, ExampleDetail, existing Case Study routes, locale and SEO utilities. New PayrollLab client component isolates in-memory workflow, localized interaction and event log. Pure lib/demo/payroll.ts engine independently unit-tested. Preview gate in lib/demo/visibility.ts controls CTA, route and sitemap. No new packages or edits to shared navigation/theme.

## v1.4 BA Artifact Library reuse
Reuse PageContainer, Badge, Button, Navbar, ExampleDetail, existing locale/SEO utilities and layout spacing. ArtifactCatalog is a focused client boundary (localized summaries, query/category state only); server pages and download route read typed lib/artifact/catalog.ts as a single source. Detail TOC, mobile labeled rows and desktop tables use existing styles. Pure filter.ts and visibility.ts separate discovery and publication rules. No new dependencies or shared theme changes.

## v1.5 Interactive Demo Center reuse
Reuse PageContainer, Badge, Button, SectionTitle, Container, Navbar, locale/SEO helpers and existing Payroll Lab route. Isolated client components HrmLab, WorkflowLab, RulesLab share Feedback and Log within components/demo-center/Labs.tsx; pure engine.ts independently tested. Typed catalog provides bilingual task/trace links for server pages. Gate is separate from Payroll and Artifact Library. No new dependencies or theme changes.

## v1.6 BA Methodology reuse
Reuse PageContainer, Badge, Button, Container, SectionTitle, Navbar, locale/SEO helpers and existing portfolio paths. Server-rendered hub and details consume typed bilingual lib/methodology/catalog.ts; ReadinessChecklist is the isolated client component with pure checklist.ts state/Markdown helpers. No new UI package, persistent storage or theme changes. Shared navigation gains gated item and compact spacing only when methodology is visible.

## v1.9 BA Learning Hub reuse
Reuse Navbar and LanguageSwitcher (Resources disclosure only), PageContainer, SectionTitle, Button, Badge, existing theme tokens and SEO helper. Added LearningCatalog and LearningProgress for shared localized search/disclosure/quiz and browser-only progress across all Learning Hub sections. No new dependencies, global CSS or duplicate UI primitives.

## v1.9.1 SEO & Brand Identity
Reuse Navbar, PageContainer, SectionTitle, Button, LanguageSwitcher, existing locale/theme styles and pageMetadata. New shared JsonLd safely serializes route-specific structured data via lib/structured-data.ts; brand assets are in public/brand. No parallel navigation or UI library.

## v1.10 Homepage & Conversion Optimization
Reuse Hero, ContactCTA, Container, SectionTitle, Button, Badge, Icon, ExperienceGrid, ExampleList, Navbar, locale/SEO helpers, existing demo catalog, publication gates and theme. Homepage composes compact server-rendered lab/resource links and existing cards; no new UI primitives, client state, dependencies or global CSS.

## v1.10.1 Interactive Resume
Reuse Navbar, Hero, Container, SectionTitle, Button, Badge, Icon, ExperienceGrid, localized profile/project data and SEO helpers. ResumeSections composes four server-rendered sections and CV-backed data/resume.ts; no new client state, dependency or shared theme. Navbar retains text wordmark and existing behavior. Portrait extracted intact from approved public CV; asset public/images/profile.jpg.
