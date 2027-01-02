# Git — rule

> Single source of truth for Git workflow, branch/commit/PR naming, staging, history hygiene, and safety rules. File and directory naming → `naming.md`.

## Branches

`main` is the default, always-releasable branch.

### Naming

`<type>/<short-kebab-description>` — lowercase, ASCII only, `kebab-case`, no spaces, underscores, or trailing hyphens. Keep it under 50 characters.

| Prefix      | When to use                                        | Example                        |
| ----------- | -------------------------------------------------- | ------------------------------ |
| `feat/`     | New feature or user-facing capability              | `feat/env-manifest-setup`      |
| `fix/`      | Bug fix (non-emergency)                            | `fix/dark-mode-contrast`       |
| `refactor/` | Code restructuring without behavior change         | `refactor/auth-cookie-helpers` |
| `perf/`     | Performance improvement                            | `perf/kv-cache-invalidation`   |
| `style/`    | CSS/formatting/class-order changes (no logic)      | `style/focus-ring-tokens`      |
| `docs/`     | Documentation or `.agents/rules/` changes only     | `docs/git-conventions`         |
| `test/`     | Adding or updating unit/E2E tests                  | `test/cookie-consent-api`      |
| `chore/`    | Tooling, deps, scripts, config, maintenance        | `chore/remove-table-formatter` |
| `hotfix/`   | Urgent fix branched from and merged back to `main` | `hotfix/jwt-expiry-check`      |
| `revert/`   | Reverting an earlier commit or PR                  | `revert/link-color-mix`        |

Optional ticket/issue ID goes right after the prefix: `feat/123-session-rotation`.

Avoid vague names: `update`, `changes`, `wip`, `temp`, `test`, `fix`, `stuff`, `new-feature`.

### Lifecycle

- One logical concern per branch.
- Keep branches short-lived; sync against `main` via `git rebase origin/main` while the branch is unshared.
- Delete merged branches locally and remotely after merging.
- Never commit directly to `main` with unrelated work in flight; never force-push or rewrite published `main` history.

## Commit messages (Conventional Commits)

### Format

```text
<type>(<scope>): <subject>

[optional body — explain WHY and trade-offs, wrapped at ~72 chars]

[optional footer(s): BREAKING CHANGE:, Closes #123, Refs #123]
```

- `scope` is recommended for targeted changes and optional for repo-wide changes.
- Breaking changes: append `!` before `:` (e.g. `feat(auth)!: drop legacy session cookie`) and add a `BREAKING CHANGE: <reason and migration>` footer.

### Types

| Type       | When to use                                                    |
| ---------- | -------------------------------------------------------------- |
| `feat`     | New feature or capability                                      |
| `fix`      | Bug fix                                                        |
| `refactor` | Restructuring without changing observable behavior             |
| `perf`     | Measurable performance improvement                             |
| `style`    | Visual/CSS/formatting/class-order tweak with no logic change   |
| `docs`     | Documentation, README, comments, or `.agents/` rules/skills    |
| `test`     | Unit or E2E test additions/fixes                               |
| `chore`    | Maintenance, scripts, lint config, removing unused tooling     |
| `build`    | Build system, bundler, Vite, Wrangler, or dependency updates   |
| `ci`       | `.github/` workflows and setup actions                         |
| `revert`   | Reverting a previous commit (include original SHA in the body) |

### Scopes

Use a concise, lowercase `kebab-case` scope matching the changed area. Common scopes for this repo:

| Scope     | Area                                                                  |
| --------- | --------------------------------------------------------------------- |
| `ui`      | `app/components/ui/` MD3 components                                   |
| `styles`  | `app/styles/`, CSS tokens, `@layer`, Tailwind utilities               |
| `routes`  | `app/routes/`, `app/routes.ts`, loaders/actions                       |
| `auth`    | Login, register, confirm, JWT sessions, passwords, banned emails      |
| `admin`   | Admin panel routes and `server/services/admin/`                       |
| `db`      | Drizzle schema, `drizzle/`, `drizzle-prod/`, Kysely queries           |
| `api`     | REST/JSON API routes under `app/routes/api/`                          |
| `server`  | `server/` services, `BaseService`, decorators, responses, `worker.ts` |
| `shared`  | `shared/` constants, enums, validators, utils                         |
| `mail`    | React Email templates and `server/lib/mail/`                          |
| `r2`      | R2 uploads and `R2FileUploader`                                       |
| `queue`   | Cloudflare Queues handlers and wiring                                 |
| `cron`    | Cloudflare Cron triggers and handlers                                 |
| `consent` | Cookie consent banner, cookies, and API                               |
| `env`     | `.env.example`, `.dev.vars.example`, `scripts/lib/env-manifest.ts`    |
| `seo`     | `createMeta`, JSON-LD, sitemap/robots                                 |
| `i18n`    | Localization keys (`shared/locales/`) and `getMessageByKey`           |
| `scripts` | `scripts/` automation and formatters                                  |
| `lint`    | `.oxlintrc.json`, `.oxfmtrc.json`, `stylelint.config.js`              |
| `deps`    | `package.json`, `pnpm-lock.yaml`, dependency upgrades                 |
| `config`  | `wrangler.example.jsonc`, `tsconfig*.json`, `vite.config.ts`          |
| `docs`    | `README.md`, `AGENTS.md`, `.agents/docs/`                             |
| `rules`   | `.agents/rules/`, `.agents/skills/`                                   |
| `tests`   | Vitest unit tests and Playwright E2E tests                            |
| `ci`      | `.github/` workflows and actions                                      |

### Subject rules

- **English**, **imperative mood** (`add`, `fix`, `remove`, `sync` — not `added`, `fixes`, `removing`).
- **Lowercase** first letter after `: ` (preserve proper nouns and acronyms like `MD3`, `D1`, `KV`, `R2`, `JWT`, `CSS`).
- **No trailing period** (`.`).
- Target **≤ 72 characters** for the entire header line.
- State the concrete outcome, not a generic label.

### Body & footers

- Leave one blank line between subject and body.
- Explain **why** the change is made, constraints, or rejected alternatives — the diff already shows _what_ lines changed.
- Wrap body lines at ~72 characters.
- Reference issues/PRs in footers: `Closes #12`, `Refs #34`.
- Reverts:

```text
revert: fix(styles): use focus-visible in uix-link-primary

This reverts commit 0ec37e8.
Reason: regresses focus outline contrast on light theme.
```

### Examples

Good:

```text
chore(scripts): remove markdown table formatter
docs(rules): fix --bp-tablet typo and sync token docs
fix(styles): improve dark-mode contrast and focus rings
feat(env): add manifest-driven local env setup
chore(lint): add WebSocketPair readonly global
```

Bad:

```text
styles refr
env update
ui renamed
better docs
wip
fixed bug.
```

## Commit granularity & staging

- **Atomic commits** — one logical change per commit. Split unrelated concerns (e.g. a bug fix, a docs tweak, and a dependency bump belong in separate commits).
- **Separate formatting** — avoid mixing mass `pnpm fmt` / `pnpm fmt:style` rewrites into a functional commit; run them on the files you touch or commit formatting-only changes as `style(...)` / `chore(...)`.
- **Explicit staging** — stage specific paths (`git add path/to/file`), never blind `git add -A` or `git add .` that can pull in secrets, scratch outputs, or unrelated edits.
- **Inspect before committing** — always check `git status` and `git diff --staged` (no secrets, no debug logs, no stray edits).
- Aim for every commit to leave the repo passing `pnpm typecheck`, `pnpm lint`, and `pnpm test`.

## Pull requests & merging

- **PR title** follows Conventional Commits (`<type>(<scope>): <subject>`) — it becomes the squash commit header on `main`.
- **PR description** includes:
  - **Summary**: what changed and why (1–3 bullets).
  - **Changes**: key files/areas touched.
  - **Verification**: commands run and outcomes (e.g. `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm check:docs`, `pnpm test:e2e`, browser check for UI).
  - **Notes**: migrations, env vars, breaking changes, or screenshots for UI updates.
- **Merge strategy**:
  - Default: **Squash and merge** so `main` has one Conventional Commit per PR.
  - Use **Rebase and merge** only when all commits in the branch are already clean, atomic, Conventional Commits.
  - Avoid stray merge commits when syncing a branch with `main` (prefer `git rebase origin/main`).
- Keep PRs small and single-purpose; resolve review comments before merging.

## History, tags & safety

- Keep `main` linear and never rewrite published history (`git push --force` on `main` is forbidden).
- On your own unmerged feature branch, after rebasing, use `git push --force-with-lease` — never bare `--force`.
- Never run destructive commands (`git reset --hard`, `git checkout -- .`, `git clean -fd`) when uncommitted work could be lost without explicit confirmation.
- **Release tags** (when cutting a release): annotated SemVer tags `vMAJOR.MINOR.PATCH` (`git tag -a v1.0.0 -m "Release v1.0.0"`).

## Files: commit vs ignore

### Never commit

- Secrets & local env: `.env*` (except `.env.example`), `.dev.vars*` (except `.dev.vars.example`), `.secrets`, private keys, tokens, API keys.
- Local Cloudflare config: `wrangler.jsonc` (commit only `wrangler.example.jsonc`).
- Generated/build/cache artifacts: `node_modules/`, `.wrangler/`, `.build/`, `build/`, `.react-router/`, `*.tsbuildinfo`, `worker-configuration.d.ts`, `db-exports/`.
- Test artifacts: `test-results/`, `test/results/`, `test/report/`.
- OS/private clutter: `.DS_Store`, `private/`.

### Always commit together with their source changes

- `drizzle/*.sql`, `drizzle/meta/*` (and `drizzle-prod/` when applicable) alongside `server/database/` schema changes. Never hand-edit already-applied migrations — generate new ones with `pnpm db:generate` / `pnpm db:generate:prod`.
- `pnpm-lock.yaml` only when `package.json` dependencies change.
- `.env.example` and `.dev.vars.example` regenerated via `pnpm env:examples` after editing `scripts/lib/env-manifest.ts` (never edit by hand).
- Line endings are enforced as **LF** via `.gitattributes` (`* text=auto eol=lf`).

## Pre-commit / pre-PR verification

CI (`.github/workflows/ci.yml.disabled`) is disabled — run checks locally before committing/merging:

```bash
pnpm typecheck    # wrangler types + react-router typegen + tsc -b
pnpm lint         # oxlint
pnpm test         # vitest (unit)
pnpm check:docs   # verifies .agents/ links and script refs in package.json
pnpm fmt          # format + sort imports (oxfmt)
pnpm fmt:style    # stylelint --fix + Tailwind class order
```

- Run `pnpm test:e2e` for auth, routing, or end-to-end flow changes.
- Run the `auto-test-browser` skill after UI/CSS changes.
- After editing `.agents/**`, `README.md`, `AGENTS.md`, or `package.json` scripts, `pnpm check:docs` must pass.

## Agent & automation rules

- **Never** modify `git config` (`user.name`, `user.email`, etc.) — commit with the repo's configured identity.
- **Never** bypass hooks with `--no-verify` unless explicitly asked. If a pre-commit hook reformats files, restage and retry once.
- **Never** use interactive commands (`git add -i`, `git rebase -i`, `git commit` without `-m`).
- **Never** amend published commits, push, force-push, delete remote branches, or open/merge PRs unless explicitly requested.
- Commit only when the user asks to commit.
