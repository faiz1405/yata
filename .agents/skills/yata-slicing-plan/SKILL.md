---
name: yata-slicing-plan
description: >-
  Structured runbook and template for creating frontend slicing plans and
  phased roadmap checklists stored under `docs/plans/` for the YATA Next.js 16 +
  Payload CMS 3.93 project. Use whenever planning a new static FE sprint,
  translating Figma frames into implementation tasks, or breaking down multi-page
  UI/SEO/responsive work across Carbon, Neon, and Hydrogen models.
---

# YATA Frontend Slicing Plan & Roadmap Runbook

Use this skill during **Phase 1 — Discovery & Plan** (typically on **Carbon** with `/plan`) whenever you need to produce a durable, trackable slicing plan and roadmap checklist under `docs/plans/`.

## Recommended Model

- **Authoring & Updating the Plan**: Carbon (`/plan`)
- **Checking off Tasks During Execution**: Neon (UI, SEO, responsive build) & Hydrogen (QA, tests, polish)

## Procedure

1. **Audit Existing Code First (Reuse-Before-Create)**
   - Inspect `src/app/(frontend)/`, `src/components/frontend/`, `src/data/yata-data.ts`, and `public/images/`.
   - Mark items that already exist and pass standards as `[x]` in the roadmap; list concrete gaps (with exact file paths) as `[ ]` so nothing is rebuilt unnecessarily.

2. **Extract Figma Design Context (When Figma URL Is Provided)**
   - Load `figma-design-to-code` BEFORE calling `get_design_context`.
   - Record the Figma file key, node IDs, updated design tokens (colors, typography, spacing, radii), and static asset inventory in the plan's *Design & Token Sync* section.

3. **Break Work into 6 Standard Phases with Model Tags**
   Tag every actionable item with `[Carbon]`, `[Neon]`, or `[Hydrogen]` (direct model selection, no Orchestrator):
   - **Phase 0**: Design Tokens, Assets & Figma Sync
   - **Phase 1**: Reusable UI Primitives (`src/components/frontend/ui/`) & Layout Shell
   - **Phase 2**: Page-by-Page Static FE Slicing (`src/app/(frontend)/`)
   - **Phase 3**: Modern Semantic SEO & JSON-LD (`yata-semantic-seo`)
   - **Phase 4**: Modern Responsive 4-Viewport & Motion Polish (`yata-responsive-design` + `yata-frontend-ui`)
   - **Phase 5**: Verification, Production Build & E2E QA (`yata-qa-verify`)

4. **Write the Roadmap Document to `docs/plans/<slug>.md`**
   - Follow [references/PLAN-TEMPLATE.md](./references/PLAN-TEMPLATE.md).
   - Keep checkboxes concise, verifiable, and mapped to exact files/routes.

5. **Maintain Live Progress Across Sessions**
   - Update checkboxes (`[ ]` -> `[/]` in progress -> `[x]` done) as phases complete.
   - Recommend `/compact` between major pages/phases so long slicing sessions stay crisp and token-efficient.
