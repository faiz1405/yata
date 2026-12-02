"""Parallel QA audit workflow for the YATA Next.js 16 + Payload CMS 3.93 project.

Run via the `run_workflow` tool:
    run_workflow(
        ScriptPath="d:/me/freelance/.agents/skills/yata-qa-verify/scripts/qa_audit_workflow.py",
        Description="Run YATA parallel QA audit",
        Args={"scope": "all"},
    )
"""

import json

scope = args.get("scope", "all") if isinstance(args, dict) else "all"

FINDING_SCHEMA = {
	"type": "object",
	"properties": {
		"auditor": {"type": "string"},
		"status": {"type": "string", "enum": ["PASS", "WARN", "FAIL"]},
		"findings": {
			"type": "array",
			"items": {
				"type": "object",
				"properties": {
					"severity": {"type": "string", "enum": ["high", "medium", "low"]},
					"file": {"type": "string"},
					"issue": {"type": "string"},
					"recommendation": {"type": "string"},
				},
				"required": ["severity", "file", "issue", "recommendation"],
			},
		},
	},
	"required": ["auditor", "status", "findings"],
}

REPORT_SCHEMA = {
	"type": "object",
	"properties": {
		"overall_status": {"type": "string", "enum": ["PASS", "WARN", "FAIL"]},
		"tsc_passed": {"type": "boolean"},
		"summary": {"type": "string"},
		"priority_actions": {
			"type": "array",
			"items": {"type": "string"},
		},
	},
	"required": ["overall_status", "tsc_passed", "summary", "priority_actions"],
}

phase("Static Type Check")
tsc_passed = True
tsc_output = ""
try:
	tsc_output = await call_tool(
		"run_command",
		CommandLine="npx tsc --noEmit",
		WaitMsBeforeAsync=10000,
		toolSummary="Run TypeScript check in QA workflow",
	)
	log("TypeScript check finished.")
except ToolError as err:
	tsc_passed = False
	tsc_output = f"ToolError ({err.tool}): {err.message}"
	log(f"TypeScript check failed or was denied: {err.message}")

phase("Parallel Domain Audit (Hydrogen / Flash)")
audit_specs = [
	{
		"role": "Payload & Data Strategy Auditor",
		"prompt": (
			f"Audit the repository (scope: {scope}) strictly against the YATA Payload CMS 3.93 rules.\n"
			"Check:\n"
			"1. No fetch('/api/...') calls in Server Components under src/app/(frontend)/.\n"
			"2. Zero GraphQL queries, mutations, or newly added GraphQL endpoints.\n"
			"3. Any Payload Local API call passing a user sets overrideAccess: false.\n"
			"4. No manual edits to generated files in src/app/(payload)/ except custom.scss and importMap.js.\n"
			"5. Collections/globals in src/collections/ and src/globals/ are registered in src/payload.config.ts.\n"
			"Return concise, concrete findings with exact file paths."
		),
	},
	{
		"role": "Next.js 16, Tailwind v4, Responsive & Motion Auditor",
		"prompt": (
			f"Audit the repository (scope: {scope}) for Next.js 16.4.5, Tailwind v4, responsive design, and motion.dev correctness.\n"
			"Check:\n"
			"1. Dynamic route pages ([slug]/page.tsx) type params as Promise<...> and await params.\n"
			"2. Client components calling useSearchParams() are wrapped in <Suspense> on their parent page.\n"
			"3. src/app/(frontend)/styles.css keeps all global element resets inside @layer base.\n"
			"4. Animations import from 'motion/react' (never 'framer-motion') inside 'use client' files, and MotionConfig reducedMotion='user' is active.\n"
			"5. next.config.ts localPatterns covers all local <Image src='/images/...'> paths, and every <Image fill> defines an accurate responsive sizes prop.\n"
			"6. Responsive safety: mobile-first layouts, min-w-0 on flex/grid children with long text, no fixed desktop pixel widths causing mobile overflow, >=44px mobile touch targets, and no critical content hidden behind :hover only.\n"
			"Return concise, concrete findings with exact file paths."
		),
	},
	{
		"role": "Accessibility, Semantic SEO & Code Style Auditor",
		"prompt": (
			f"Audit the repository (scope: {scope}) under src/app/(frontend)/ and src/components/ for accessibility, modern semantic SEO, and code style.\n"
			"Check:\n"
			"1. Semantic HTML5 landmarks (single <main>, labeled <nav>, <article>, <time dateTime>, <address>) and strict heading hierarchy (exactly one <h1> per page, no skipped levels).\n"
			"2. ARIA labels on icon buttons/links, keyboard support (Enter/Space/Escape), and primary links using <Link href>/<a> (not <div onClick>).\n"
			"3. Next.js 16 metadata completeness (metadataBase, unique title/description, canonical), JSON-LD XSS escaping (.replace(/</g, '\\\\u003c')), and robots.ts disallowing /admin & /api if present.\n"
			"4. Event handlers use the 'handle' prefix (handleClick, handleKeyDown, handleSubmit, etc.), explicit TypeScript interfaces (no 'any'), no duplicated reusable UI blocks across pages, no oversized client wrappers where a Server Component suffices, no leftover TODOs/lorem ipsum, and /contact does not render <SupportCta />.\n"
			"Return concise, concrete findings with exact file paths."
		),
	},
]

audit_results = await parallel(
	audit_specs,
	lambda spec: agent(
		prompt=spec["prompt"],
		schema=FINDING_SCHEMA,
		role=spec["role"],
		type_name="research",
		model="flash",
	),
)
log(f"Completed {len(audit_results)} parallel audit tracks.")

phase("Aggregate QA Verdict (Neon / Carbon)")
aggregator_prompt = (
	"Aggregate the static TypeScript check and the 3 parallel audit reports below into a concise "
	"final QA verdict for the YATA repository. Prioritize any high-severity issues first.\n\n"
	f"Scope: {scope}\n"
	f"tsc_passed: {tsc_passed}\n"
	f"tsc_output: {tsc_output[:2000]}\n\n"
	f"audit_results:\n{json.dumps(audit_results, indent=2)}"
)

final_report = await agent(
	prompt=aggregator_prompt,
	schema=REPORT_SCHEMA,
	role="QA Verdict Aggregator",
	type_name="research",
	model="inherit",
)

log(f"Final QA Verdict: {final_report['overall_status']}")
print(json.dumps(final_report, indent=2))
