# Work queue

Last owner-approved reconciliation: November 29, 2026. The live GitHub issues define acceptance criteria; this file defines the authorized sequence. Old queue/merge authorizations are not current. See [AGENTS.md](../AGENTS.md) for standing engineering and release rules.

## Now: #173 only — approved Cooking Mode Option B

[Issue #173](https://github.com/Warconn/how-many-beers/issues/173) is the sole approved feature implementation. Production release [#171](https://github.com/Warconn/how-many-beers/pull/171), commit `f34998a`, is the known baseline. Dev was synchronized to that code before this docs-only change.

The Thanksgiving meal was successful: owner reports dinner served at 3:15 PM against a 3:00 PM target, with good timing/coordination across oven and deep-fried turkeys. The reported friction was step guidance. Do not redesign or retune scheduling, durations, dependencies or projections.

1. **Baseline first.** Read the current implementation and existing tests. If needed, inspect only the intended completed production cook read-only, using approved access. Derive a sanitized synthetic fixture from relevant step sequence, durations, dependencies and activity boundaries, without private notes/IDs or raw account records. If access is unavailable, report the limitation and use existing synthetic fixtures; don't claim production-derived coverage. Capture deterministic baseline planning, chronology, per-dish planned times, activity transitions and whole-meal projections at identical clock/inputs/events. Separate reported dinner time from recorded click times.
2. **Reproduce.** Demonstrate the actual next-action problem in a synthetic two-turkey scenario, including recorded Holding and unrecorded rest-start variants.
3. **Implement approved Option B.** Improve canonical meal-wide eligible manual action priority; add compact read-only status rows under the Beerometer for multi-dish cooks only. Reuse the existing selector and activity data. Preserve flat chronological checklist, sticky checkbox, Beerometer, readiness gates, one-dish layout, multiple concurrent activities and repeatable observations. No tabs, new dashboard, duplicate scheduler or new persisted state.
4. **Validate.** Show schedule outputs unchanged before/after, except intended guidance selection. Exercise synthetic Thanksgiving, brisket, wings and brats; focused unit/browser regressions, desktop/mobile Chromium, iPhone WebKit via existing required CI, reload, Home and archive/account preservation. Inspect before/after phone and desktop screenshots. Use risk-based tests; full release suite belongs at later dev-to-main gate. Do not weaken coverage.
5. **Stop for review.** Feature PR targeting dev, actual Cloudflare preview URL, exact tested SHA, tests/results/limitations and short acceptance script. No automatic merge or production release, database migration, or hosted writes. If an unrelated scheduler bug is discovered, report separately rather than fixing it under #173.

## Owner review follow-up (authorized after initial preview)

Before accepting #173: clarify activity interval labels, compact Cooking tools,
and extend the existing Thanksgiving browser fixture through completion/Past cooks
with realistic clock advances and optional recorded review artifacts. Preserve all
existing assertions. Investigate and fix the minute-boundary serving suggestion on
a separate planning PR. Stop at validated previews; no merge or production release.

## Next: separate review / discovery, not authorized to implement

- [#174](https://github.com/Warconn/how-many-beers/issues/174): post-cook actual-time corrections; assess existing append-only corrections and completed-session guards. No history mutation or schema work in #173.
- [#150](https://github.com/Warconn/how-many-beers/issues/150): targeted wings template timing/checkpoint/finish validation; v2 activity boundaries already shipped. Keep separate from #173.

## Hold and future roadmap

- #138 timing control UX on hold pending a concrete need; preserve successful scheduling.
- #169 visual meal-share card (text sharing delivered); #11 optional timers/reminders; #6 personalized cooking intelligence; #46 free/Plus discovery (all accounts free now).
- #67 social login; #2 URL import then #9 photo/PDF; #13 voice; #135 community recipes; #70 concurrent editing; #105 account/offline safeguards (revisit before broader launch or on concrete risk).
- Advanced resource/dependency optimization is unapproved future discovery, not missing core parallel cooking. Revisit only on reproduced evidence.

## Delivered / closed

- #3 core parallel activities, repeatable observations, activity detection and chronological guidance delivered in #167/#171. See [implementation notes](implementation/issue-3-parallel-cooking.md).
- #168 planning simplification and #169 text sharing delivered in #170/#171; #172 reconciled full release browser coverage without weakening assertions.
- #153 fried-turkey import method, #145 Home next action, #154 minimal editor, #152 history attribution, #159 library parity, #161 past-cook details, #162 duration parsing shipped in prior releases.
- #139 closed following prior stabilization, not a fresh browser certification; reopen only for reproduced loading/persistence friction. #71 closed after delivered CI improvements; reopen only for measured bottleneck, never to remove coverage.
- #114 personal recipe save/reuse/recovery delivered; see [recipe handoff](implementation/issue-114-handoff.md).

Previous detailed queues, acceptance history and rollout notes are preserved at [f34998a](https://github.com/Warconn/how-many-beers/blob/f34998a8e6a6ddcf3ddf3be1a5f5a9b641ca5b50/docs/work-queue.md). No older authorization should trigger new development, merge or deployment.
