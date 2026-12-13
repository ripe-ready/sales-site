# Ready Ripe sales site

Static marketing/sales site built with [Astro](https://astro.build) and strict TypeScript. Package manager: pnpm.

## Commands

| Command        | What it does                                   |
| -------------- | ---------------------------------------------- |
| `pnpm install` | Install dependencies                           |
| `pnpm dev`     | Dev server at http://localhost:4321            |
| `pnpm build`   | Type-check (`astro check`) and build to `dist/` |
| `pnpm preview` | Serve the built `dist/` locally                |

`pnpm build` must pass before a change is considered done.

## Layout

- `src/pages/` — one file per route (`index.astro` → `/`)
- `src/layouts/` — shared page shells
- `public/` — static assets served as-is

## Git worktrees

Worktrees live in `.worktrees/` at the repo root (git-ignored). Create one per branch:

```sh
git worktree add .worktrees/<branch> -b <branch>
```

Or use the repo-local alias: `git wt <branch>`.
