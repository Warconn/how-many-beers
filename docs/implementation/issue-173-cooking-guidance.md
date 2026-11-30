# #173 Cooking Mode guidance and compact dish status

## Scope and baseline

Branch starts from PR #175's documentation branch, verified to contain only
AGENTS.md and docs/work-queue.md and zero commits behind dev. Application baseline
is release #171, `f34998a`. No scheduler, template, persistence, schema or hosted
writes are part of this feature.

Read-only production inspection identified the completed two-turkey meal with a
3 PM target. Only method/timing fields were read for fixture construction, without
exporting account/session IDs, notes, auth or raw snapshots. The archived oven
method uses 22 lb, 270 minutes roasting, 60 minutes rest, 14-hour brine and
2.25-hour drying; this supersedes an earlier observational 19 lb description for
fixture purposes. The fryer method has 60-minute oil preheat, explicit oil-ready,
76-minute fry, interim reading, removal, 20-minute rest/end and 10-minute carving.
The archived recipe hides initial fryer prep and draining; those choices remain.

`tests/fixtures/thanksgiving173.ts` recreates relevant ordered recipe actions,
durations and activity boundaries with fresh synthetic identifiers, a shifted
calendar and deliberately synthetic events. Instruction prose is shortened; this
is not a byte-for-byte account replay. A separate variant leaves a roasting
checkpoint unchecked to reproduce guidance friction while holding is recorded.
Another leaves rest unrecorded. Neither invents physical rest from the clock.
The owner's reported **3:15 PM dinner** is context, never an expected forecast or
fabricated event. The stored archive finish is later and is not dinner time.

Before selector implementation, the new regression failed on production code:
expected `fryer:step-6`, received `oven:baste`. The baseline snapshot passes in an
isolated `f34998a` worktree; the guide regression fails there as expected.

## Cause and implementation

The old shared selector sorts unfinished forecast starts without checking authored
activity eligibility or distinguishing stale checkpoints from current work. An
unchecked basting checkpoint can therefore monopolize guidance after roasting
ended. The existing actual-start suppression already works and is retained.

The selector accepts existing phase plan/replay plus the shared display clock.
It respects authored prior-activity/readiness gates and ranks due reliable manual
work or due active interventions ahead of future work. Conditional checks remain
conditions, including when an activity overruns. Ended-activity checkpoints yield
priority but remain accessible. Stable chronological ties and selected-step view
state remain intact. Home passes the same context; no second selection algorithm.

The new read-only `DishActivitySummary` uses existing projected actual boundaries
and stage formatter. It appears only in multi-dish Cooking Mode, between the
Beerometer and checklist. All concurrent stages/counts remain visible. No events,
new status storage or schedule changes are introduced.

## Scheduling comparison

`tests/__snapshots__/thanksgiving173.test.ts.snap` was captured before selection
changes and is retained unchanged. Identical fixtures, clock and events compare
planning outputs, full chronological task fields (excluding instruction prose),
per-task forecast starts/finishes, whole-meal projection, activity relationships
and events for recorded and unrecorded rest variants. The same snapshot passes
against `f34998a` and the feature.

| Synthetic recorded-rest case at 1:36 PM ET | Before | After |
| --- | --- | --- |
| Original serving target | 3 PM | 3 PM |
| Oven recorded roasting start | 9:30 AM | 9:30 AM |
| Oven recorded Holding start | 1:17 PM | 1:17 PM |
| Oven estimated Holding end | 2:17 PM | 2:17 PM |
| Fryer recorded preheat start | 12:14 PM | 12:14 PM |
| Oil-ready condition cue | 1:36 PM | 1:36 PM |
| Earliest whole-meal serving bound | 3:22 PM | 3:22 PM |
| Primary guide with stale roasting checkpoint | Oven basting | Fryer oil-ready |

The uncertain `+` forecast remains uncertain before oil readiness is recorded.
The complete snapshot, rather than this abbreviated table, is the automated
comparison authority. This deliberately reproduces uncertainty rather than
forcing the successful real-world dinner time into the estimator.

## Review evidence and acceptance

Before/after desktop and 375px phone images are in
`docs/screenshots/issue-173/`. Baseline images come from the isolated release
checkout with identical fixture/clock. The summary uses normal page flow; the
Beerometer and sticky guide retain their existing presentation.

Owner acceptance:
1. Open the feature preview and use a development/guest meal with two dishes.
2. Record oven Holding and fryer Preheating. Confirm both statuses are visible
   beneath the Beerometer and oil-ready is the guide's relevant action.
3. Confirm oil-ready, then begin frying. Oven Holding must keep running. Reload
   and resume; the same actual states remain.
4. Inspect another checklist row or record repeated readings. The guide remains
   meal-wide; readings alone never confirm readiness.
5. Try single-dish cooking and a narrow phone. No extra summary for one dish;
   long multi-dish names/stages wrap without horizontal scrolling.

Exact tested SHA, final local/CI results and verified Cloudflare deployment URL
are recorded in the feature PR. Local pinned-browser downloads returned HTTP 403;
local system Chromium checks supplement, not replace, required pinned-browser CI
and iPhone WebKit/account/offline validation. No production changes are authorized.

### Compound handoff regression found by required offline CI

The first feature CI run caught a selector-only self-dependency: an authored
Remove seeds and leave to cool action both ends roasting and starts Holding.
Waiting for its predecessor to end before selecting that same end/start action
made it unreachable in primary guidance. Eligibility now permits an action that
explicitly ends its own running predecessor. Distinct readiness gates still need
their own actual completion. A permanent unit test reproduces this failure and
checks both resulting physical boundaries. Existing Android/iPhone offline tests
and all their archive/event assertions remain unchanged.

### Historical account-fixture clocks

Required account CI also exposed two existing November 26 planning fixtures that
used the live browser clock. After that date, the existing planner correctly
rebases past preparation to now, while those tests still expect the original
23:35 start. The production baseline reproduces the same failure. The two tests
now install a November 25 browser clock before setup. Their exact timing,
save/reload, other-dish and archive-integrity assertions remain unchanged. No
planning or forecasting code was changed to accommodate expired fixture dates.

## Owner acceptance refinements and recorded walkthrough

The follow-up keeps the scheduler and the original equivalence snapshot unchanged.
Activity duration copy now names authored refrigerated drying/brining/thawing
intervals, so a long interval is not presented as the hands-on duration of its
start instruction. Cooking tools retain one compact session-timing line, warnings,
safety guidance, Add step and adjacent Finish/Cancel actions. The repeated menu,
checklist counts, large summary panel and duplicate disclosure marker are removed.

`e2e/thanksgiving-walkthrough.spec.ts` extends the same sanitized planning fixture.
Only the initial plan is seeded, with no cooking events; every subsequent edit,
start, checkbox, reading, completion and history navigation uses the real app UI.
Playwright's existing paused clock advances between interactions. It covers an
overnight 14-hour brine, 2h15 refrigerated dry, roasting, independent oil warming,
explicit oil-ready gate, repeated temperatures, frying/resting, Home and reload,
and completion to searchable Past cooks. No testing screen or simulator is added.

The corrected owner report supplies three local-time anchors: fryer removal at
2:50 PM (#174), carving from 3:10 PM (#174), and dinner at 3:15 PM (owner).
Other event times are illustrative and synthetic, including oven hold boundaries.
The owner said the oven left warming shortly after fryer removal but did not give
an exact timestamp; this test does not invent a recovered warming-exit actual.
The combined carve/serve checkbox is completed at 3:15, not relabeled as a carving
start. The retained original target is 3 PM. Do not describe this as an exact replay
of stored production click timestamps or a proof that the 3 PM target was met.
The missed basting checkpoint remains unchecked when the cook is deliberately
finished; the archive must preserve that gap rather than filling it in.

Milestone timing JSON, screenshots and a synthetic archived snapshot are attached
to the Playwright result. On an explicit review recording, videos and traces also
retain successful runs. Set `HMB_RECORD_WALKTHROUGH=1` for a local run, or apply
`record-thanksgiving-walkthrough` to the PR to request the optional review workflow.
Remove/reapply the label for a fresh recording after a commit. Its artifact includes
`tested-commit.txt`; the checkout is the exact PR head. Existing required browser,
auth, account, offline and release gates are unchanged. Recordings are not a new
incremental requirement and contain only the synthetic legacy cook, not accounts.

The stale suggested-serving-time warning is investigated and fixed on a separate
planning branch/PR; see `serving-suggestion-minute.md` there. It is not bundled into
the #173 scheduler-equivalence claim.

### Walkthrough forecast checkpoints (ET)

These pinned expectations are from the unchanged scheduling calculation over the
new UI-generated synthetic events, not forecasts forced to match dinner:

| Clock / milestone | Whole-meal projection | Remaining |
| --- | --- | --- |
| 9:30 AM, roasting starts | 3:00 PM | 5h30 |
| 1:32 PM, oil reading but readiness unchecked | 3:18 PM or later | 1h46 or more |
| 1:34 PM, frying starts | 3:20 PM | 1h46 |
| 2:51 PM, fryer rest starts after 2:50 removal | 3:21 PM | 30m |
| 3:10 PM, fryer rest explicitly ends / carving | 3:20 PM | 10m |
| 3:15 PM, deliberately finish and save | Frozen actual whole cook: 22h | Original target remains 3 PM |

The test's 79-minute oil preheat, 76-minute fry, 19-minute fryer rest, 14-hour
brine and 2h15 drying are asserted from explicit UI-recorded boundaries. The
carve/serve allowance is ten minutes but the combined checkbox is completed five
minutes after the reported carving anchor. This is actual-vs-estimate behavior;
it does not retune the recipe or require the forecast to promise 3:15 dinner.
