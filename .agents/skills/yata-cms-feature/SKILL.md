---
name: yata-cms-feature
description: >-
  Step-by-step runbook for creating or ,,/ wiring Payload CMS 3.93 collections,
  globals, Server Actions, and Postgres migrations into the YATA Next.js 16
  frontend using the Payload Local API. Use whenever adding CMS schemas or
  migrating static data from `src/data/yata-data.ts` to Payload.
---

# YATA CMS Feature & Data Wiring Runbook

Follow this procedure when adding a Payload Collection/Global or replacing static mock data in `src/data/yata-data.ts` with live PostgreSQL data. Pair with the bundled `payload` skill (`.agents/skills/payload/SKILL.md`) for field/hook syntax details.

## Recommended Model

- **Schema & Access Control Design**: Carbon (`/plan`)
- **Implementation & Wiring**: Neon

## Steps

1. **Define Collection or Global**
   - Place collections in `src/collections/<Name>.ts` and globals in `src/globals/<Name>.ts`.
   - Always define explicit `access` rules (never rely on implicit defaults for public mutations like Contact Us inquiries).
   - Keep field names aligned with existing frontend interfaces in `src/data/yata-data.ts` so UI components require minimal churn during migration.

2. **Register in Payload Config**
   - Import and register the new collection or global in `src/payload.config.ts`.
   - If you add or rename any custom Admin UI component under `src/components/admin/`, register its path relative to `src/` (since `importMap.baseDir` points to `src/`).

3. **Regenerate Types & Import Map**
   - Run `npm run generate:types` to update `src/payload-types.ts` (note: Postgres IDs are `number`, not `string`).
   - Run `npm run generate:importmap` if any admin components changed.

4. **Read Data in Frontend via Local API (95% Default)**
   - In Server Components (`src/app/(frontend)/**`), query directly with `getPayload({ config })`:
     ```ts
     import { getPayload } from 'payload'
     import config from '@payload-config'

     const payload = await getPayload({ config })
     const { docs } = await payload.find({
     	collection: 'programs',
     	depth: 1,
     	sort: 'indexLabel',
     })
     ```
   - Never use `fetch('/api/...')` inside Server Components.
   - Never create GraphQL queries, mutations, or endpoints (0% GraphQL).
   - If passing a `user` object into Local API calls, always set `overrideAccess: false`.

5. **Handle Forms via Next.js Server Actions**
   - For public form submissions (such as `ContactPathways` for `Collab`, `Sponsor`, and `Join`), create a Server Action (`'use server'`) that validates input (e.g., with Zod or explicit guards) and calls `payload.create({ collection: '...', data })`.
   - Reserve client-side `fetch('/api/...')` strictly for real-time interactive widgets without route navigation (live search popup, infinite scroll, polling).

6. **Database Migrations (Before Staging/Production)**
   - Local development uses Payload's automatic schema push against `DATABASE_URL`.
   - Before deploying, create a migration:
     `npm run payload -- migrate:create`
   - Reminder: ensure `DATABASE_URL` in `.env` includes a valid Postgres password; missing passwords surface as cryptic SCRAM `unhandledRejection: undefined` errors.

7. **Verify**
   - Run `npx tsc --noEmit` (must exit `0`).
   - If Postgres is running locally, run `npm run test:int` (note: tests share `DATABASE_URL` with dev).
