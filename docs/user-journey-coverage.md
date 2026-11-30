# User journey regression map

## Full release regression reconciliation (#171)

The full suite retains desktop/mobile Chromium and iPhone WebKit coverage.
`cook-flow`, `dish-editor` and `home-next-action` distinguish the dish editor from
the simultaneously visible whole-meal checklist. `step-editor-minimal` identifies
recipe steps by identity instead of assuming source-order positions in a timed
list. Its unit round trips still cover 22 hours, 45/90 minutes, fractional and
unknown durations, fixed overrides, metadata, actual readings and reload.
`step-editing-ux` supplies a known simmer duration for its timed reorder scenario;
`timedOrder.test.ts` retains unknown-time ordering. `post-brisket` checks both
planned and estimated time-edit labels without changing recorded preparation.
`beerometer` checks that the sidebar occupies a separate column while the meter
is sticky, then cooking visibility and phone overflow. `whole-cook-duration` includes all five thaw
days in planning and cooking, checks explicit physical thaw start and preserves
the frozen actual-duration history after finishing. The legacy route check waits
for initial navigation commit before asserting its redirect and unchanged save.

## Planning layout and sharing (#168 / #169)

`planning-share.spec.ts` checks the reachable primary action, natural checklist
scrolling, header share placement, native sharing/cancellation, copy-dialog
fallback and clipboard failure, dialog dismissal/focus, immutable text snapshots
and reload on desktop/mobile Chromium and iPhone WebKit. `sharePlan.test.ts` covers
chronological output, unknown times and whole-meal estimates. Account recipe
journeys retain primary/secondary action hierarchy, open-step validation,
Cancel and snapshot preservation in the new action bar. The extracted-timing
journeys click Add to meal with Equipment open and verify the review closes on
that first click before checking imported metadata, durations and persistence.
Equipment checks also retain Escape and Tab-out behavior on desktop and phone.

For #161, `history-activity` checks collapsed-by-default activity, keyboard opening
and closing, actual completion display, archived dish/step attribution, all 16
events/temperature values, saved and orphaned notes, original event ordering and
byte-for-byte unchanged browser history. `history-actions` covers empty activity,
delete confirmation/recovery and Cook again. Desktop/mobile/iPhone screenshots
capture both the default checklist and expanded history. These are synthetic data.

`recipeTiming.test.ts` and `imported-duration-ux.spec.ts` cover #162's exact
"as directed" turkey examples, keeping 3/2-minute durations through file import,
automatic planning and reload without manually pinned dates. Written quantities
require a separator; compact numeric units and existing ambiguity rules remain.

November 9, 2026 release review. These are Playwright tests that interact with the
real rendered app, using its buttons, inputs, navigation and saving paths. Unit
coverage supplements them; passing unit tests alone is not user-journey evidence.

## Parallel Cooking (#3)

`servingTimeSynchronization.test.ts` and the Planning → Cooking Mode journey in
`serving-first.spec.ts` cover 75-minute potatoes plus 45-minute brats for 6 PM.
The browser checks both individual finishes, the shorter dish's 5:15 start,
an actual potato start, reload and byte-identical retained events. Checking only
the whole-meal Beerometer would miss the former 5:30 brat finish. Unit cases cover
stable offsets on later clocks, early/late sessions, late actuals, early actuals
that must remain early, duration edits, fixed paths, unknown duration and built-in
brisket/ribs with different preparation and holding allowances.

`parallel-cooking.spec.ts` exercises the synthetic two-turkey overlap and stored
six-phase defect, brisket readings 145/162/181, simultaneous wings smoking/oil heat
with separate readiness/removal/frying boundaries, and brats readings 130/150/165
on one checked row after reload. It also corrects stage/start/end and No activity
through real recipe review controls before cooking. Desktop/mobile Chromium and
iPhone WebKit projects retain screenshots. These fixtures contain no exported
owner records.

`auth/personal-recipes.spec.ts` saves/reloads reviewed relationships through the
account library, retains rejected suggestions, and verifies independent active
meal/history snapshots after library edits. `activityRelationships.test.ts` and
`parallelCooking.test.ts` cover immutable actuals, compound boundaries, overlap
bounds, metadata round trips, protected recorded boundaries and idempotent
migration/rollback. Disposable PostgreSQL `parallel-activities.sql` verifies the
same payloads through existing RPCs and owner isolation; no hosted migration is
required. `focused-cooking` checks that selecting another row does not change the
meal-wide footer action or saved state.

## #139 orphaned plans and empty drafts

`e2e/auth/upcoming-plans.spec.ts` seeds actual owner-keyed IndexedDB recovery,
reloads with no server saved plans and a retained discarded tombstone, then
exercises trash and verifies card removal, saved status, reload persistence and
unchanged active/history data. The mock rejects saves to discarded IDs, matching
the existing SQL instead of accidentally recreating a deleted record. The exact
orphan regression failed before the fix. Receipt loss, stale revisions, failed
writes, tab locks and first-dish commit remain separate assertions.

`tests/discardPlans.test.ts` covers no-flush discard, local-only/absent server
reconciliation, protected failed discard, receipts, revisions and ownership/lock
safeguards. `tests/planningDraft.test.ts` covers owner isolation, validation and
storage failures for pre-dish tab drafts. These tests do not assert hosted schema
health or erase/reproduce the owner's actual browser recovery records.

## Home next action (#145)

`homeNextAction.test.ts` covers exact minute boundaries, canonical global ordering,
completion/reopen (including a real late fixed-step forecast), equal-time dishes,
estimated vs planned starts, conditions, missing/blocked projections and passive
waiting without input mutation. V1 shows one canonical action, not a readiness
count or another scheduler.

`home-next-action.spec.ts` checks real Home clock updates, unchanged three-button
layout/44px targets, completion, UI reopening, planned-time edits with immutable
actuals, condition-only cues, no inactive summary, and actual rest beyond its
estimate without auto-finishing. Timer instrumentation verifies repeated navigation
returns to one Home page clock (Cooking retains its existing Beerometer clock).
The account journey covers acknowledged completion, rapid reload, read-only clock
ticks and sign-out isolation. It uses RPC fixtures, not a hosted owner session.
Desktop/mobile Chromium and iPhone WebKit capture the Home summary and waiting state.

## Two-turkey recipe input (#153)

`fried-turkey-import` downloads the public Markdown method, uploads/reviews it and
adds it alongside oven turkey with separate equipment and the same serving target.
The account `personal-recipes` turkey journey saves/reloads/selects both owned
recipes, edits method notes/temperature instructions and verifies independent meal,
oven and history snapshots. Unit plus real PostgreSQL RPC tests validate the exact
JSON. The fryer warm-up is an editable owner observation; frying time stays unknown
until reviewed. These tests are not #3's parallel scheduling or a hosted owner seed.

## Minimal editors (#154)

`step-editor-minimal` asserts flat controls, wide-screen timing alignment, phone
stacking, touch targets, duration-only edits without pinning, manual/reset timing,
unit switches without changing exact minutes, and hidden metadata/actuals after
reload. `step-editing-ux`, `step-timing` and `duration-reflow` retain keyboard,
unknown/zero, DST, fixed-anchor and history regressions using the flat controls.
Account `account-cooks` and `personal-recipes` seed existing per-step equipment and
temperature overrides, edit ordinary fields, save/reopen and verify exact metadata.
Those account tests model the RPC contract; they do not mutate hosted accounts.

## Past cooks archived activity (#152)

The shared `compactLibraryCard` browser assertions also cover #159: top-right
named trash icon, 44px targets, count placement and bounded summary/action gap.
The account `personal-recipes` cross-library journey verifies identical spacing,
a compact short card and wrapping long titles, confirmation cancellation,
keyboard-confirmed recipe removal, unchanged active/other records, matching
detail removal placement, cook deletion and reload. Desktop/mobile/iPhone review
screenshots cover both lists. It uses controlled account fixtures, not hosted data.

`history-activity.spec.ts` opens a synthetic 16-event Browns Brisket archive with
166°F, 180°F and 195°F readings, duplicate step titles across two dishes, and
missing/deleted step references. It verifies stable archived attribution, exact
original event sequence/timestamps/notes and byte-identical persisted history.
Desktop/mobile Chromium and iPhone WebKit check compact card spacing, 44px targets,
filter/back navigation and overflow. Existing history-actions tests retain Cook
Again/delete/backup behavior. This does not inspect the owner's hosted cook.

## Whole journeys added for this review

`e2e/cook-journeys.spec.ts` creates plans from an empty Home through the UI,
without preloading cook state or calling domain helpers to complete actions:

- **Overnight brisket:** Sunday serving target → new template → optional trimmed
  weight → edit planned smoker time without changing duration → save/reload →
  prepare → actual Saturday 11:34 PM load → estimate expires without completing
  meat → condition checks → Sunday 8:19 AM hold → reload → stay on unchecked Hold
  through 1 PM → existing Finish → searchable history. Assert planned target,
  durations and append-only actuals remain intact. The 8-hour estimate is guidance,
  and the rest/hold reserve does not become a required countdown.
- **Mixed meal:** template brats plus uploaded Markdown seeds → save/reload → one
  combined checklist → explicit finish → one archived meal with both dishes and
  actuals → Cook Again with independent IDs and cleared progress → reload.

Both run on desktop Chromium, narrow mobile Chromium and iPhone WebKit. Their
60-second per-journey budget accommodates many separate UI actions; ordinary
assertion timeouts stay unchanged. Clocks advance deterministically, without
sleeping through a cook. Screenshots join the existing review artifact.

## Implemented paths and their browser evidence

| User experience / scenario | Browser tests | Setup and scope |
| --- | --- | --- |
| First visit, Home, start/resume and responsive navigation | `auth/upcoming-plans` (fresh Plan a cook / no empty panel / trash inside serving card), `cook-flow`, `home-cleanup`, `branding`, `empty-planner`, `cook-action` | Real Home/template flows plus retained-state resume |
| Serving first, cancel Add, multiple independent dishes | `serving-first`, `recipe-first`, `flat-menu`, `dish-editor` | UI creation/review; complex timing cases also seed exact inputs |
| Templates for brisket, brats, turkey, wings, ribs, chicken, sides | `template-estimates`, `personal-templates` | All seven legacy templates in real cooking UI; new brisket additionally has full UI journey and `post-brisket` |
| Paste recipe text, upload `.txt`/`.md`, extracted/unknown durations | `cook-flow`, `recipe-extraction`, `recipe-first`, `imported-duration-ux`, `imported-timing` | Real chooser/import/review, correction and reload |
| Reorder/add/remove a step or dish, notes and optional settings | `recipe-first`, `step-editing-ux`, `remove-dish`, `focused-cooking`, `flexible-order`, `planning-order` | Actual controls, keyboard/touch interactions, cancellation, actual-data preservation |
| Planned date/time differs from duration | `post-brisket`, `step-timing-cues`, `step-timing`, `auth/account-cooks`, `offline/cook-offline` | Direct focused editor, cancel/reset, account saves, actuals and offline reload |
| Fixed ribs 8:10 AM → 1:40 PM heat finish → 2 PM ready (#117) | `step-timing`, `serving-first` | Literal template fixture, actual UI edits and target preservation |
| Late target, fixed/manual anchors, overnight/DST edits | `serving-first`, `step-timing`, `duration-reflow` | Deterministic exact clocks, invalid/ambiguous date validation |
| Prominent collapsed current/Up Next cues and optional tools | `step-timing-cues`, `cooking-simplicity`, `post-brisket`, `cooking-layout` | Guided cards, flat checklist, cues without opening details |
| Independent same-dish activities, repeatable checked checkpoints, recipe corrections | `parallel-cooking`, `auth/personal-recipes`; units `activityRelationships`, `parallelCooking` | Synthetic turkey/brisket/wings/brats, real controls and reload, exact activity IDs and immutable observations |
| Actual cook starts, parallel dishes, overruns and changed estimates | `physical-cooking`, `live-cook-start`, `live-step-estimates`, `remaining-cook` | Seeded physical boundaries plus real actions/corrections/ticks/reload; never auto-doneness |
| New 6-hour / optional 8-hour brisket reserve; saved methods unchanged | `post-brisket`, `cook-journeys`; units `postBrisket`, `brisketEstimate` | UI reserve controls, full new cook; unit snapshot/default compatibility |
| Hold until serving → existing Finish; early/cancelled/complete finish | `cook-journeys`, `cooking-simplicity`, `cooking-layout`, `focused-cooking`, `auth/account-cooks` | New full journey plus targeted hold and finish confirmations, immutable history |
| Name/serving edit immediately after Add → Start → reload/history/repeat (#118) | `auth/account-cooks` | Controlled deferred frame and real keyboard input; existing history/actuals checked |
| Account sign-in, callbacks, sign-out, ownership and account switching | `auth/sign-in`, `auth/preview-origins`, `auth/account-cooks` | Mocked auth HTTP, real forms/session handling, preserved cook/drafts and scoped recovery |
| Account save, fresh-device retrieval, finish and Cook Again | `auth/account-cooks` | Real UI, deterministic RPC backend; acknowledged state and immutable history asserted |
| Future plans while another cook is active; promotion and legacy-plan transfer | `auth/upcoming-plans` | Multiple independent plans, active progress, separate contexts, conflicts/failures and explicit promotion |
| Upcoming Home preparation and serving times (#126) | `auth/upcoming-plans` | Derived preparing time/date compared with the saved plan; active cook/history unchanged |
| Discard an accidental empty or populated upcoming plan before cook day | `auth/upcoming-plans`; units `discardPlans`; SQL `saved-upcoming-plans` | Direct Home/editor action; empty plans need no confirmation, populated plans can be kept; retained records, immutable retry receipt across reload, stale/readonly/offline rejection, active/history isolation |
| Cancel cook, lost response/retry, new cook after acknowledgement | `cancel-cook`, `auth/cancel-account`, `auth/upcoming-plans` | Retained legacy/account records, capabilities, trial non-retention; PostgreSQL validates terminal protection |
| Fresh temporary guest trial, candid limits, import and finish without saving | `auth/account-cooks`, `auth/cancel-account` | Actual guest UI; assert no persistent cook/cancel tracking, account entry points and a clean trial after leaving/reload without any account RPC |
| Legacy browser cooks/history, corrupt/unavailable storage and backup restore | `reliability`, `save-plan`, `history-actions`, `auth/account-cooks` | Real storage failure injection; exact retained bytes/history, explicit recovery and no false success |
| Account disconnection, pending edits, stale device, account isolation | `auth/account-cooks`, `auth/upcoming-plans` | Controlled RPC failures/conflicts, IndexedDB recovery across reload, no cross-owner overwrite |
| Offline installed shell, overnight resume, notes/readings/archive | `offline/cook-offline` | Built static app and real service worker; browser network goes offline |
| App updates never reload an open cook/editor automatically | `offline/cook-offline` | Real worker update, failure and draft protection, retained old shell |

Names in this table refer to `e2e/<name>.spec.ts` unless a subdirectory or unit test
is explicit. Each row can involve several tests; counts are browser-project
executions, not a count of distinct user personas. See the release PR's final SHA
and Actions artifacts for actual results rather than treating this inventory as a
pass report.

## Verification boundaries

- General journeys run on desktop/narrow Chromium. iPhone WebKit explicitly covers
  cooking/timing/recipe/hold flows and the new whole journeys. Auth and account
  suites run on desktop Chromium and iPhone WebKit; offline uses Android Chromium
  and iPhone WebKit against the production build. Do not claim every individual
  legacy desktop test runs in every browser project.
- Browser account tests use mocked authentication and RPC responses for repeatable
  success, stale/retry/failure scenarios. Separate disposable PostgreSQL tests run
  real migrations, ownership/lifecycle checks, seeded upgrades and concurrent races.
  They do not send emails or prove hosted Supabase/production configuration.
- Desktop screenshots and emulated iPhone WebKit are not physical iPhone Safari.
  Before production approval, manually check real iPhone keyboard/date controls,
  immediate rename/start/reload, installed app background/resume and sign-in.
  After an approved release verify production history/saves, cancellation and future
  plans before closing #61/#83/#103.
- No finite suite proves every combination of recipe, clock, browser and network
  failure. This map covers implemented entry points and known cook regressions;
  new concrete bugs should receive deterministic coverage at their failure boundary.
- URL/photo/PDF import, notifications and other deferred features are not
  implemented and are not claimed as tested paths. #114 feature coverage is below.

## Keep coverage current

Playwright `fill()` can write into an `inert` subtree even while real keyboard/
pointer interaction is locked. Observe critical-save acknowledgement and editor
unlocking before synthetic setup fills; assert the exact value/server document,
not a previously saved icon. Keep controlled unlocked-interaction race tests such
as #118 separate from that setup boundary.

For a bug, preserve the real user trigger and assert the saved outcome/history,
not just visible success text. For an experience change, update this map and the
relevant journey alongside focused assertions. Never replace a failing scenario
with sleeps, forgiving retries, weaker assertions or deletion of browser coverage.
Keep real screenshots/traces and review them before declaring release readiness.

## Personal recipes (#114 feature branch)

`e2e/auth/personal-recipes.spec.ts` covers independent explicit Save/Add, saved
methods across fresh signed-in contexts, meal-local edits, library updates/new
copies, retained removal, reload, lost-response replay, unavailable schema, failed
saves, guest sign-in draft preservation, stale-device conflicts, active-cook
protection and meal-specific extraction. Desktop and iPhone projects run under the
account config; local narrow Chromium additionally checks layout. RPC/auth mocks
validate UI state isolation; real isolated PostgreSQL checks validation, ownership,
receipts and save/remove races. Neither substitutes for hosted dev acceptance.

No hosted migration was run by the agent. The feature preview requires the reviewed migrations
in `docs/recipes/rollout.md` before account library writes can work.

The owner-reported template edit regression is covered with multiple titles,
instructions, durations, per-step equipment/food temperatures, ordering, Save
changes, Save as new, reload and Cancel. A separate failing-before regression
covers saving an open step without Save step. These run in both account browser
projects. Dedicated navigation and grouped primary/secondary actions have browser
assertions and screenshots. The real SQL edited-template fixture saves/updates,
creates an independent new recipe and checks read-back JSON equality, while a
client test rehydrates exactly that fixture. The owner's wings example reproduces the conversion rejection after editing and
reordering exposes its implicit rest row. Domain and actual UI tests failed before
the mapping fix and pass afterward, preserving the five-minute allowance. Imported
methods also cover edited steps and independent added/reordered/removed work.

Imported long titles/instructions also have a real UI save regression. Editing
only duration preserves their exact original text; the recipe authoring helper
uses canonical limits and keeps fixed/recorded overrides. This does not change
native planning editor behavior or archived execution.

The latest owner oil-before-check case runs through meal step reordering, direct
method save, reload and reuse with unchanged source data. A separate planned-time
edit/blank optional meal-name case failed through whole-meal conversion and now
saves the selected method independently. Full meal/history compatibility validation
remains unchanged; unknown fields on the selected method are still rejected.
Dirty-method action assertions require both method choices visible together, one
visually primary, desktop/mobile spacing and tap targets, no Recipe actions menu,
no meal-date controls during review, and a compact equipment checklist with no
Done/select rows. Escape/focus return, outside close and multiple/custom labels
are exercised alongside the existing save/isolation assertions.

`planning-backward-reflow.spec.ts` also pins wings drying early and extends
preparation: flexible later work meets the unchanged 1 PM target after reload.
Unit checks cover insufficient slack, a constraining second fixed start, other
dishes and active-cook exclusion. It remains a synthetic reproduction of the
reported pathway, not inspection of the owner's particular saved plan.

Source-aware save regressions cover unchanged starter/library controls being
absent, first explicit save linking only the selected dish, exact oil-before-check
Update original with one ID, reload and date-only clean state, distinct named copy
and relinking, independent second-dish snapshots, newer-device conflict/copy
recovery, ambiguous reply recovery by known ID/receipt and explicit original
selection for a legacy name collision. No heuristic recipe association occurs.
Domain round trips preserve native pending/source context while excluding it from
Recipe JSON; canonical Meal sourceRecipe contains only ID/revision provenance.


## Inline saved-recipe selection refinement (#114)

Add dish → My recipes now reuses the template-choice grid in place. The header
library remains full management. The five inline-picker tests in
`e2e/auth/personal-recipes.spec.ts` cover first/later dishes, no management detour
or hash change, shared choice-box styling, explicit Add, Back, independent IDs and
source links, no implicit save, retained deletion disappearing from choices,
loading/empty/error states with text creation, keyboard activation, text/file review,
Cancel/draft retention and signed-out creation without a sign-in requirement.
These run on account desktop Chromium and iPhone WebKit. The common text-entry
helper now asserts inline selection across existing guest/import/whole-cook and
account journeys. Existing save/update/copy/conflict/history/offline suites remain.
See [manual regression instructions](recipes/manual-regression.md) for the complete
owner checklist and named coverage; mocks do not replace hosted-device acceptance.


Header management intentionally has no Add your own recipe action until recipe
creation can be independent of meal planning. The new “header recipe management
has no meal-creation shortcut…” regression covers empty and populated libraries,
Home/planning origins, edit/Cancel, unchanged workspace/history/recipe rows and
return to the original screen. Inline text/upload choice tests remain intact.

## Chronological plan and cook displays (#3 follow-up)

`timed-order.spec.ts` covers a synthetic brisket/turkey plan whose saved order
puts November 21 serving before November 14 thawing. Combined planning, dish steps,
date edits and reload stay chronological. A separate two-dish Cooking journey
checks live start order, completion/reload and retained saved order/events. Archived
steps and recorded activity are sorted by their displayed times without changing
stored history. These run on desktop/mobile Chromium and CI iPhone WebKit; the
existing history-activity journey retains all attribution and byte-equality checks.

Preparation synchronization extends this coverage: four unit cases prove that
completed ordinary work leaves the remaining dish budget, missing starts move
unstarted guidance truthfully, and actual cooking starts stay fixed. The existing
remaining-cook Beerometer journey keeps its precise countdown assertions. Account
lifecycle and mixed-meal Finish/Cook Again tests act by stable accessible step
identity while rows re-sort, assert all actions completed, preserve prior facts,
and verify only explicit Finish adds the generated holding-end observation.

`cookingOrderRegression.test.ts` and `guided-meal-order.spec.ts` cover native
brisket plus oven turkey with a 22-hour brine. Early completion of a prep action
must preserve the next prep action's shared-serving window rather than jump to
now. Coverage includes reload, real-clock guided interleaving, six-day thawing,
shared finish and immutable actuals. The browser walkthrough advances the clock
to estimated action times; ordinary check-offs continue to record actual time.

The on-time holding regression uses an independent twenty-action fixture in
`tests/fixtures/timedMealSchedule.ts`; expected steps/times are not selected by
the scheduler under test. Unit and real-browser cases verify immediate holding
guidance after confirmed doneness and both dishes served at Saturday 1 PM.
Before the holding checkbox, actual heat end/hold start remain unrecorded; only
the manual transition creates those observations. Negative cases retain the
conservative behavior for clock expiry, readings, reopened readiness and newer
remaining estimates. Fixed and actual holding timestamps survive reload.
The partial-handoff example also checks the full meal's 1 PM estimate and turkey
prep inside the drying/preheating window, preventing double-counted prep time.

`qa167Regression.test.ts` and `qa167-regressions.spec.ts` cover the independent QA
findings: full frozen versus already-thawed turkey, immediate planning/Cooking
readiness and Beerometer agreement, explicit dated ordering, early Cooking entry,
and recorded-only smoking/oil/frying starts that never return as next actions after
ending. The browser creates native meals through controls, checks completed cues,
corrects smoking start, reloads, and checks the effective planning timestamp while
all prior events remain unchanged. Desktop/mobile Chromium run locally; the new
spec, holding handoff and guided native meal are explicitly included in iPhone
WebKit CI. Stored forecast-window validation rejects malformed metadata and accepts
old plans without it. Existing archive, recipe and account ownership coverage remains.

### #173 Cooking guidance and compact multi-dish awareness

`cooking-guidance-173.spec.ts` covers the sanitized production-derived Thanksgiving
recipe structure with synthetic events, holding/preheating awareness, readiness
then frying without ending oven holding, reload, Home, unrecorded rest, a quiet
single-dish view, concurrent wings activities and three dishes with duplicate/long
names. Included in desktop/mobile Chromium and iPhone WebKit projects. Unit
regressions pin the production-code timing baseline, eligibility, stable ties,
readiness, unknown/ended phases, stage counts and read-only behavior. Existing
parallel-cooking, history, account and offline journeys remain mandatory. Local
system Chromium is not pinned-browser or physical iPhone certification.

`thanksgiving-walkthrough.spec.ts` additionally covers planning/save/reload through
an overnight two-turkey cook and Past cooks. It seeds only the existing sanitized
plan, then uses UI actions and elapsed browser-clock intervals. Assertions preserve
refrigerated interval labels/durations, explicit readiness, independent holding,
repeat readings, Home/reload and archived recipes/target/events. Reported removal,
carving and serving anchors are distinguished from illustrative simulated actuals.
Optional successful video/trace collection runs only on a review request; ordinary
changed-UI CI retains this journey on Chromium and iPhone WebKit.
