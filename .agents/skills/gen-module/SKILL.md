---
name: gen-module
description: Generate any module (route, component, service, hook, store, API endpoint) following all project rules. Read .agents/rules/README.md first.
argument-hint: <description of what to create>
---

# Generate Module

Generate any module based on the description provided. Infer what needs to be created from context.

## Steps

1. **Identify what to create** from the description:

| What you're building        | Location                                | Rules to read                                               |
| --------------------------- | --------------------------------------- | ----------------------------------------------------------- |
| Route (page)                | `app/routes/*/`                         | `routes.md`, `styling.md`, `tokens.md`, `server.md`         |
| Page-specific component     | `app/components/pages/{page}/`          | `components.md`, `md3-design.md`, `styling.md`, `tokens.md` |
| UI component (primitive)    | `app/components/ui/`                    | `components.md`, `md3-design.md`, `styling.md`, `tokens.md` |
| Custom component (business) | `app/components/custom/`                | `components.md`, `md3-design.md`, `styling.md`, `tokens.md` |
| Server service              | `server/services/`                      | `server.md`                                                 |
| API endpoint                | `server/api/`                           | `server.md`                                                 |
| Hook                        | `app/lib/hooks/`                        | `naming.md`                                                 |
| Shared util / validator     | `shared/utils/` or `shared/validators/` | `naming.md`                                                 |
| Queue / cron handler        | `server/cloudflare/`                    | `server.md`                                                 |

2. **Read the relevant rules** from `.agents/rules/` — always include `aliases.md` for imports. Comment rules: `README.md` § "Key rules summary".

3. **Generate all needed files:**
   - Route with data → `route.tsx` + `route.server.tsx` (inline Tailwind by default; add `route.css` ONLY when needed per `styling.md` § "3-tier hybrid")
   - Route without data (static) → single `route.tsx` (inline Tailwind by default)
   - Page-specific component → `app/components/pages/{page}/{component}.tsx` (inline Tailwind by default; `.css` ONLY when complicated → `components.md`)
   - UI / custom component → `component.tsx` + `component.css` (BEM + `@apply`, wrapped in `@layer components` or `@layer custom`)
   - Service → `service.ts`

   > **Style files** — ALWAYS `.css` (Tailwind v4 `@apply` works natively in `.css` via `@tailwindcss/vite`). Register every co-located `.css` **once in `app/styles/main.css`** — **NEVER** `import "./component.css"` inside a `.tsx` file. → `styling.md`

4. **Register if needed:**
   - New route → add to `app/routes.ts`
   - New co-located `.css` → add `@import` once in `app/styles/main.css`
   - New service → add to `server/services/index.ts` and `server/core/types.ts`

5. **Sizing & UI guardrails (before finishing any UI/route):**
   - **Fluid root `1rem ≈ 6.86–8px`** (NOT 16px!) — prefer calibrated Tailwind utilities (`--spacing: 0.75rem`, `text-sm`..`text-5xl`, `rounded-xs`..`rounded-2xl`, `h-{comp}-*`, `max-w-unit-*`). If raw `rem` is needed in CSS, multiply standard 16px-based `rem` by **2×**.
   - Never use disabled `text-xs`/`text-base`/`sm:`..`xl:`, never set `font-size < 1.5rem`, never write raw `border-radius < 1rem` for cards/controls.
   - Prefer MD3 components (`Button`, `Checkbox`, `Switch`, `Select`, `TextField`, `Chip`) over raw `<button>`/`<input>`/`<select>`.
   - Adjacent bordered headers MUST share an exact `height` token (`h-top-app-bar-md` + `shrink-0`); sibling controls in one toolbar row MUST share the same height token (`h-btn-sm`, etc.).

6. **Follow all rules** from the read rule files — structure, naming, imports, layers, comments.
