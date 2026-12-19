# MVP review candidate — v1.0.0-rc.1

Baseline: 2026-12-19. Owner-provided CV used to replace placeholder identity and career timeline. Email explicitly approved. Public CV PDF redacts phone and birth month/year; original is not committed. Projects page distinguishes CV-based experience from three original simulated case studies (Payroll validation, Bank payment API, CV–JD matching). No proprietary evidence, real customer records, or inferred results added. Articles deferred; former article paths redirect. Preview robots disallow indexing until release approval.

Reuse: Navbar, Footer, Hero, Button, Badge, PageContainer, SectionTitle, Container, CaseStudySection. ExampleList and ExampleDetail provide bilingual shared rendering and filtering.

Validation: npm ci using original repository lockfile, npm run lint, npm run build — passed. Browser smoke passed; see [UAT-MVP.md](UAT-MVP.md). Release verification remains pending. No new runtime dependencies. No production promotion; pending owner UAT and approval of content, especially simulated examples and the public CV.

Release gate: confirm all P0 issues, preview UI, accessibility/SEO, approved domain, then review and merge. Do not tag v1.0.0 or close all P0 until accepted.
