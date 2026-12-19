# Ways of Working

## Roles
- Product Owner (repository owner): scope, priorities, content, acceptance, release approval.
- BA (assistant or owner): refine requirements, AC, gap analysis, UAT and decisions; no authority to invent facts.
- Developer (owner or AI): implement assigned issue and provide evidence; no direct production push.
- Reviewer/QA (owner or AI supporting owner): review diff, test, record findings. Owner has final acceptance.

## Operating rhythm
Weekly planning: choose Ready issues within capacity; weekly review/demo: compare against AC; retrospective: one improvement. Update issue on blocker and before handoff.
GitHub Issues are authoritative. Proposed native GitHub Project board: Portfolio Product Board (create manually if not yet present). Suggested fields Status (Backlog, Ready, In Progress, Review, Done), Priority (P0/P1/P2), Sprint (S1–S4/Post-MVP/Future), Estimate (hours), Epic. Board by status; table by sprint; roadmap view by release if dates known. Until configured, issue titles and bodies contain planning fields; closed only on acceptance.

## Git workflow
Keep main stable. Each issue uses feat/PF-xxx-short-description, fix/PF-xxx-short-description, or docs/PF-xxx-short-description from current main. Commit with task ID; PR to main with link, changes, tests, screenshots (if applicable) and limitations. Do not merge until reviewed. Use squash merge if preferred; delete completed branch after merge. Avoid committing secrets or unapproved personal data. Production deployments only after owner approval; validate preview first, tag releases after acceptance.
For parallel AI work use separate git worktrees and branches (one issue/agent); assign files before coding. Do not modify shared navigation/routing/styles/dependencies or registry in competing tasks; coordinate a separate integration change. Read repo AGENTS.md and applicable Next.js installed docs before coding.
**Trước khi code, bắt buộc đọc `COMPONENT_REGISTRY.md`, liệt kê component sẽ reuse trong task này, sau đó mới implement.**
Run npm run lint and npm run build after code changes; report actual results and files changed. Do not claim unexecuted tests passed.

## DoR / DoD
Ready: user value, scope, testable AC, estimate, dependencies, data/content permission identified.
Done: AC demonstrated, code tests checked if applicable, content approved, responsive/locale checked where affected, PR approved and merged, issue closed. Release is separately approved.

## Change control / decisions
New features: create issue, link impacted BRs, estimate and dependency, owner approves priority and change to BRD/roadmap via PR. Record decisions with date, options, reason, owner and status in issue or PR. No silent scope growth.

## Risk register
| Risk | Mitigation |
|---|---|
| Public visibility / confidentiality | Anonymize; approve only public content; keep working CV/evidence private |
| Inaccurate claims | Confirm and cite permitted evidence; label expectations/simulation |
| Duplicate code / concurrent AI edits | Registry, worktree isolation, short PRs, explicit shared-file coordination |
| Time or deployment uncertainty | Relative sprints, preview and release gates, rollback to last known good deployment |
