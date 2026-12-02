---
name: yata-qa-verify
description: >-
  Pre-commit and pre-PR verification runbook for the YATA Next.js 16 + Payload
  CMS 3.93 project. Includes static checks, architectural guardrails, and a
  parallel multi-agent audit script (`scripts/qa_audit_workflow.py`) runnable
  with `run_workflow`. Use before committing or after major feature work.
---

# YATA QA & Verification Runbook

Run this checklist after completing a CMS feature, frontend page, or refactor.

## Recommended Model Split

- **Parallel Audit Workers**: Hydrogen (`model="flash"` in `run_workflow`)
- **Final Aggregation & Fixes**: Neon or Carbon (`model="inherit"`)

## 1. Automated Verification Commands

Run commands with `npm` (not `pnpm`):

1. **TypeScript Check (Required — replaces broken `npm run lint`)**:
   ```powershell
   npx tsc --noEmit
   ```
   *(Note: `npm run lint` currently crashes with `Converting circular structure to JSON` due to `FlatCompat` in `eslint.config.mjs`.)*

2. **Payload Type & Import Map Sync** (whenever `src/collections/`, `src/globals/`, `src/payload.config.ts`, or `src/components/admin/` change):
   ```powershell
   npm run generate:types
   npm run generate:importmap
   ```

3. **Production Build Check**:
   ```powershell
   npm run build
   ```
   Confirm all static/SSG frontend routes compile cleanly (`/`, `/about`, `/what-we-do`, all 5 `/what-we-do/[slug]` routes, `/news-stories`, `/news-stories/[slug]`, `/contact`).
   *(Note: `next/font/google` requires network access during the first production build.)*

4. **Tests (when PostgreSQL is running locally)**:
   - Integration (Vitest): `npm run test:int`
   - E2E (Playwright — start `npm run dev` first so `reuseExistingServer: true` picks it up): `npm run test:e2e`

## 2. Parallel Multi-Agent Audit (`run_workflow`)

For broader reviews across multiple files or before a PR, run the bundled workflow script using the `run_workflow` tool:

- **ScriptPath**: `<workspace>/.agents/skills/yata-qa-verify/scripts/qa_audit_workflow.py`
- **Optional Args**: `{"scope": "src/app/(frontend) src/components/frontend"}` (defaults to `"all"`)

The script runs 3 phases:
1. **Static Check**: Executes `npx tsc --noEmit` via `call_tool('run_command')`.
2. **Parallel Domain Audit (`model="flash"` / Hydrogen)**: Fans out 3 read-only `research` subagents concurrently:
   - *Payload & Data Strategy Auditor* (95% Local API / 5% REST / 0% GraphQL, `overrideAccess: false`, `(payload)` isolation)
   - *Next.js 16, Tailwind v4 & Motion Auditor* (`await params`, `<Suspense>` for `useSearchParams`, `@layer base`, `motion/react` imports)
   - *Accessibility & Code Style Auditor* (semantic HTML, ARIA, keyboard handlers, `handle*` naming, no TODOs/placeholders)
3. **Final Aggregation (`model="inherit"` / Neon or Carbon)**: Merges findings into a single prioritized `PASS` / `FAIL` report.
