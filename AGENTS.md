# How Many Beers: Codex working instructions

Standing guidance for agents working in `Warconn/how-many-beers`. Read this file, README.md, docs/core-cook-experience.md, docs/design-system.md, docs/work-queue.md and the live issue being implemented. Code and tests are the authority for current behavior. GitHub issue acceptance criteria and the latest explicit owner approval define scope. Historical instructions do not confer approval to merge, deploy or modify hosted data.

## Current authorized work | November 29, 2026

**Only [#173](https://github.com/Warconn/how-many-beers/issues/173): Cooking Mode next-action prioritization and compact multi-dish status (Option B).** See [work queue](docs/work-queue.md) for execution order and acceptance gates. Core parallel cooking (#3) is delivered and closed; production #171 is the known successful baseline (f34998a). Thanksgiving dinner was served at 3:15 PM against a 3:00 PM target; the owner reports good timing and coordination, with friction in step guidance. Preserve scheduling.

First reproduce the reported UI issue and capture the existing schedule with a sanitized fixture derived from the successful production two-turkey cook (read-only inspection only if necessary). Use identical inputs, deterministic clock and events for before/after comparisons. Never copy private raw records into GitHub, modify production or invent missing actuals. Implement only the approved Option B, on a feature branch and PR to dev; stop at tested preview for owner review. No automatic merge, release, migrations or hosted writes. #174 retrospective edits and #150 wings refinement are separate; #138 is on hold. Do not revive #3, #139 or #71.

## Product purpose and guiding experience

How Many Beers is a mobile-first companion for planning and executing a cook involving one or multiple dishes, with a combined chronological schedule/checklist. A good first experience is: **set serving time → add dishes → optionally adjust dish steps/settings → start cooking → leave and resume without lost progress**.

Prioritize usable architecture, intuitive interaction and reliability over complex brisket-specific algorithms, speculative AI features or decorative branding. Start with the simple brisket-and-brats journey. A cook is one session with multiple dishes. Templates initialize dishes; they are not separate cook sessions. Recipe text and .txt/.md import are alternate Add Dish paths. Recipe URL parsing is not yet implemented and must not be presented as working.

Visual direction: calm, polished cooking utility with warm neutrals, restrained burnt-orange accents, readable typography, modest borders and useful whitespace. Avoid generic AI-generated dashboard visuals, excessive cards, loud decorative emoji, long walls of settings and unnecessary modes. Make desktop responsive and phone use practical. Favor the visible action the cook needs next.

## Risk-based CI and release gates

Fast validation is required on every PR commit: typecheck, units and real-browser smoke. Ready PRs to dev additionally run auth/offline; account-related paths automatically require the full desktop/iPhone account matrix. Treat src/account, src/auth, src/domain, global app code, relevant shared components, account tests and migrations as account-affecting. Never bypass required coverage to save time.

Keep feature PRs draft during development and run focused affected Playwright cases locally (test:fast); mark ready once stable. Run full multi-browser regression at dev-to-main release, main push or explicit manual full validation, not each incremental change. Existing required aggregate playwright, build and database-security checks must pass before owner-approved production promotion. Verify branch protection and Cloudflare deployment independently. Keep pinned Chromium/WebKit, screenshots, SQL security, offline/account ownership coverage and fail-closed scope classification; no weakened assertions or skipped required gates. See docs/ci-testing.md.

## Product and persistence safeguards

- Keep the mobile-first serving-time-first flow, combined chronological flat checklist, Beerometer, sticky next-action guide and repeatable observations. Actual activity lifecycle is distinct from selected step, estimated time and checklist completion; only explicitly authored physical boundaries/recorded events establish starts/ends. No fabricated timestamps or timer-only readiness. Preserve original serving targets and independent overlapping activity timing.
- All accounts are free for now. One active cook, multiple independent upcoming plans, personal recipes, searchable Past cooks and Cook Again are delivered. Guests can try the workflow without persistent account saves; preserve legacy guest storage/recovery and existing records. No billing or analytics dashboard approved.
- Recipe selection, management and meal editing remain independent. Reuse existing shared versioned recipe/meal contract and source-aware original/copy saves. Preserve explicit save actions, hidden metadata, stable IDs, archived snapshots, ownership and recovery; do not revive obsolete editor controls or add unneeded modes. See docs/design-system.md and docs/implementation/issue-114-handoff.md.
- Retain canceled/deleted records according to existing policy, protect stale-device state, never overwrite active progress or guess legacy source links. Preserve bounded retries, protected drafts, honest save status, account isolation and explicit conflict handling. No new hosted Supabase changes without verified environment and explicit owner approval. Additive schema changes require real PostgreSQL security, seeded-upgrade and race checks. Existing production migrations are already applied; do not rerun them.
- Existing text/Markdown import and read-only text sharing are delivered. URL import, visual sharing, advanced resource optimization, reminders, social login, and paid features remain deferred.

## Branches, review and deployment

- `main` is the stable release branch. The canonical live site is https://howmanybeers.app on Cloudflare. GitHub Pages URLs, if still reachable, are legacy.
- `dev` is the integrated preview branch at https://dev.how-many-beers.pages.dev/. Cloudflare Pages uses `main` as its Production branch (owner-confirmed October 28, 2026). Configure dev and feature account builds through Preview variables; Production accounts/cloud saving already work against the separate production Supabase project; preserve those settings.
- Work from an up-to-date `dev` on an isolated `feat/*` branch. Use a feature branch named for the active issue, e.g. `feat/19-free-accounts`. Codex may use a `codex/*` branch if required by the environment. Point the PR at **`dev`, never `main`**.
- Do not commit work in progress directly to `dev` or `main`. Do not merge a PR or deploy to production without explicit approval.
- GitHub Actions should run on feature PRs, and Cloudflare should update the primary dev URL only when reviewed changes merge to `dev`.
- Cloudflare custom preview branches have been discussed/configured by the user for `feat/*` and potentially `codex/*`; **verify the actual saved branch filters before assuming** any branch is published. A feature preview may be available via a branch-specific Pages URL.
- The user has considered excluding test-only and docs-only commits from Cloudflare builds using Build watch paths (for example `e2e/**`, `.github/**`, `docs/**`, etc.). Treat these as **desired settings, not proven configuration**. Cloudflare settings are external and cannot be assumed changed by editing this repo. Any change containing application code should still deploy when merged to `dev`.
- Run tests against the feature code locally/in the Codex cloud environment before pushing. Playwright browser tests run against the application server in the task environment; public preview deployment is optional for hands-on user review.

## Engineering and data integrity

Study `src/domain/meal.ts`, `src/domain/cookState.ts`, `src/domain/schedule.ts` and `src/app/page.tsx` before altering cooking behavior. Preserve stable dish/task IDs, cook histories, completion/temperature/equipment event timestamps, notes, backup/export/import, and localStorage schema compatibility. Opening Home or a planner must **never** silently reset `mode: "cooking"` or completed progress. Starting a new cook must not silently overwrite meaningful unfinished work.

Steps conceptually belong to dishes. The overall schedule is derived from all dishes and custom steps. Step edit/remove/reorder paths already exist; reuse domain helpers and cover event-history preservation rather than building a second inconsistent state model. Built-in template steps may be computed instead of stored as fully independent step entities, so inspect the data model before making editable-step guarantees.

Use accessible labels, keyboard-friendly buttons and mobile tap targets. Expose unscheduled/estimated/condition-driven items truthfully. Never portray timing estimates as food safety guarantees.

## User-journey regression coverage

See [the coverage map](docs/user-journey-coverage.md) for implemented pathways,
known cook regressions, whole-UI journeys and manual/hosted boundaries. Preserve
its guest/account/legacy/offline distinctions. Update the map when changing an
experience or adding a concrete regression; do not imply exhaustive device or
hosted-service coverage from mocks. New overnight/mixed-meal journeys run on
desktop/mobile Chromium and iPhone WebKit.

## Test-first feature delivery

1. Read the live issue, current UX spec, source and existing tests. Summarize journey, reproduction and concrete acceptance before editing.
2. Add/adjust deterministic unit and browser regressions for the intended behavior, reproduce failure against the baseline where practical, and preserve successful existing outputs.
3. Implement incrementally; run the actual application and inspect real desktop/mobile screenshots. Use `npm run test:fast -- <affected spec/filter/config>` for types, units and focused browser cases; account/offline-specific commands as documented in docs/ci-testing.md. Do not run the full release suite after each minor change. Never misrepresent mobile Chromium as iPhone WebKit.
4. Validate narrow phone, keyboard/accessibility, single and multi-dish, reload/resume, actual event and archive preservation, relevant guest/account paths. Save failure traces/screenshots. Fix stale selectors without weakening behavioral coverage.
5. Update relevant docs and user-journey coverage. Open a PR targeting dev. Report exact tested SHA, tests, failures/limitations, screenshot evidence and actual Cloudflare feature preview link from the successful deployment check. Do not guess preview URL. Stop for owner acceptance before merge; production is a separate explicit release decision.
6. Commit coherent checkpoints and stop at a safe boundary if session constraints arise. Do not silently expand the scope.

## Communication and collaboration

Keep updates concise, plainspoken and product-oriented. Do not use em dashes. Explain tradeoffs and show the actual tested behavior. Distinguish between implementation complete, local tests passing, CI green, Cloudflare preview deployed and production deployed. Link the issue and PR. If an external account action is unavailable, say so instead of claiming Cloudflare or GitHub settings were changed.

For historical context, consult the linked issues and implementation notes rather than old authorizations.

## Historical decisions

The prior detailed November/October agent instructions are preserved in Git history at [release f34998a](https://github.com/Warconn/how-many-beers/blob/f34998a8e6a6ddcf3ddf3be1a5f5a9b641ca5b50/AGENTS.md). Their old priorities, review and deployment authorizations are historical only. For persistent account preview and redirect configuration, follow docs/dev-account-testing.md and verify actual external settings. Production is main; dev and trusted feature previews use the separate development account environment; do not broaden redirect patterns or change hosted configuration.
