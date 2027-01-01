---
name: refr-module
description: Refactor current file(s) to comply with project rules while preserving behavior. Reads relevant rule files automatically.
argument-hint: [file or description]
---

# Refactor Module

Refactor the current file or selected open files to comply with project rules. Behavior must not change.

## Steps

1. **Read `.agents/rules/README.md`** to find relevant rules for the file(s) being refactored.

2. **Match file to rules:**

| File pattern                 | Rules to read                                                                          |
| ---------------------------- | -------------------------------------------------------------------------------------- |
| `server/**/*.ts`             | `server.md`, `aliases.md`, `README.md` § "Key rules summary"                           |
| `app/routes/**/*.server.tsx` | `routes.md`, `server.md`, `aliases.md`                                                 |
| `app/routes/**/*.tsx`        | `routes.md`, `styling.md`, `md3-design.md`, `components.md`, `tokens.md`, `aliases.md` |
| `app/components/**/*.tsx`    | `components.md`, `md3-design.md`, `styling.md`, `tokens.md`, `aliases.md`              |
| `app/lib/**/*.ts(x)`         | `aliases.md`, `naming.md`                                                              |
| `shared/**/*.ts`             | `aliases.md`, `naming.md`                                                              |
| `**/*.css`                   | `styling.md`, `md3-design.md`, `tokens.md`                                             |

3. **Apply rules** — fix imports, structure, naming, comments, response systems, cascade layers, and run the UI/sizing audit on any TSX/CSS touched:
   - **Fluid `rem` scale (`1rem ≈ 6.86–8px`):** replace 16px-assumed `rem` values (`font-size < 1.5rem`, cramped widths/heights/radii, disabled `text-xs`/`text-base`/`sm:`..`xl:`) with calibrated tokens/utilities (`text-sm`..`text-5xl`, `rounded-xs`..`rounded-2xl`, `h-{comp}-*`, `max-w-unit-*`, or 2× raw `rem`).
   - **CSS imports & layers:** remove any `import "./*.css"` from `.tsx` and register once in `app/styles/main.css`; ensure component/route `.css` is wrapped in the right `@layer`, raw `:hover` is inside `@media (hover: hover)`, and `html.light` stays unlayered with `oklch(100% 0 none)`.
   - **MD3 & alignment:** replace raw `<button>`/`<input>`/`<select>` with MD3 UI components where appropriate; enforce exact shared height tokens on adjacent bordered headers and sibling toolbar controls.

4. **Verify** — behavior unchanged, no server imports in client files, all tokens valid:

   ```bash
   pnpm typecheck && pnpm lint && pnpm test && pnpm fmt && pnpm fmt:style
   ```
