# Product Backlog — v0.1

Draft scope. GitHub Issues are the operational source for status and AC; this file is the baseline index, not a second task tracker. All issues are newly created and not yet accepted. Existing features are candidates for verification/reuse.

| ID / Issue | Epic | Priority | Sprint | Summary | Estimate (h) | Depends on |
|---|---|---|---|---|---:|---|
| [PF-001](https://github.com/alextranwork2025/portolio/issues/3) | Foundation | P0 | S1 | Audit hiện trạng và Component Registry | 3 | — |
| [PF-002](https://github.com/alextranwork2025/portolio/issues/1) | Content | P0 | S1 | Chốt nội dung và quyền công khai | 2 | — |
| [PF-003](https://github.com/alextranwork2025/portolio/issues/2) | Profile | P0 | S2 | Hoàn thiện Home và hồ sơ nghề nghiệp | 3 | PF-001/002 |
| [PF-004](https://github.com/alextranwork2025/portolio/issues/6) | Evidence | P0 | S2 | Danh mục năng lực và dự án | 2 | PF-001/002 |
| [PF-005](https://github.com/alextranwork2025/portolio/issues/4) | Evidence | P0 | S2 | Chuẩn hóa trang Case Study | 3 | PF-001/002 |
| [PF-006](https://github.com/alextranwork2025/portolio/issues/5) | Evidence | P0 | S3 | Biên tập ≥3 Case Study được duyệt | 6 | PF-005 |
| [PF-007](https://github.com/alextranwork2025/portolio/issues/9) | Contact | P0 | S3 | CV và kênh liên hệ | 2 | PF-002 |
| [PF-008](https://github.com/alextranwork2025/portolio/issues/7) | Experience | P0 | S3 | Hoàn thiện VI/EN và responsive | 4 | PF-003/004/005/006/007 |
| [PF-009](https://github.com/alextranwork2025/portolio/issues/8) | Quality | P0 | S4 | SEO, accessibility và kiểm thử release | 4 | PF-008 |
| [PF-010](https://github.com/alextranwork2025/portolio/issues/10) | Release | P0 | S4 | Deploy và nghiệm thu MVP | 2 | PF-009 |
| [PF-011](https://github.com/alextranwork2025/portolio/issues/11) | Growth | P1 | Post-MVP | Knowledge Hub và theo dõi hiệu quả | TBD | PF-010 |
| [PF-012](https://github.com/alextranwork2025/portolio/issues/12) | Innovation | P2 | Future | Interactive demo và AI Portfolio | TBD | PF-010 |

P0 estimated effort: 31 hours (rough; re-estimate after baseline; waiting for approvals excluded).
Priority: P0 release blocker, P1 next release, P2 future discovery.
Refinement: owner confirms story, AC, dependencies and public-content approval before Ready. Split work items if too large. Do not infer completion from files alone.

## v1.1 refinement
| ID / Issue | Priority | Scope | Status |
|---|---|---|---|
| [PF-015](https://github.com/alextranwork2025/portolio/issues/18) | P1 post-MVP | UX-01/02/03/05/06: compact homepage, distinct project experience, navigation/mobile, CV preview | Sprint 1 implementation / pending PR review |
| PF-015 follow-up | P1 | UX-04/07/08/09: detailed case artifacts, copy/accessibility audit, performance and approved measurement | Next sprint; owner approval needed for content and analytics |

GitHub issue remains operational source of status; baseline estimates are not revised here.

### Sprint 2 refinement
PF-015 / UX-03: four real project detail pages, shared CV-backed bilingual data, distinct from simulated examples; metadata, sitemap, links, unknown slug regression. Pending PR and owner content approval. No internal file disclosure or fabricated project results.

### Sprint 3 refinement
PF-015 / UX-04: redesign 3 bilingual simulated case studies; process comparison, illustrative decision/state/evidence table, rule-to-AC traceability, anchors, related case and contact. Validate mobile/tablet/desktop, legacy links and cross-language behavior. Owner UAT before production.

### Sprint 4 refinement
PF-015 / UX-07/08: SEO metadata, server language, crawl policy (owner approved indexing public pages; PDF noindex), contrast remediation, automated axe and route regression. UX-09 analytics/field measurement deferred until a privacy-reviewed measurement plan; no tracking added.

## v1.2 Knowledge Hub — PF-011 (#11)
- KH-01/02: server-only article model with visibility gate, listing/filter, detail and TOC; reuse component registry.
- KH-03: draft Payroll input validation, BRD→UAT traceability, AI-assisted BA in VI/EN, owner explicitly approved all three on 2026-12-19.
- KH-04: verify draft exclusion in production mode, preview metadata and responsive regression; release only after approval.
- KH-05: PF-016 user/usability tests and follow-up; KH-06 analytics proposal moved to [PF-017 #25](https://github.com/alextranwork2025/portolio/issues/25) and requires separate privacy approval. Neither is implemented by this feature branch.

Release candidate approved on 2026-12-19; local production-mode lint/build and 34 sitemap URL checks passed. Pending live deployment and browser smoke test.

## v1.3 — Interactive Portfolio
[PF-018 #26](https://github.com/alextranwork2025/portolio/issues/26), P1: Payroll Lab with three preset scenarios; validation engine and approval/lock guardrails; localized session log and traceability cards. Preview-only until owner approval. Split from #12; HRM/other demos, authentic authorization, calculation, uploads and AI out of scope. #23 mobile/accessibility and #25 privacy/analytics remain open.

2026-12-19: owner approved Payroll Lab release. Seven state tests, lint/build and local production smoke (36 sitemap URLs) pass. Live smoke and final status tracked in #26. Remaining mobile/accessibility/analytics work is separate (#23/#25).

## v1.4 — BA Artifact Library (PF-019 / #29)
Roadmap approved 2026-12-19. Operational tracking: [PF-019 #29](https://github.com/alextranwork2025/portolio/issues/29).

| Item | Priority | Story / acceptance | Status |
|---|---|---|---|
| AL-01 | P1 | As a recruiter, browse 10 bilingual worked samples, filter by category and search without Vietnamese diacritics; reset and empty results are clear. | Implemented; automated checks passed |
| AL-02 | P1 | As a BA, open each detail, navigate sections, download matching localized UTF-8 Markdown, follow related artifacts and Payroll Lab case. | Implemented; automated checks passed |
| AL-03 | P1 | As owner, review all 10 fictional samples; trace requirement, rule, AC and UAT identifiers consistently. No client information or claimed UAT results. | Owner-approved 2026-12-19 |
| AL-04 | P0 | As owner, keep pending library preview-only: production hides navigation, listing and case links; returns 404 for all library routes and downloads; excludes sitemap. | Owner-approved gate enabled; production checks passed |
| AL-05 | P1 | As owner, run automated regression, locale/download/visibility tests, responsive and keyboard review, and confirm Vercel preview before separate release approval. | 12/12 unit, lint/build, 107 production HTTP checks passed; live/browser QA follow-up |

Not in scope: PDF/DOCX export, uploads, CMS, paid downloads, authentication, tracking, real-company records, AI assistant. No new dependencies.

Release approval received 2026-12-19; PR #30 is the release vehicle. Mobile/keyboard visual follow-up remains tracked under #23; no fabricated UAT results.

## v1.5 — Interactive Demo Center (PF-020 / #31)
[PF-020 #31](https://github.com/alextranwork2025/portolio/issues/31) — scope approved 2026-12-19.
| Story | Priority | Acceptance / deliverable | Status |
|---|---|---|---|
| DC-01 | P1 | Four bilingual Lab links; preserve Payroll URL; nav/home discovery gated. | Owner approved; implemented and automated checks passed |
| DC-02 | P1 | HRM presets, validation, invalidation after edit, activation guard, immutable final state. | Owner approved; implemented and automated checks passed |
| DC-03 | P1 | Workflow role/state checks, threshold routing, return/revise, final state and history. | Owner approved; implemented and automated checks passed |
| DC-04 | P1 | First-match order decision table, presets, boundary cases and explanations. | Owner approved; implemented and automated checks passed |
| DC-05 | P0 | Bilingual evidence, unit/HTTP regression, noindex and visibility, browser UAT and separate owner release. | Owner approved; 21/21 unit, lint/build, 99 production HTTP checks passed; live UAT pending |

No real records, integrations, actual authorization, analytics or AI. #23 remains long-term accessibility/usability follow-up.

Release gate enabled with explicit owner approval 2026-12-19, PR #32. Full device/keyboard review remains in #23; #31 tracks release verification.

## v1.6 — BA Methodology (PF-021 / #33)
[PF-021 #33](https://github.com/alextranwork2025/portolio/issues/33) — continuation approved 2026-12-19.
| Story | Priority | Acceptance / deliverable | Status |
|---|---|---|---|
| BM-01 | P1 | VI/EN lifecycle hub + five stage detail pages; iterative navigation. | Owner approved; implemented and automated checks passed |
| BM-02 | P1 | 5 guides (15 techniques, inputs/outputs, exit criteria, pitfalls/examples, evidence links to existing pages). | Owner approved content 2026-12-19 |
| BM-03 | P1 | 25 interactive checklist items, progress/reset, localized Markdown copy and text fallback. | Owner approved; implemented and automated checks passed |
| BM-04 | P0 | Scoped nav/home links, independent preview gate/noindex; production 404 and sitemap exclusion. | Owner-approved gate enabled; production QA passed |
| BM-05 | P1 | Automated content/logic and route regression, browser/device UAT, owner review, release. | 26/26 unit, lint/build, 115 production HTTP checks passed; live smoke pending |

No new packages, accounts, telemetry, personal records, AI. #23 remains usability/accessibility follow-up. No production merge before owner approval.

Release approval received 2026-12-19, PR #34. Full accessibility and mobile review continues in #23; #33 records production verification.

## v1.9 BA Learning Hub — PF-023 (#37, scope approved 2026-12-22)
| Story / issue | Priority | Scope / acceptance reference |
|---|---|---|
| LH-01/02 (#38) | P0 | Hub and four-level roadmap, BRD LH-01/02 |
| LH-03/04 (#39) | P0 | 15 lessons and 5 domains, BRD LH-03/04 |
| LH-05/09 (#40) | P0/P1 | 10 scenarios and interactive quiz, BRD LH-05/09 |
| LH-06/07 (#42) | P0/P1 | 50 interview Q&A and filters, BRD LH-06/07 |
| LH-08/10 (#41) | P1/P0 | Local progress, QA, publish gate, BRD LH-08/10 |

All stories in preview review until owner accepts content and release; no production publication in scope approval.

### v1.9 release acceptance (2026-12-22)
Owner approved all five story groups and content; release validation and deployment evidence in Epic #37 / PR #43. Full device and assistive-technology UAT tracked separately in #23.

## v1.9.1 SEO & Brand Identity — PF-024 (#44)
| Story | Priority | Acceptance |
|---|---|---|
| SEO-01 | P0 | Localized metadata and social images; canonical, hreflang and indexing controls preserved |
| SEO-02 | P0 | Original logo, accessible brand navigation and favicon assets |
| SEO-03 | P0 | WebSite/Person/ProfilePage/BlogPosting structured data and internal learning link |
| SEO-04 | P0 | Regression testing and preview review; production only on owner approval |
| SEO-05 | P1 | Owner verifies Search Console access; submit sitemap and monitor search performance |

## v1.10 Homepage & Conversion Optimization — PF-025 (#46)
| Story | Priority | Points | Acceptance |
|---|---|---:|---|
| HP-01 | P0 | 3 | Hero identity, proposition, project/CV/contact links |
| HP-02 | P0 | 2 | Verified highlights and professional profile |
| HP-03 | P0 | 3 | Featured projects and routes |
| HP-04 | P0 | 3 | Featured cases, simulation distinction |
| HP-05 | P1 | 2 | Lab showcase and direct links |
| HP-06 | P1 | 2 | Methodology and skills links |
| HP-07 | P1 | 3 | Compact Knowledge & Resources |
| HP-08 | P0 | 3 | Contact and CV CTA, preview retained |
| HP-09 | P0 | 3 | Responsive and keyboard accessibility |
| HP-10 | P0 | 3 | SEO/performance and regression |
| HP-11 | P1 | 2 | Measurement definitions; no tracking |
| HP-12 | P0 | 2 | Preview QA and separate release approval |
| Total | | 31 | See BRD PF-025 |

All stories reviewed in preview; owner release gate open. Full device and assistive-technology UAT remains tracked separately in #23.

## v1.10.1 Interactive Resume — PF-026 (#48)
| Story | Priority | Acceptance |
|---|---|---|
| IR-01 | P0 | Text-only Alex header, favicon preserved |
| IR-02 | P0 | Original CV portrait, role, summary and CV/contact actions |
| IR-03 | P0 | Contact then education; CV-backed verified fields only |
| IR-04 | P0 | Reverse chronological five-job timeline with bullet contributions and project links |
| IR-05 | P0 | Selected projects followed by core competencies; existing route contracts unchanged |
| IR-06 | P0 | VI/EN, responsive, theme, SEO regression, portrait and CV checks; preview approval |
