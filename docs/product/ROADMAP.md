# Product Roadmap — proposed

Start date is relative to owner approval. Four weekly sprints, 5–10h/week. Existing code is reused; estimates subject to baseline.

| Stage | Goal / Deliverable | Items | Exit |
|---|---|---|---|
| S1 (week 1) | Baseline, content plan, scope | [PF-001](https://github.com/alextranwork2025/portolio/issues/3), [PF-002](https://github.com/alextranwork2025/portolio/issues/1) | Inventory reviewed, scope and public content policy approved |
| S2 (week 2) | Complete main profile and evidence template | [PF-003](https://github.com/alextranwork2025/portolio/issues/2), [PF-004](https://github.com/alextranwork2025/portolio/issues/6), [PF-005](https://github.com/alextranwork2025/portolio/issues/4) | Core flow and case template reviewed |
| S3 (week 3) | Publication-ready content and user experience | [PF-006](https://github.com/alextranwork2025/portolio/issues/5), [PF-007](https://github.com/alextranwork2025/portolio/issues/9), [PF-008](https://github.com/alextranwork2025/portolio/issues/7) | Three approved cases; CV/contact, locale and screen tests |
| S4 (week 4) | Quality and release | [PF-009](https://github.com/alextranwork2025/portolio/issues/8), [PF-010](https://github.com/alextranwork2025/portolio/issues/10) | UAT + owner go-ahead, production smoke test, version tag |
| v1.1 (after MVP) | Knowledge Hub / measurement | [PF-011](https://github.com/alextranwork2025/portolio/issues/11) | Privacy review and approved content |
| v2.0 (future) | Interactive demos and AI Portfolio | [PF-012](https://github.com/alextranwork2025/portolio/issues/12) | Separate discovery, budget and security approval |

Dependencies: approved content -> implementation -> validation -> release. S2/S3 can overlap only on independent tasks. If capacity or approvals block P0, extend timeline rather than mark incomplete work done. Review every week; move P1/P2 only with owner decision.

## v1.1 UX Optimization — proposed refinement (PF-015)
1. Sprint 1: compact Home, project/case separation, mobile and navigation, CV preview. Preview UAT, no production merge until owner approval.
2. Sprint 2: deepen actual project descriptions after approval of publishable material.
3. Sprint 3: case study artifacts (clearly marked simulations where applicable).
4. Sprint 4: full accessibility, QA and release validation; measurement only after privacy review.

Knowledge Hub moves after UX refinement; earlier baseline roadmap remains historical.

### Release evidence (19/12/2026)
- Sprint 1 owner-approved, PR #19 merged, Vercel production verified HTTP 200 on VI and EN.
- Sprint 2 project detail pages: four CV-backed experience entries on a separate branch, pending preview and owner content acceptance. Sprint 3 artifacts remain separate.
- Sprint 2 approved via continuation, PR #20 merged. Sprint 3 case evidence implemented on separate branch for UAT; final quality/accessibility and measurement remain Sprint 4.
- Sprint 3 owner-approved; PR #21 merged and production deployed. Sprint 4 quality changes and crawl policy approved for public portfolio, excluding PDF index; analytics remains separate. Preview UAT and production verification required to close v1.1.

## v1.2 Knowledge Hub
v1.1 production commit 42465bf9 approved and verified (PR #22); PF-015 closed with deferred work in #23. PF-011 v1.2: implement bilingual reviewable draft articles and Knowledge Hub UI on feature branch, owner approves individual article publication before editing publication status, run release QA, then merge. Analytics remains gated; CMS later.

- 2026-12-19: owner approved all three bilingual articles; release candidate passes local production-mode QA. Analytics deferred to [PF-017 #25](https://github.com/alextranwork2025/portolio/issues/25) pending privacy approval; usability follow-up remains #23.

## v1.3 Interactive Portfolio
v1.2 production released and verified 19/12/2026, PR #24, commit `a1c604d7`; #11 closed within Knowledge Hub scope. [PF-018 #26](https://github.com/alextranwork2025/portolio/issues/26) implements a focused Payroll Validation Lab (one interactive case + BRD/RTM/UAT). Preview first; owner signs off before publication. Additional HRM/ERP labs after usability evidence; AI discovery remains #12, analytics #25.

- 2026-12-19: v1.3 owner approval received, release gate on; local QA passed. Live deployment evidence tracked in #26 / PR #27. Future lab scope remains subject to discovery.

## Approved direction — v1.4 onward (2026-12-19)
| Version | Outcome | Status / exit |
|---|---|---|
| v1.4 BA Artifact Library | 10 bilingual worked samples, search/filter, detail, editable Markdown downloads, connected Payroll Lab evidence | Owner approved; release candidate passed automated production QA; PR #30 / #29 for live verification |
| v1.5 Interactive Demo Center | Curated entry to interactive demos; discover next HRM/ERP scenario | Owner approved all three new Labs; production QA passed; release via PR #32 / #31 |
| v1.6 BA Methodology | Explain practical BA lifecycle and techniques with traceable examples | Owner approved methodology and toolkit; local production QA passed; PR #34 / #33 for live verification |
| v1.7 Professional Services | Clearly scoped profile/services and contact journey | Planned; owner approves service claims |
| v2.0 AI Portfolio Assistant | AI-assisted visitor Q&A | On hold by owner; do not implement until explicitly resumed |

Earlier AI discovery in #12 is superseded by this approved sequence; #23 usability/accessibility and #25 analytics/privacy remain separate. No implementation of analytics without approval.

### v1.5 delivery decision (2026-12-19)
Owner approved implementation of [PF-020 #31](https://github.com/alextranwork2025/portolio/issues/31): preserve Payroll Lab, deliver HRM profile readiness, equipment approval Workflow Lab, and order decision table Business Rules Lab. Bilingual hub plus interconnected evidence. Preview first; separately approve content and production release. v1.6 Methodology and v1.7 Services remain planned; AI Assistant on hold. v1.4 production verified at commit 538bf9e2 (PR #30, issue #29 closed).

- v1.5 release approval 2026-12-19; local production validation passed. Live deployment evidence tracked in #31. Next: v1.6 BA Methodology, subject to scope approval. AI Assistant remains on hold.

### v1.6 delivery decision (2026-12-19)
Production v1.5 verified at commit 6f863a03, PR #32 / issue #31 closed. Owner requested continuation with [PF-021 #33](https://github.com/alextranwork2025/portolio/issues/33): bilingual BA Methodology, 5-stage iterative lifecycle and 25-item practical toolkit linked to existing proof-of-work. Preview-only until owner approves wording and release. v1.7 Professional Services remains planned, AI Assistant on hold; no analytics without approval.

- v1.6 owner publication approved 2026-12-19; local production validation passed. Live verification in #33. Next v1.7 Professional Services, subject to service scope and wording approval. AI Assistant remains on hold.

## v1.9 Learning Hub — independently approved scope (2026-12-22)
Epic #37. v1.7 Services and v1.8 Toolkit remain proposed, not dependencies.
- Sprint 1: LH-01/02 hub, four levels, BRD and linked stories.
- Sprint 2: LH-03/04 15 bilingual lessons and five domain guides.
- Sprint 3: LH-05/06/07/08/09 ten practice/quiz scenarios, fifty interview Q&A, filters and local progress.
- Sprint 4: LH-10 review content, regression and route gates; owner release approval then merge and production smoke.
Estimate seven working days including content review, subject to UAT. Preview only, owner approves release separately.

- v1.9 owner approved content and official release 2026-12-22; gate enabled. Production verification in Epic #37 and PR #43. v1.7 and v1.8 remain proposed; AI Assistant on hold.

## v1.9.1 SEO & Brand Identity (2026-12-22)
Owner requested SEO improvement and logo design; PF-024 (#44) is an incremental release without changing the approved AI Assistant hold. Implement brand assets, search/social metadata and structured data; validate and review preview before production. Search Console follow-up is separate.

## v1.10 Homepage & Conversion Optimization (2026-12-22)
PF-025 (#46), scope approved. Four stages: UX/hero/highlights; project/case/lab/resources hierarchy; CTA, responsive, SEO and measurement plan; regression, preview UAT and release gate. Original estimate 7 days, 31 story points, subject to actual QA/owner availability. No tracking or AI Assistant. Keep v1.9.1 SEO/brand and all route contracts. Production after separate owner review.

## v1.10.1 Interactive Resume (2026-12-22)
PF-026 (#48): owner requested recruiter-focused digital CV before v1.12 Content Depth. Six ordered sections, remove header icon only, reuse CV photo and existing profile content. Preview and separate production approval. BA Toolkit deferred; no new feature scope.
