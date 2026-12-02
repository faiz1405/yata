---
name: yata-agent-workflow
description: >-
  Project-specific AI agent and model routing workflow for the YATA Next.js 16 +
  Payload CMS 3.93 repository. Use when planning a feature, choosing between
  Carbon, Neon, and Hydrogen models, or coordinating multi-step CMS, frontend,
  and QA work across this codebase.
---

# YATA Agent & Model Workflow (Carbon · Neon · Hydrogen)

Use direct model selection (**Carbon**, **Neon**, **Hydrogen**) without Orchestrator mode. Keep responsibilities clear so complex architectural decisions get deep reasoning while routine edits, tests, and parallel audits stay fast and quota-efficient.

## 1. Model Routing Matrix

| Model | Role in This Repo | When to Use | Recommended Slash Command | Subagent / Workflow Tier |
| :--- | :--- | :--- | :--- | :--- |
| **Carbon** | Architecture, Planning & Deep Debugging | • Designing Payload Collections/Globals and Postgres relations (e.g., migrating `src/data/yata-data.ts` to CMS)<br>• Access control (`overrideAccess: false`), complex hooks, and DB migrations<br>• Hard debugging (Next 16 ↔ Payload 3.93 peer conflicts, `eslint.config.mjs`, Postgres SCRAM auth)<br>• Final QA verdict aggregation | `/plan`, `/grill-me`, `/boost` | `model="pro"` (or run main chat on Carbon) |
| **Neon** | Daily Driver Feature Implementation | • Writing `src/collections/*`, `src/globals/*`, and updating `src/payload.config.ts`<br>• Querying Payload Local API (`getPayload`) in Server Components and Server Actions (`'use server'`)<br>• Building editorial frontend pages, `motion/react` animations, and custom Payload Admin UI (`src/components/admin/`) | Normal or `/goal` | `model="inherit"` |
| **Hydrogen** | Fast Iteration, Tests & Parallel Fan-Out | • Copy edits in `src/data/yata-data.ts`, Tailwind spacing/color tweaks, small refactors<br>• Writing/updating Vitest (`tests/int/`) & Playwright (`tests/e2e/`) specs<br>• Routine checks (`npx tsc --noEmit`, `generate:types`, `generate:importmap`)<br>• Parallel audit workers inside `run_workflow` scripts | Normal or `/teamwork` | `model="flash"` or `"flash_lite"` |

## 2. Standard 4-Phase Feature Lifecycle

1. **Phase 1 — Discovery & Plan (Carbon + `/plan`)**
   - Inspect existing collections, routes, and types (`src/payload-types.ts`, `src/data/yata-data.ts`).
   - Activate [`yata-slicing-plan`](../yata-slicing-plan/SKILL.md) to write or update a trackable phased roadmap checklist under `docs/plans/`.
   - Confirm schema fields, access control rules, URL routes, and detailed pseudocode before writing code.
2. **Phase 2 — Implementation (Neon)**
   - For CMS & data tasks, activate [`yata-cms-feature`](../yata-cms-feature/SKILL.md) and [`payload`](../payload/SKILL.md).
   - For public site UI, responsive layout & Figma slicing tasks, activate [`yata-frontend-ui`](../yata-frontend-ui/SKILL.md), [`yata-responsive-design`](../yata-responsive-design/SKILL.md), and [`yata-semantic-seo`](../yata-semantic-seo/SKILL.md).
   - Whenever the sliced design includes interactive animations or micro-interactions, also activate [`emil-design-eng`](../emil-design-eng/SKILL.md) and [`animate`](../animate/SKILL.md).
3. **Phase 3 — Tests, Polish & Parallel Audit (Hydrogen)**
   - Update unit/E2E specs, polish copy/spacing/multi-viewport responsiveness/semantic SEO metadata, stress-test UI with [`break-ui`](../break-ui/SKILL.md), critique motion with [`review-animations`](../review-animations/SKILL.md), and run parallel review workers via [`yata-qa-verify`](../yata-qa-verify/SKILL.md).
4. **Phase 4 — Final Verification & Handoff (Carbon or Neon)**
   - Resolve critical findings, verify `npx tsc --noEmit` and `npm run build`, then summarize clearly.
   - Use `/compact` when switching to an unrelated feature in a long conversation, and `/learn` when capturing a new project convention.

## 3. Non-Negotiable Repository Guardrails

- **Package Manager**: Always use `npm` (`package-lock.json`), never `pnpm`.
- **Data Strategy (95 / 5 / 0%)**: Payload Local API (`getPayload`) in Server Components & Server Actions by default; REST only for strictly client-side live interactivity; **never GraphQL**.
- **Admin Isolation**: Never edit Payload-generated files inside `src/app/(payload)/` manually, except styling in `src/app/(payload)/custom.scss` and regenerating `src/app/(payload)/admin/importMap.js` via `npm run generate:importmap`.
- **Type Check Over Lint**: `npm run lint` currently crashes due to `FlatCompat` circular JSON with `eslint-config-next` 16. Always run `npx tsc --noEmit` instead until ESLint is migrated.
