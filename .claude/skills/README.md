# Vendored agent skills

Third-party skills, read before they were added. Each folder keeps its licence. Update by re-cloning at a newer commit, reading the diff, and replacing the folder.

| Skill folder | Source | Commit / version | Licence | Notes |
| --- | --- | --- | --- | --- |
| `impeccable/` + `../agents/impeccable-*.md` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `.claude/` build | `2c8eadf` (2026-12-05) | Apache-2.0 | **No design hook installed** (hooks run outside approval). Telemetry off in `.impeccable/config.json`; run with `DO_NOT_TRACK=1`. The engine comes from npm (`impeccable@4.13.2`); point `IMPECCABLE_BIN` at it, or use `npx impeccable`. |
| `web-design-guidelines/` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `5a37a63` (2026-11-20) | MIT | Rules snapshot pinned inside; no network |
| `make-interfaces-feel-better/` | [jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) | `7e2fab5` (2026-12-01) | MIT | |
| `apple-design/`, `animate/`, `choreograph/`, `review-animations/`, `improve-animations/`, `animation-performance/`, `animation-vocabulary/`, `find-animation-opportunities/`, `remove-animations/`, `fix-layout-shift/`, `break-ui/`, `emil-design-eng/`, `learn-taste/` | [emilkowalski/skills](https://github.com/emilkowalski/skills) | `f2a50de` (2026-12-02) | MIT | Web skills only; React Native, Swift and Expo ones left out. `apple-design/` (Apple's fluid-interface and HIG guidance translated for the web) was left out by mistake in #2 and added on 2026-12-07, same commit; checked against Apple's HIG in `docs/apple-hig-check.md` |
| `modern-web-guidance/` | [GoogleChrome/modern-web-guidance](https://github.com/googlechrome/modern-web-guidance) npm `1.0.3` | 1.0.3 | Apache-2.0 | Instructions only (its 17 MB indexes aren't committed); runs `npx modern-web-guidance@1.0.3` with `DISABLE_TELEMETRY=1` |

Not vendored (see `docs/brief-checklist.md` §11): Taste (`learn-taste/` is vendored and user-run only), image-to-code. UI/UX Pro Max is read from a temporary clone outside the repo as a second opinion on palettes and type pairings, and is never committed.

**Rule for every tool and package from now on:** exact package name, exact pinned version, publisher checked on the registry before it runs. No bare `npx <name>` without a version.
