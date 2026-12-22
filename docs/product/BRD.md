# BRD — Personal Portfolio (BA)
Version 0.1 | Draft | 2026-12-19

## 1. Purpose
A recruiter or hiring manager needs to understand a Business Analyst's profile quickly and assess capabilities through credible project evidence. A personal portfolio provides a single shareable destination for career information, projects, case studies and contact.

## 2. Stakeholders and intended outcomes
| Stakeholder | Need | Success indicator |
|---|---|---|
| Product owner | Maintain a credible public portfolio | Approved content and one production URL |
| Recruiter | Quickly understand positioning and contact | Core profile and contact discoverable within 2 minutes in a moderated test |
| Hiring manager | Evaluate how business problems are analyzed | At least 3 complete, approved case studies |
| Developer / AI agent | Implement consistent changes | Issue, AC, reusable components, PR and verified tests |

Candidate KPIs (targets, not measured outcomes): 3/3 case studies approved; all P0 items accepted; zero known broken P0 links; 3 sample viewers can find a case and contact within 2 minutes. Analytics and conversion targets deferred until baseline exists.

## 3. Scope
MVP includes Home, About with experience, Skills, Projects/list/detail, Case Studies/list/detail, CV access and Contact, VI/EN, responsive layout, light/dark theme, essential SEO and production release.
Out of scope: authentication, database, job marketplace, CMS/admin, AI chatbot, analytics tracking and interactive demos. Existing Articles may remain only with approved content (full Knowledge Hub P1).
Assumption: static data/content in current Next.js repository is sufficient. No migration to another stack without an approved change request.

## 4. Current-state review (source inspection only)
- Next.js App Router, TypeScript, Tailwind CSS and React; existing package scripts dev/build/lint.
- Existing routes under app/[locale]: home, about, skills, projects and slug, case-studies and slug, articles and slug, contact; root locale redirect; sitemap and robots.
- Existing shared components and data/profile, data/projects, data/case-studies, data/skills, locales and types/content.
- Home currently renders hero, about preview, workflow, contact CTA. About is prose only; skills route exists but is not in the observed main navigation. Contact uses mailto; it is not proof of server-side delivery.
- Case detail reads case-studies data and renders selected fields; futureProcess and acceptanceCriteria exist in types but are not rendered in inspected detail route. Full translation of dynamic content not established.
- Gap candidates, not verified bugs: approved CV asset/link, experience timeline, full case-study structure, localization parity, accessibility, real production URL, deployment evidence. Verify in PF-001 before implementing.

## 5. Business requirements
| ID | Requirement | Priority | Work item |
|---|---|---|---|
| BR-01 | Establish baseline and shared component inventory | P0 | [PF-001](https://github.com/alextranwork2025/portolio/issues/3) |
| BR-02 | Approve public content before publication | P0 | [PF-002](https://github.com/alextranwork2025/portolio/issues/1) |
| BR-03 | Clear professional positioning, profile and experience | P0 | [PF-003](https://github.com/alextranwork2025/portolio/issues/2) |
| BR-04 | Discover skills and project evidence | P0 | [PF-004](https://github.com/alextranwork2025/portolio/issues/6) |
| BR-05 | Standard case structure and three approved cases | P0 | [PF-005](https://github.com/alextranwork2025/portolio/issues/4), [PF-006](https://github.com/alextranwork2025/portolio/issues/5) |
| BR-06 | Download approved CV and open verified contact channel | P0 | [PF-007](https://github.com/alextranwork2025/portolio/issues/9) |
| BR-07 | VI/EN, responsive and accessible experience | P0 | [PF-008](https://github.com/alextranwork2025/portolio/issues/7), [PF-009](https://github.com/alextranwork2025/portolio/issues/8) |
| BR-08 | SEO, validation, deployment and rollback | P0 | [PF-009](https://github.com/alextranwork2025/portolio/issues/8), [PF-010](https://github.com/alextranwork2025/portolio/issues/10) |
| BR-09 | Approved article publishing and privacy-aware metrics | P1 | [PF-011](https://github.com/alextranwork2025/portolio/issues/11) |
| BR-10 | Sandbox demo and grounded AI assistant | P2 | [PF-012](https://github.com/alextranwork2025/portolio/issues/12) |

## 6. Functional requirements
FR-01 Home: role, positioning, CTA to projects/case studies, CV and contact.
FR-02 About: verified work experience timeline, professional summary; Skills: grouped abilities with examples of use.
FR-03 Projects: list, filter where appropriate, unique slug, project detail with role, problem, contribution and outcome.
FR-04 Case Studies: browse cases and read a standard detail template; invalid slug returns not found.
FR-05 CV/contact: approved accessible PDF opens/downloads; clear email action and verified links, with no false submission success.
FR-06 Language: VI/EN switcher preserves equivalent route; consistent localized UI/content for P0.
FR-07 Theme and navigation: light/dark, responsive menu, active route or equivalent orientation cue, keyboard operation.
FR-08 SEO: page metadata, crawl rules, sitemap and valid production URLs.

## 7. Business rules
BRU-01 Every public claim must be factual and approved. No fabricated metrics or employment details.
BRU-02 Use anonymized projects/data or simulated examples where approval is absent. Label simulations and proposed outcomes.
BRU-03 Every public case must include context, problem, role, stakeholders, AS-IS, TO-BE, requirements, business rules, AC, deliverables, outcomes and lessons. If unavailable, mark as unavailable rather than invent.
BRU-04 CV, contact and external links require owner approval.
BRU-05 Published slugs unique; missing content must not expose draft or private artifacts. Public repository cannot hold secrets.
BRU-06 Shared components reused; update registry when new reusable components are approved.

## 8. Non-functional acceptance targets
- Verified on mobile 360px, tablet 768px and desktop 1440px; no horizontal overflow for P0.
- Keyboard navigation, meaningful alt text, visible focus, appropriate contrast; manually test representative pages.
- Lint and build pass; verify no missing P0 route, broken navigation, invalid CV link or unexpected locale behavior.
- Optimize public assets; record Lighthouse results under defined test conditions (target performance >= 85 mobile and accessibility >= 90, not guaranteed before measurement). Investigate any misses before release.
- No secrets, confidential documents or user tracking without approval.

## 9. Release gate / UAT
Owner approves content inventory and all P0 issue AC; at least 3 cases approved; build/lint and UAT evidence attached; preview and production smoke test pass; publish only after explicit owner go-ahead. Record URL, version, known limitations and rollback procedure. Any blocking failure prevents MVP release.

## 10. Open decisions
- Approved name/brand, professional summary, target audience and final CV version.
- Approved case selection, anonymization and evidence.
- Final domain, production host, whether English and Vietnamese CV both available.
- Approval of scope, performance targets and 4-sprint plan.

## 11. v1.1 UX refinement (PF-015)
- Prioritize recruiter journey: name, role, experience and work/CV actions immediately visible at mobile 390×844; no decorative full-height intro.
- Project experience is CV-backed, distinct from simulated case studies. Existing deep links must continue to work.
- Language links visible without opening mobile menu, accessible current-route indication, 44px header controls and keyboard dismissible menu.
- CV preview/download disclose Vietnamese PDF; no additional private data. No new analytics or backend.
- Acceptance: VI/EN desktop/mobile keyboard and navigation smoke tests, lint/build, preview review, owner approval before production. SSR root language remediation and rich case artifacts remain follow-up.

## 12. v1.1 Sprint 2 — project evidence
Four CV-backed project detail pages with role, scope, contributions, deliverable types, CV-attributed user scale and delivery stage; VI/EN parity, links from home/project list, next project/contact, valid metadata and sitemap. No actual internal artifacts, independently verified claims or new client identities published. Owner UAT before release.

## 13. v1.1 Sprint 3 — case-study evidence
Three simulated cases require skim-friendly summary, anchors, AS-IS/TO-BE ordered process diagrams, one illustrative domain-specific decision/state/evidence matrix, business rules with stable IDs, GWT acceptance scenarios linked to rule IDs, deliverables, expected outcomes and next case/contact. VI/EN parity, responsive evidence cards/table, no actual payroll/financial/CV data, no claim of actual implementation. Existing simulation deep links remain available.

## 14. v1.1 Sprint 4 — release quality & approved discovery
Owner chose to allow indexing of public portfolio pages while excluding the downloadable CV PDF. Production-only robots allow crawling, canonical stable production URLs, bilingual hreflang and sitemap; PDF carries X-Robots-Tag noindex so crawlers can read the exclusion; preview stays noindex. The PDF is still publicly downloadable; noindex is not access control. Server document language must match locale, unique page titles/descriptions, visible keyboard focus and adequate contrast. No tracking or analytics installed. Full QA smoke test, owner approval and Vercel confirmation.

## 15. v1.2 — Knowledge Hub (PF-011)
Enable bilingual article listing, topic filters, accessible detail reading layout/TOC, related cases/projects/contact, reading time and published dates. Three public-safe draft articles for review; no client documents or new unverified claims. Draft/published lifecycle: preview shows labeled drafts with noindex; production excludes drafts from listing, individual URLs (404), menu and sitemap. Published articles carry date, locale metadata/hreflang and canonical URL. First release requires at least one explicitly approved bilingual article and owner UAT; no CMS, comments, authentication or analytics. Public repository may expose draft source; only non-sensitive illustrative content is committed there.

## 16. v1.3 — Interactive Payroll Lab (PF-018)
Goal GOAL-01: demonstrate testable payroll input controls, not actual payroll calculation. Synthetic, fixed period/source, three scenario presets (mixed, warning, clean). REQ-01/BR-01/AC-01: report duplicate employee business key and remove only duplicate after validation. REQ-02/BR-02/AC-02: detect mismatched attendance, correction invalidates validation/approval; block locking until current validation is clean and approved. REQ-03/BR-03/AC-03: locked dataset cannot be directly edited. LAB-REQ-01/LAB-W01/LAB-AC-01: warning requires acknowledgement before approval; extension of case rules. Reset clears page memory only. Demo shows session event log and simulated approval, not immutable audit or real access control. BR-04/AC-04 precision, upload, calculation, actual RBAC, backend, post-lock adjustments, other modules, AI and analytics out of scope. Reuse existing portfolio components and locale-aware nested case route. Preview only until approval; production returns 404, hides CTA and excludes sitemap. Require tests, lint/build, UI review and owner approval before publication.

Release decision (2026-12-19): owner approved publication of Payroll Lab. Both locales become public and sitemap-indexable per existing crawl policy; CV remains noindex. No new data collection. Any later demo requires its own scope and approval.

## 17. v1.4 — BA Artifact Library (PF-019 / #29)
**Status:** roadmap approved 2026-12-19; examples pending owner publication approval. Objective: let recruiters assess BA deliverables quickly and let BA practitioners inspect/edit a coherent fictional worked example rather than only read a skill list. Success criteria: every sample has meaningful content in VI and EN, traceable examples, discoverability and matching downloads. No measured conversion claims.

### Stakeholders and scope
- Owner (Alex): validates content and publication. Recruiter/hiring manager: reviews evidence. BA practitioner: studies and adapts sample. No account required.
- Ten documents: BRD, SRS, business process (textual BPMN-inspired model), business rules, logical ERD, user stories/AC, RTM, UAT, CR, user guide. Fictional Payroll Lab scenario; no real payroll calculation, client records, credentials, internal methodology or asserted delivery outcomes. Proposed CR not implemented; sample UAT actual result left unrecorded.

### Requirements and acceptance
| ID | Requirement | Acceptance |
|---|---|---|
| AL-01 | Discover artifact | Localized catalog of ten items; combined category + case/diacritic-insensitive search; result count, reset and empty state. |
| AL-02 | Read and download | Stable locale/slug URLs; detail heading, readable sections, navigation, related links; UTF-8 .md attachment with same localized detail data; unknown slugs 404. |
| AL-03 | Credible evidence | Preserved links between REQ/FR/BR/AC/UAT; sample label, scope/limitations and Payroll Lab link in page and download. |
| AL-04 | Publication controls | Preview/dev show clearly labeled drafts/noindex; production before approval returns 404 on catalog/detail/download, hides CTAs/nav, excludes sitemap. After approval, separate release changes gate; existing crawl/CV policy unchanged. Public repo is not private storage; only public-safe fictional content may be committed. |
| AL-05 | Quality | Responsive detail tables/cards, keyboard-accessible controls and focus, semantic headings, locale consistency, no new packages or tracking; test data integrity and HTTP/SEO/regression in both modes; owner UAT and live Vercel check before release. |

### Boundaries and dependencies
Reuse existing locale-aware routes, layout, SEO, visual system and Payroll Lab case context. Content maintained as typed data; metadata/navigation reflect visibility. Markdown is editable; no PDF/DOCX, formal BPMN XML, database schema/migration, uploads, back office, actual access control, analytics, payments or AI assistant. No external data collection. Preview is not a confidentiality boundary for public GitHub drafts.

### Definition of done
All ten examples reviewed in two locales; consistent cross-references and downloadable content; automated tests and lint/build pass; visual/mobile/keyboard UAT completed; production gate explicitly changed only after owner approval; deployment and live smoke checked; issue/roadmap updated. Rollback: disable library visibility or revert release commit.

### Release decision — 2026-12-19
Owner approved v1.4 publication of all ten fictional bilingual artifacts. Publication gate enabled; index public catalog/detail pages; all Markdown downloads remain noindex. Existing CV noindex and no tracking retained. Automated production smoke and unit tests passed; live verification and browser usability follow-up tracked separately in #29 and #23.

## 18. v1.5 — Interactive Demo Center (PF-020 / #31)
Owner approved implementation 2026-12-19. Objective: give recruiters and BA practitioners direct, short interactions demonstrating observable requirement-to-behavior evidence. All new examples fictional; no production/client claims. Reuse Payroll Lab URL and its existing evidence without rewriting it. The catalog must route to four Labs in VI/EN and link to artifacts. Each new Lab has clear task, inputs, results, localized status, reset and REQ/BR/AC evidence.

| ID | Requirement | Acceptance |
|---|---|---|
| DC-01 | Discover four demos | VI/EN hub, localized titles/tasks, links to Payroll and three new labs; navigation and home CTA appear only when visible. Unknown demo 404. |
| DC-02 | HRM profile readiness | Three synthetic presets. Required code/department/position (HR-BR-01), demo department-position mapping (HR-BR-02), start confirmation (HR-BR-03). Editing invalidates validation, invalid or unchecked profile cannot activate, final state rejects direct editing. |
| DC-03 | Request workflow | Three simulated actors; requester submits 1–20 equipment units with purpose, manager approves below 5; >=5 requires reviewer. Wrong role/state rejected, return resubmits through manager, approved is final. Session event log; no real authorization. |
| DC-04 | Decision table | Quantity integer 1–100, stock integer 0–100. First-match priority: invalid input, hold, unconfirmed address, insufficient stock, ready. Live rule explanation and presets; stock equal to quantity is ready. |
| DC-05 | Traceability, accessibility and release | REQ/BR/AC cards; semantic forms, keyboard focus, responsive layout, deterministic unit tests and bilingual HTTP checks. Production before approval hides catalog/CTA/nav, 404 for new routes; preview noindex; exclusions from sitemap. Payroll and artifacts remain public. Owner UAT before release, then enable gate and verify deployment. |

Out of scope: actual employee records/decision-making, actual role permissions, inventory integrations, database/storage, uploads, payroll calculations, telemetry, AI, payments, external APIs. All inputs are synthetic controls in page memory; thresholds and mappings illustrative. No new packages. Reuse existing font, theme, locale and components. Rollback: disable Demo Center gate or revert release commit; Payroll Lab remains independent.

### Release decision (2026-12-19)
Owner approved all three new Labs and production release. Demo Center publication gate enabled; public hub/detail URLs included in sitemap (66 total). Existing Payroll Lab/Artifact Library/CV policies unchanged. 21/21 unit tests, lint/build, 99 local production HTTP checks pass. Live verification and full mobile/keyboard follow-up tracked in #31/#23. No actual authorization, data storage or AI.

## 19. v1.6 — BA Methodology (PF-021 / #33)
Owner requested continuation 2026-12-19 after v1.5. Business objective: make the portfolio's BA approach intelligible, actionable and demonstrable rather than presenting disconnected lists of skills. Audience: recruiters assessing reasoning and BA practitioners revisiting a project workflow. This is a proposed illustrative framework, not verified personal workflow, a client methodology, a certified process or claims of measured business results. Owner approves public wording before release.

| ID | Requirement | Acceptance |
|---|---|---|
| BM-01 | Discover iterative framework | Localized hub and five stage pages (Discovery/scoping, Requirements, Modeling, Delivery, UAT/change). Show stage navigation and return to discovery; explain iteration, no mandatory waterfall. |
| BM-02 | Learn practical techniques | Each stage includes question, inputs, 3 techniques with actions and deliverables, outputs, exit criteria, pitfall and concrete fictional example. Evidence links map to public portfolio case studies, artifacts and Labs. Content consistent VI/EN and honest about simulation. |
| BM-03 | Reuse practical toolkit | Five self-review checklist items per stage (25 total); tick/un-tick, count/progress, reset and copy localized Markdown reflecting check state; visible manual-copy fallback. State only in current page memory, no tracking/persistence, not a certification. |
| BM-04 | Visibility and UX | Reuse font, theme, locale, Navbar/home discovery, semantic controls, responsive reading layout, anchors and keyboard focus. Preview/dev shows labeled drafts with noindex; production hides CTAs/nav and returns 404 from all 6 paths per locale until explicit approval; sitemap excludes drafts. Existing v1.5 routes/CV/download policies preserved. |
| BM-05 | QA/release | Verify bilingual content completeness, evidence paths, checklist logic, HTTP/regression builds and browser visual/keyboard review; Vercel preview then owner publication approval, separate gate change and production smoke. |

Out of scope: external research certification, paid templates, accounts, persistent checklist state, analytics, AI Assistant, confidential deliverables, new dependencies. All public-source examples are synthetic; source is visible in GitHub and must never contain confidential content. Rollback: disable methodology gate or revert feature release. Stage checklist is a self-review aid, not project approval.

### Release decision (2026-12-19)
Owner approved all BA Methodology content, five guides and interactive toolkit. Publication gate enabled; bilingual hub and stage URLs added to sitemap (78 total). Framework remains a proposed illustrative approach, not certified or claimed client outcomes. 26/26 unit tests, lint/build and 115 local production HTTP checks passed. Live verification and full device/keyboard follow-up tracked in #33 and #23. No persistence or new tracking.

## v1.9 — BA Learning Hub (PF-023, 2026-12-22)

**Status:** owner approved bilingual content and official v1.9 release on 2026-12-22. Independent of v1.7/v1.8. No account, AI, backend, paid dependency or tracking.

**Problem & outcome:** a viewer can see examples but needs a guided way to discover BA knowledge, apply it to illustrative problems, prepare interviews and track self-study. Success is the user navigating from a level to relevant lessons, understanding the example, trying an exercise and finding supporting evidence; validate through UAT, not invented adoption metrics.

| BR | Requirement | Acceptance |
|---|---|---|
| LH-01 | Hub discoverability | Resources contains Learning Hub only when visible; exactly five section routes plus landing; no new top-level header items |
| LH-02 | Four-level roadmap | Foundation, Junior, Middle, Senior each has goal, outcomes and lesson links; levels are suggested not certification requirements |
| LH-03 | Knowledge Base | 15 distinct bilingual lessons with concept, action, example, deliverable and evidence link |
| LH-04 | Domain Knowledge | 5 distinct domain guides with flow, entities, discovery questions, output and evidence; no regulatory calculation claims |
| LH-05 | Practice | 10 original illustrative scenarios, recommended actions and extended exercises |
| LH-06 | Interview | 50 bilingual distinct Q&A in five groups; answers expandable; examples are guidance, not claims |
| LH-07 | Search/filter | Accent-insensitive text search, topic/level when applicable, remaining-only filter, counts, empty state and clear |
| LH-08 | Progress | Explicit mark/unmark; share progress across VI/EN in same browser; local storage only, session fallback, reset confirmation; no telemetry |
| LH-09 | Quiz | Each scenario has 3 choices, one recommended response, check, explanation, retry; no grade/certification |
| LH-10 | QA and gate | Build, lint, automated and HTTP smoke, keyboard/locale, mobile review; prototype noindex, absent from production nav and sitemap and returns not found until approval |

**Business rules:** stable content IDs across locales; no storing personal data; progress meaning is self-reported completion, not mastery. Reset only local Learning Hub data. Existing published routes unchanged. Preview content is explicitly marked illustrative and draft. No legal/financial rules asserted; domain samples require actual business owner validation.

**UX:** Existing header Resources group, PageContainer/SectionTitle/Button/Badge. Module nav and four-level roadmap with contextual evidence. No new global style, theme or routing library. Native details, labeled radio controls, live result/feedback, responsive single-column and grids. Server localized data; client state only for filtering, quiz, local progress. Next SEO metadata reused; sitemap only published. 

**Out of scope:** authentication, certificates, leaderboard, commercial course, CMS, tracking, AI, v1.7/v1.8. 

**Release decision (2026-12-22):** Owner approved publication; enable gate and recheck production routes, sitemap, and existing privacy restrictions. Production smoke and final acceptance evidence tracked in Epic #37. Full device and assistive-technology UAT remains follow-up.

## PF-024 — SEO & Brand Identity (v1.9.1)
- Goal: improve discoverability for Trần Việt Anh / Business Analyst, social sharing, and consistent visual identity while preserving existing VI/EN routes and compact navigation.
- BR-01: unique localized titles and descriptions, canonical and hreflang remain aligned with sitemap; production indexable, preview and draft noindex, CV PDF remains excluded.
- BR-02: recognizable original A. teal monogram, wordmark, square favicon, Apple icon and bilingual 1200×630 social previews; retain readable navigation and link accessible name.
- BR-03: machine-readable WebSite, Person, ProfilePage and published BlogPosting data reflecting public content only; no unverified profiles, private information or invented dates.
- BR-04: relevant internal links; maintain performance, dark mode and existing locale behavior. No new dependencies or analytics.
- Acceptance: lint, build, existing and SEO tests, metadata/asset/route smoke checks, visual preview; owner approves logo and production publication. Search Console indexing/ranking is a separate monitoring action, never a guaranteed outcome.

## PF-025 — Homepage & Conversion Optimization (v1.10)
Scope approved 2026-12-22. Prioritize recruiter and hiring-manager journeys, with concise access to learning resources for BA readers. No AI, new personal facts, analytics, accounts, packages, or site-wide navigation changes.

| ID | Business requirement | Acceptance |
|---|---|---|
| HP-01/02 | Identify Alex and professional value quickly; present verified experience, domain and visible lab count. | One H1 (name), localized role/value, project/CV/contact links, skill evidence; no unsupported claims. |
| HP-03/04 | Highlight actual projects and simulated case studies distinctly. | Existing two project summaries and three cases; simulation clearly marked; detail and overview links work. |
| HP-05/06 | Demonstrate practical ability and methodology. | Four currently visible labs link directly to existing simulations; respect publication gates; methodology and skill links work. |
| HP-07 | Consolidate learning, artifacts, articles into a compact resources section. | Existing routes preserved; only visible/published content exposed per current gate. No article-detail changes. |
| HP-08 | Reduce friction to contact and download. | Contact and CV accessible near top and bottom; preview/download distinction and Vietnamese PDF label retained. |
| HP-09/10 | Accessible responsive layout and SEO regression. | Keyboard/focus, heading order, clear links, light/dark, VI/EN, no overflow; canonical/hreflang/OG/schema/sitemap/robots and CV X-Robots-Tag retained. |
| HP-11 | Measurement planning only. | Define metrics, denominators, targets as hypotheses and baseline steps; no telemetry implemented. |
| HP-12 | Test, preview and UAT. | Lint, build, unit and full route smoke; owner visual/content approval before merge. |

### Measurement plan (not instrumented)
- Five-second comprehension test: ask target participants to describe role, domain and next action; target >=80% correct (proposed).
- Project/case discovery: sessions with at least one project/case detail visit / eligible homepage sessions, target >=30% (hypothesis).
- Contact/CV intent: sessions with at least one contact CTA or CV download click / eligible homepage sessions, target >=5% (hypothesis; clicks not real interviews or downloads completed).
- Core Web Vitals: assess actual field data where available; otherwise report lab measurements separately.
- Establish baseline over a representative period before judging change. Search Console tracks organic impressions/clicks, not CTA conversion. Analytics requires separate owner approval; no cookies, event collection or third-party scripts added.

## PF-026 — Interactive Resume Homepage (v1.10.1)
Owner directed CV-style homepage and exact order: personal profile with portrait, contact, education, work experience, selected projects, core competencies. Header retains Alex wordmark only; favicon and brand assets retained. Use original portrait from previously approved public CV; owner verifies photo at preview gate. Publish only CV-backed professional information; public email/GitHub and city, no phone, birth date, neighborhood or unverified LinkedIn. Career timeline newest first, role/date, contribution bullets and links to known projects. All four existing project cards; no fictitious outcomes or ratings. Resource pages remain accessible through existing nav, not large homepage sections. Keep VI/EN, dark mode, SEO metadata and CV noindex. No analytics or new functionality. Preview and separate release approval.
