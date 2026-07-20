@AGENTS.md

# multi-facet

Full-stack web app. Next.js 16 (App Router, Turbopack) · TypeScript · Tailwind 4 · Postgres via Drizzle.

Built on a VPS that is a **build box only** — nothing is served from it, deploys go elsewhere.

## Commands

| Task | Command |
| --- | --- |
| Dev server | `npm run dev` |
| Full gate (run before every commit) | `npm run verify` |
| Typecheck | `npm run typecheck` |
| Lint | `npm run lint` |
| Test | `npm run test` (watch: `npm run test:watch`) |
| Build | `npm run build` |
| Generate migration from schema | `npm run db:generate` |
| Apply migrations | `npm run db:migrate` |

`npm run verify` is exactly what CI runs. If it passes locally it passes in CI.

## Layout

```
src/app/       Next.js App Router — routes, layouts, pages
src/db/
  schema.ts    Drizzle table definitions — the source of truth for the DB
  index.ts     getDb() — lazy client, so build and tests need no live database
drizzle/       Generated migrations. Committed. Never hand-edit.
```

## Rules

### Git
- Branch off `main` for every change. Never commit directly to `main`.
- Commit small and often — at every green checkpoint, not at end of session. Push every commit; this box is not a backup.
- Conventional commits: `feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`.
- Merge via PR once CI is green. Claude may self-merge.
- **Ask first** before `push --force`, history rewrites, or deleting shared branches.

### Quality
- `npm run verify` must pass before any commit. Never claim something works without showing the output.
- Every bugfix gets a regression test. Every new module gets at least a smoke test.
- No `any`, no `@ts-expect-error`, no disabled lint rules without a comment explaining why.

### Secrets
- Never commit secrets. `.env*` is gitignored except `.env.example`.
- Adding a new env var means updating `.env.example` in the same commit, with a comment on where to get the value.
- Never print real secret values into logs, test output, or terminal.

### Database
- Schema changes go through `src/db/schema.ts` → `npm run db:generate` → commit the generated migration.
- Never hand-write or edit files in `drizzle/`.
- Never run destructive SQL against a database you did not create locally.

### Working style
- Plan before building anything non-trivial; get approval, then execute.
- Read `node_modules/next/dist/docs/` before writing Next-specific code — this Next version differs from training data (see AGENTS.md).
- Long-running processes (dev server, watchers) go in the background or tmux, never blocking.
- Leave every task in a working, committed state.

## Known issues

- `npm audit` reports 6 moderate advisories from a transitive `postcss` inside `next`. The offered fix downgrades Next to 9.3.3 — do not apply it. Clears when Next bumps its own dependency.
- Auth is deliberately not implemented yet. It lands as its own PR.
- `src/db/schema.ts` holds a placeholder `examples` table so migrations have something to target. Delete it once the real domain model exists.
