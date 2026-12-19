# MVP validation — 2026-12-19

Candidate commit: 002455e05a1bddf92c9ff8d66feea26c7a3cfdcc (before this evidence-only commit).

| Check | Result |
|---|---|
| npm ci (original lockfile) | PASS |
| npm run lint | PASS |
| npm run build (Next 16.3.2, TypeScript) | PASS |
| Chromium browser smoke: 24 VI/EN routes, each at 360, 768, 1440 px | PASS; 200, h1 present, no horizontal overflow |
| Project domain filter | PASS |
| Locale switch retains case study slug | PASS |
| Dark theme persists after reload | PASS |
| Redacted CV PDF | PASS; HTTP 200 and PDF magic bytes, phone and birth date text removed |
| Contact mailto | PASS; approved email link |
| Unknown case slug | PASS; 404 |
| JavaScript page errors during smoke | None observed |

Initial issue: list/about/skills/contact pages rendered H2 rather than H1; shared SectionTitle now supports semantic heading and route pages use H1. Rebuilt and retested successfully.

## P0 status (review candidate, not accepted)
PF-001, 003, 004, 005, 007, 008: implemented; local evidence above. PF-002, 006: owner must approve CV/profile and illustrative cases; PF-009: baseline lint/build/browser smoke pass; full Lighthouse and keyboard/contrast audit pending; PF-010: preview deployment and owner approval pending. Preview is intentionally no-index. No claim of measured production impact. No release tag or issue closure until owner accepts. Rollback: keep main unchanged and revert/close candidate PR if rejected.

Hosting: preview deployment requires explicit authorization because it contains public personal portfolio information.
