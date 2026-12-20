# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Commands

Git runs on the host. pnpm and the project scripts run only in the DevContainer.

Each worktree has its own DevContainer. In a new worktree, run `devcontainer up --workspace-folder .` once before the other commands.

```bash
devcontainer up --workspace-folder .                                  # start the container
devcontainer exec --workspace-folder . pnpm install --frozen-lockfile # install from the lockfile
devcontainer exec --workspace-folder . pnpm run buildTS               # compile src/ to esm/
devcontainer exec --workspace-folder . pnpm test                      # run the browser tests
devcontainer exec --workspace-folder . pnpm test __test__/Canvas2DParticle.spec.ts  # run one test file
devcontainer exec --workspace-folder . pnpm run coverage              # run the tests with coverage
devcontainer exec --workspace-folder . pnpm run build                 # build the module, the demo, and the API docs
devcontainer exec --workspace-folder . pnpm run start:dev             # watch the sources and serve docs/demo on port 3000
```

To find the host port of the development server, run `docker port <container> 3000`.

The container has no git. The `pre-commit` hook on the host passes the staged files to `pnpm run pre-commit` in the container.
