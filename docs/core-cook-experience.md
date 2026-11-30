# Core cook experience

## Planning layout and text sharing (#168 / #169)

Planning always shows the combined chronological checklist with natural page
scrolling; the redundant Review Meal Plan toggle is removed. Recipe review keeps
Add to meal and applicable recipe-save actions together above the steps in a
compact sticky bar. Existing validation, open-draft commits and Cancel remain.
Share plan lives in the serving-plan header and exports a read-only text snapshot with the serving target, dishes,
chronological steps and whole-meal Beerometer estimate through native sharing or
a compact copy dialog when native sharing is unavailable. Copy plan text is inside
that dialog rather than a second permanent planner action. Canceling native
sharing leaves the planner unchanged. It does not save or start a cook. A shareable image remains future work.
This section supersedes the historical method-footer placement described below.

## Past cook detail refinement (#161)

Original checklist remains primary, with recorded completion times and planned
times as the fallback for other steps. Recorded activity starts collapsed and
contains all event readings/history plus saved step notes. Preserve archived
IDs, sequence, exact timestamps and orphaned notes; opening the view never writes
the archive. Empty activity/outcome placeholders and the duplicate saved timestamp
are removed. Existing View, Back, Cook again and trash behavior stay intact.

## Consistent saved-item lists (#159)

My recipes and Past cooks share one compact `LibraryList` and header. Title and
metadata sit left; count and a named 44px trash icon sit at the upper right in both
lists and details. View and Use/Cook again remain together below. Existing
confirmations, recipe retained removal, history deletion, independent snapshots
and error handling are unchanged. Inline Add dish recipe choices remain separate
from management. This refinement has no account/schema or cooking changes.

## New account planning and discard (#139)

Plan a cook opens a tab-local, owner-scoped draft. Serving/name edits, choosing or
reviewing a recipe, and Save to My recipes do not create an Upcoming cooks entry.
First Add to meal hands the composed plan to existing versioned account saving;
a failed acknowledgement keeps the recoverable plan and authoring review. Later
edits autosave normally. Cook Again already has dishes and still saves directly.
Reload restores the pre-dish draft in the same tab after verifying its owner.
Discard/return Home confirms meaningful authoring work; empty drafts need no
confirmation. The existing header indicator distinguishes a draft from an
acknowledged account save. Real loading keeps the normal brand and static content
placeholders without a forced delay or decorative animation.

Explicit discard does not save the plan first. Absent server records resolve only
the selected local recovery entry; dirty orphaned drafts remain protected until
that explicit discard. Saved plans still use their exact revision and an immutable
discard receipt. Neither route changes the current cook, other plans or history.

## Current approved experience · November 9, 2026

PR #131 is approved and merged into dev at `62f4673`. It completes the post-brisket
queue, including prominent/directly editable planned times, optional configuration,
shared cooking cues, concise new brisket defaults and upcoming preparation times.
#117/#119/#121 are also implemented in dev. Do not repeat these deliveries.

Preserve serving target → dishes → review/adjust → cook → hold → finish, the
accepted #101 physical model, checkbox-first progress, Beerometer and immutable
actuals/history. Start preparing is the whole-checklist preparation time, distinct
from smoker load. A timing estimate never confirms doneness or completes a step.

Release #132 is deployed at `ae12d36` and owner-accepted. #61/#83/#103/#118 are
closed; both November 5 production migrations are complete. #114 is now authorized:
explicit personal recipe saving independent from Add to meal, immutable meal
snapshots and retained recipe deletion. See the [implementation checkpoint](implementation/issue-114-handoff.md).
The #114 feature branch includes explicit Save to My recipes, a dedicated library
screen with Home / My recipes / Past cooks navigation, retained removal,
independent meal copies and existing-editor reuse. Reviews group the primary and visible secondary save decision in one spaced
footer, with top Back/Cancel. Equipment uses a compact flat-checklist selector.
Recipe authoring hides meal dates/schedule; method saves include open draft edits. Saving an
existing meal method is direct and does not validate or rewrite unrelated meal
metadata. Existing equipment choices preserve
configuration and custom labels. It is not integrated
or released; hosted use needs the reviewed additive migration.

November 14 approved refinement: Add dish offers Choose a template / My recipes;
My recipes in Add dish is an inline grid matching the template choice boxes,
including an Add your own recipe box for the existing text/file entry path.
It does not open library management; that remains in the header. Choosing a saved
recipe opens the existing review and adds nothing until Add to meal. Back/Cancel
retains the current meal and the same chooser. See the [manual regression plan](recipes/manual-regression.md).
First explicit save associates only the selected dish with its personal recipe.
Reusable changes offer Update original recipe / Save as copy below the step list;
copy asks for a distinct name, defaulting to _1/_2. Saved library editing uses Save
changes / Save as copy. Unchanged recipes/templates and calendar-only edits hide
save controls. Library updates never propagate into other meal/history snapshots.
Native source identity and protected pending intent survive reload; canonical
Recipe JSON remains date-free and canonical Meal sourceRecipe is provenance only.
No new schema migration is needed for this refinement.

Historical implementation notes follow, with the latest explicit contract taking
precedence where prior rollout/status notes differ.

## Account cook increment (#19/#20, October 28, 2026)

The opt-in account preview adds code-first email sign-in and one account-backed active/planning cook with searchable completed history, details and Cook Again. Acknowledged server writes precede critical transitions; automatic edits retain pending recovery and offer retry/export on failure. Another device retrieves account data after verified sign-in. Stale clients cannot silently replace newer data.

Fresh guests try cooking temporarily and sign in to keep it. Sign-in opens account cooks directly. Optional earlier-cook import/backup lives under Account → Earlier cooks and never blocks the workspace. App updates are available inside that same menu, with no main-screen banner; background caching and draft/save protection remain. Existing records are left intact. Routine device/local-save wording is removed. Saving state is a compact, accessible icon beside Account rather than a text row. Step editors omit the repeated Changes saved confirmation; inline validation errors remain. The account rollout is disabled by default, with hosted dev setup/QA still required. See [account cooks](account-cooks.md) for the exact flow, security, recovery and technical limits. This supersedes browser-only persistence assumptions below only in builds with cloud cooks enabled. The Beerometer remains prominent through planning and cooking.

## Local reliability increment (#10)

Committed actions acknowledge browser writes; failures remain visibly unsaved and exportable. Malformed saves are protected, restore/archive transitions use a recovery journal, and modern browsers allow one cooking writer tab. The built app adds scoped offline caching and installation with an explicit, draft-safe app-update action. Existing cook IDs, actual events, version-one saves and JSON backups are retained. See [offline reliability](offline-reliability.md) for the recovery protocol, automated tests and remaining real-hardware alpha checks.

## Brand identity increment (#45)

Home, the shared header/footer, README and site metadata use **How Many Beers?** and **From First Beer to First Bite.** with the approved Classic Dial beer-clock SVG. First-visit Home explains serving time → dishes → plan adjustments → guided cooking. Returning cooks keep a compact header and their existing Resume/Continue actions; branding never changes saved state. See [brand identity and assets](brand-identity.md). This focused increment does not redesign Cooking Mode or implement #21's broader visual cleanup.

## Production release and outstanding UX bugs (October 26, 2026)

Core Cook Experience release [PR #29](https://github.com/Warconn/how-many-beers/pull/29) reached `main` at `3e7868d`; user confirmed the GitHub Pages production site reflects the release. Current capabilities include Home/resume, Guided Planner, unified template/text-import Add Dish, expandable step controls, and CI Playwright. This is a functional baseline, **not a polished finished planner**.

Production bug backlog:
- [#28](https://github.com/Warconn/how-many-beers/issues/28): Overhaul adding/editing dishes and layered step management. Clarify Add vs contextual Edit and reduce scroll/state confusion.
- [#30](https://github.com/Warconn/how-many-beers/issues/30): Make live combined schedule directly selectable/editable, sync dish changes, preserve recorded actual timestamps. Do not confuse with full dependency optimization (#3).
- [#31](https://github.com/Warconn/how-many-beers/issues/31): Remove redundant Ready When You Are card; replace with compact Start/Continue and preserve warnings.

Next delivery cycle: product decisions and acceptance tests here, implementation via Codex and feature branches, run TypeScript, unit, Playwright and build before PR to `dev`, approve green CI then merge to `dev` for Cloudflare preview, and promote reviewed candidates to `main`. Current Cloudflare Git integration still triggers on `dev` pushes; deployment gating is planned, not configured. Tests should cover both browsers and responsive layouts, refresh/resume and history retention.

## Inline dish step planning (October 26, 2026)

The Guided Cook Planner now treats planning as editable by default. Each menu dish has an expandable list of its own steps, rendered using the existing task editor. Users can edit/remove/reorder those steps and create a custom unscheduled step attached to that dish; the shared Live Schedule continues to be derived from the combined cook state. Templates and recipe imports remain accessible through Add a dish. The former Edit/Done Editing menu toggle is no longer used for step adjustments; advanced equipment and duration settings remain available on demand.

### Test-first acceptance criteria
- Expand brisket steps without opening or mutating brat details.
- Add a custom step to brisket; it remains attached to brisket and survives refresh.
- Task edits preserve existing IDs and recorded completion events.
- The Live Schedule reflects changes to the combined timeline, with unscheduled steps identified as such.
- Verify desktop and mobile flows in Playwright before release.

The compact Start Cooking and complete cooking-mode redesign are separate follow-up work. Only promote `dev` to `main` after green CI and visual review.

## Empty planner entry (#56)
Empty planning shows “What do you want to cook?” with Start with a template and
Upload a recipe, both entering the existing chooser. Zero-dish metrics, empty
schedule and inactive cooking actions are hidden. Serving time remains editable,
Cancel preserves it, and an empty saved account plan can reopen without resetting
its time. General preparation remains available under Other preparation. First
and later dishes share the same template/import implementation. Guest sessions
stay ephemeral; account saving and existing history are unchanged.

## Add Dish consolidation (October 26, 2026)

The Add Dish editor now has two choices inside one surface: **Start from template** (existing starter methods) or **Import a recipe** (paste instructions or upload a .txt/.md file). Selecting an existing dish remains an Edit action on the menu card. The separate full-page Import a Recipe section has been removed to keep the Guided Planner focused. URL import is not yet implemented and must not be presented as a working feature.

Acceptance checks: switch methods without affecting the meal, import a named set of steps, add a template alongside it, verify both dish cards and one schedule, and preserve the cook on reload. Remaining polish is tracked in issue #28.

# Core Cook Experience v1

Status: Product direction approved, UX specification proposed for implementation
Updated: October 25, 2026

## Product direction
**How Many Beers is a cook management companion, not primarily a brisket calculator or recipe browser.**
Tell us what you're cooking and when you're eating. We'll organize the game plan, help execute it, and remember what happened.

The next release prioritizes comprehensible session navigation, adding multiple dishes to the same meal, an editable combined timeline, and focused cooking execution. Existing brisket, brats, wings and turkey templates are adequate starting content. Weight-optimized estimates, advanced replanning, recipe ingestion, AI, and probe integrations follow once the foundational journey is clear.

## The mental model
- **Cook session:** One occasion with a name, serving time, status, dishes, and recorded activity.
- **Dish:** An item within a cook, initially seeded from a template or created manually.
- **Template:** A reusable method and default sequence of steps, copied into a dish on add. Later edits do not change the original template or past cooks.
- **Step:** An editable, ordered action assigned to exactly one dish, with planned time, optional dependencies/conditions, and completion state.
- **Event:** An append-only observation or actual action (completion, reopening, temperature, note, start, finish) that must not be rewritten by replanning.
- **Timeline:** A derived combined view of all dish steps, not a separate data owner.

Allow one active/planning cook per user or device, with many completed archived cooks. If the user resumes a cooking session, visiting its workspace must not reset its status.

## Core information architecture

1. **Home**: Resume the existing cook prominently (name, planned serving time, dish count, status, meaningful next action). Start new cook, browse history/repeat and access templates indirectly. No full planner or giant form on entry.
2. **Cook workspace**: The primary planning and overview surface for a particular cook. Name/serving time, menu of dishes, one combined timeline and unambiguous transition to Cooking Mode. A session in progress can also be viewed here without changing its state.
3. **Add dish**: Pick a starter template (Brisket, Brats, Wings, Turkey) or start blank. Preview and optionally adjust defaults before adding. Return to the same cook.
4. **Adjust a dish**: Expand its menu card to work directly with its steps. Keep name and equipment/timing settings in a secondary disclosure within that card. No separate details surface or return navigation.
5. **Cooking Mode**: Execution-only, emphasizing Now / Next / Later and completion/logging. No competing setup. Easily return to overview and Home. Retain existing event semantics.
6. **History**: Accessed from Home; previous cooks are immutable until explicitly repeated into a new cook.

## UX rules
- A landing visit must immediately answer: Do I have an active cook? How do I resume it? How do I start another?
- A cook is the top-level working object; never present dishes as separate active sessions.
- A template is a way to add a dish, not a top-level mode.
- Default to progressive disclosure: first choose a session; next its dishes; only then detailed steps/settings.
- The workspace shows menu and a merged timeline with clear per-dish labels. Edit dish steps within the dish, not inside a crowded global setup.
- In cooking mode, focus on action; maintain easy access to completed items and actual readings.
- Show the difference between planned schedule and actual observations. Never auto-complete a food-safety check based on elapsed time.
- Single-device persistence should be preserved, with candid warning and export for risks. Cloud auth remains optional and later.
- Mobile-first, usable one-handed near a grill, no obligatory "Start Step" ceremony.

## Home cleanup (#50)

Home flows directly from the brand header into its first-visit/returning content. The redundant hero eyebrow and routine local/offline status block are removed from that prime space. Install/offline help, install prompts and routine offline-readiness text are removed from all screens. Offline preparation and cache repair run in the background. Planning/cooking retain functional save feedback and safe app-update controls, and critical storage/recovery warnings stay visible on Home and throughout the cook. This is a presentation change; persistence, backup and worker policies are unchanged.

## First UX change: Home and session entry (P0)
**Objective:** Replace the current immediate planner/form landing with a distinct Home state that routes into the existing workspace or cooking view.

### Proposed home states
- **First visit / empty**: "What's cooking?" and clear "Plan a new cook". Optionally small entry to previous cooks when available.
- **Existing planning session**: Prominent Resume card with planned dinner time and dish summary, plus secondary "New cook".
- **Existing in-progress session**: Prominent "Continue cooking" route to Cooking Mode and a secondary "View cook" route to workspace.
- **Completed sessions, no current cook**: New cook call-to-action plus recent cooked sessions and Repeat.

### Critical action rules
- New cook must not silently erase a populated planning or in-progress session. When replacing, provide explicit confirmation and safe preservation/backup option; prefer preserving through archive or future drafts, but do not falsely mark an unfinished cook as completed.
- Going Home or viewing workspace must never alter cook status or event timestamps.
- Refresh and browser return should resolve the saved session without flashing or overwriting an empty default.
- History and backup recovery must remain discoverable.
- No automatic login, cloud sync, PWA or recipe engine introduced in this change.

### Acceptance criteria
- [ ] The initial route opens a clean Home rather than the entire planner.
- [ ] Home reflects empty, planning, in-progress and history-only states accurately.
- [ ] Resume returns to the existing cook with its dishes, timeline, notes and event history intact.
- [ ] In-progress cook offers a direct return to Cooking Mode and a non-destructive workspace view.
- [ ] New cook follows safe replacement confirmation if prior unsaved work exists.
- [ ] Phone navigation is intuitive: Home -> Workspace -> Add Dish -> Workspace -> Cooking -> Home -> Resume.
- [ ] Existing historical cooks, export/import, task completion, temperature events and static deployment continue working.
- [ ] Automated tests cover cold load, refresh, existing planning/cooking sessions, mode preservation, cancel new cook and completed-history navigation.
- [ ] No schema-breaking localStorage migration without tests and recovery.

### Implementation plan
1. Extract reusable components for Home, cook header, action summary and session navigation; avoid a wholesale rewrite of domain logic.
2. Add explicit UI navigation state distinct from persisted cook status (planning/cooking/completed). Choose whether Home is a route or view, ensuring refresh and back behavior are clear.
3. Provide one safe session-entry action that understands existing persisted state. Preserve existing `how-many-beers:meal:v1` and history keys initially.
4. Move existing planner behind Cook Workspace without changing the schedule engine.
5. Retain current Cooking Mode, saved history and recovery controls; add direct links from Home.
6. Add targeted tests and real-device QA, then proceed to Cook Workspace/menu refactor.

### Out of scope
Brisket-specific weight calculations (#5), reliable dependency replanning (#3), new template variants (#18), accounts/sync (#19/#20), imported recipes, monetization or art redesign.

## Proposed delivery order
- **P0.1** Home/session entry and resume.
- **P0.2** Cook workspace: dish menu and a clear combined timeline.
- **P0.3** Add dish/template picker and dish-level step editor.
- **P0.4** Cooking Mode navigation and Now / Next / Later emphasis.
- **P1** Stabilize domain/component boundaries, local reliability (#10), and validate the flow with phone testing (#4).
- **P2** Optional account/cloud synchronization (#19/#20), then weight-aware timing (#5), dependency planning (#3), import (#2), history personalization (#6).

## Architectural guardrails
Reuse the existing Next.js/React/TypeScript domain modules and static GitHub Pages deployment. Separate UI routes/views from cook session lifecycle and template defaults from mutable dish-instance steps. Maintain stable IDs, immutable recorded event timestamps, archive-first save behavior and backward compatible browser data. Favor deterministic scheduling and progressive disclosure. Avoid premature database/auth introduction for this UX refactor.

## Validation scenario
An existing user opens the app, sees Saturday Cookout, resumes a cook containing brisket and brats, reviews one timeline, adds wings from a template, edits only the wings steps, enters Cooking Mode, checks off a step and logs a reading, leaves to Home, and returns to exactly the same activity without resetting the cook. A new user can plan a first cook without seeing unrelated history or detailed controls.

## Delivery methodology: test-first

New UX behavior is defined by user-journey Playwright acceptance tests before implementation. Run tests to establish a failing expectation, build the feature, then require unit/browser checks and review screenshots before accepting the change. Avoid encoding brittle CSS implementation details except where protecting a known layout regression. GitHub CI is the verification source; a committed change does not imply a green build.

### Increment: template picker and focused dish editing

The workspace begins with the menu and combined timeline. The Add or Edit action reveals template choices (brisket and brats first, with existing starter variants available). Adding dishes stays within the same cook, and an Edit button on a menu card narrows the settings form to a single selected dish. Returning to the workspace must not change cooking status. This is a progressive UX refactor, not yet a dedicated route or fully isolated editable step experience.


## Guided Cook Planner increment (October 26, 2026)

The workspace now prioritizes planning actions over a full-width timeline. At desktop sizes it provides a **planning column** (meal name and serving time, dish menu, selected dish editing, readiness and checklist review) alongside a **sticky Live Schedule** companion. The schedule shows four upcoming chronological planned steps by default, with a Show full schedule control. At smaller widths, the columns stack to keep planning controls first.

This release reuses existing cook/session persistence, templates, step actions and cooking mode. The schedule is derived from the same timeline data, not separately persisted. Playwright now covers sidebar placement, responsive stacking and expand/collapse behavior. Follow-up refinements: collapse the detailed checklist preview by default, strengthen per-dish step editing and validate the flow on real devices. Promotion to `main` requires a green CI run, review of visual screenshots and acceptance of the full plan-to-cook journey.


## Issue #28: one menu surface

Review feedback on the first PR iteration found that a menu card plus a separate
Dish details / Edit dish panel still felt layered. The revision uses an inline
accordion within the menu instead, with a single dish heading and no return navigation.

1. Set serving time.
2. Add a template or imported text recipe in the menu. Cancel adding does not mutate
   the cook. After adding, the picker closes and the new dish expands immediately;
   keyboard focus moves to its header.
3. Adjust that dish's steps in place, or select another dish. Clicking the expanded
   header collapses it. Only one dish is expanded at a time.
4. Use Dish settings for name, equipment, template durations and optional reference settings. All step rows expose planned time directly. Duration editing stays optional under Edit → More options.
   Settings stay collapsed by default. Step actions are visible directly in the dish.
   Remove dish is a compact trash icon beside the heading, not hidden in settings;
   it retains a descriptive accessible label/tooltip and a 44px touch target;
   confirmation is required. Cancel does not mutate the cook, and removing one dish
   preserves other dishes, recorded events and the open editor for another dish.
   Focus returns to a remaining dish or Add a dish after removal.
5. Add more dishes or start cooking. The responsive Live Schedule stays derived from
   the same cook; no direct timeline editing (#30) or Ready panel removal (#31).

The step list drops nested cards and repeated dish labels, while keeping instructions,
condition warnings and existing event semantics. Numbers and reorder boundaries are
local to the dish; moving a step swaps it with its own dish's neighbor and preserves
other dishes' relative order and recorded events. Existing global checklist reordering
continues to use the original behavior. No storage schema or ID changes.

Playwright covers creation, import, cancellation, auto-expansion, one-card selection,
settings, back/collapse/resume, and editing/reordering/removing steps in a saved cooking
session without changing completion or temperature events. The inline-menu acceptance
test first failed against the separate-panel UI. Desktop and phone screenshots are
saved under docs/screenshots and attached to test runs. CI uses managed Chromium;
this cloud runner uses system Chromium with optional video disabled.

## Issue #31: compact Start/Continue action

The planner transitions from menu to cooking without a second summary card.
Start cooking is the primary action directly below the menu; Review checklist
opens the existing full checklist only when requested. Serving time and combined
step information remain in their existing header/menu and Live Schedule locations.
The Ready When You Are panel, duplicate metrics, and separate timing-tip card with
Start a fresh plan are removed. Starting a replacement cook remains a Home action,
with the existing confirmation and preservation rules.

Starting requires at least one step and a valid serving time, with a visible disabled
reason otherwise. Existing general-prep steps still count and can be added without
a dish. A cook with mode cooking or an existing start time shows Continue cooking;
continuing does not write a fresh start timestamp or require the plan to pass
starting validation again. For normal active cooks it only changes the UI view;
legacy cooks with a start time and missing lifecycle status normalize to cooking. All completion/event/note data
and legacy saved cooks retain the current storage format.

Plan notes remain visible below the actions: shared-equipment conflicts, untimed
steps, and the reminder that schedules are estimates and thermometers/food-safety
checks are still required. Notices are not hidden inside the checklist disclosure.
An incomplete schedule does not assert readiness or invent timings. The optional
checklist retains step actions and custom-prep entry; it is not a new timeline owner.

Desktop/mobile Playwright checks cover removal of the old summary, compact placement,
empty/invalid start reasons, initial start, real step completion and refresh/resume,
legacy active cooks without a start time, warning visibility and checklist disclosure.
The tests first failed against the previous UI. Screenshot evidence is saved under
docs/screenshots/issue-31-*.png. Direct schedule editing (#30) and removal discovery
(#33) stay separate.

## Issue #30: shared step timing editor

Dish steps and Live Schedule now reach the same inline editor for planned date/time,
estimated duration, name/instructions, step equipment and an optional target food
temperature. General prep opens in checklist review. The flat menu remains intact;
Save/Cancel does not add a separate details page.

Manual times are fixed, plan timing remains derived, and reset restores original timing.
Duration updates estimated finish and adjusts following timed steps in the dish when
needed, preserving other dishes and fixed/recorded anchors. Live Schedule is
chronological; manual checklist order remains distinct. Actual events and completed
history are preserved. See [Step timing](step-timing.md) for the complete rules,
calendar/DST behavior, tests, manual checks and remaining scheduling limitations.


## Brisket recommendation hierarchy (#55)
Brisket timing leads with recommended on-smoker start, estimated cook duration and
one deliberate Use recommended timing action. Measured weight remains editable;
profile/cut/wrap, start windows, prep, rest/hold, manual timing explanation and
source/uncertainty evidence live in collapsed Timing details. A passed recommended
start remains a visible warning. Calculations and application/reversal semantics
are unchanged; selecting manual mode retains current times for further editing.

## Imported duration consistency (#78)
Manually confirmed imported durations now participate in deriving the timeline
from serving/fixed starts. Step cards distinguish a missing start from an unknown
duration, and show partial Beerometer windows honestly. Unknown cooling does not
become zero; actual events and fixed times stay anchored. See [Step timing](step-timing.md).
Automatic recipe field extraction remains #77 and is not part of this correction.

## Issue #5: explicit brisket timing comparisons

The expanded brisket menu includes an optional weight/cut/profile/wrap comparison with
an on-smoker start window. Applying is explicit so draft comparisons cannot silently
replan an active cook. Unknown/untrimmed weights and unsupported pit settings retain
manual timing. Fixed step overrides and recorded activity survive applying/reloading.
See [Brisket timing comparisons](brisket-estimates.md) for policy, sources, provenance,
unvalidated extrapolation and pending live-source review. Recipe-template content updates
follow #5 and focused Cooking Mode #26 when the user supplies their actual recipes.

## Issue #39: save now, start later

Planning includes an explicit Save plan for later action. After successful storage
acknowledgment, Home displays the same planning cook and its next planned start dates.
Start cooking is an explicit Home action; Resume planning adjusts the same plan.
Failed writes keep the planner open. Saving does not set lifecycle/start timestamps,
complete tasks or archive an unfinished cook. Existing device-local autosave, one active
cook, archived history and replacement confirmation remain intact. See [saved plans](saved-plans.md).

## Issue #26: guided cooking review iteration

User review found the grouped checklist and Save Cook / View plan footer still clunky.
Cooking now focuses one step, with a fixed Up next preview and a Full checklist action.
The whole cook is a flat chronological list, including completed/untimed items, with
in-place selection back into the shared step editor. Checking off advances guidance;
previewing and navigating never complete a task or reset lifecycle/history. Open edits
and reading drafts are protected. Finish cook is an explicit archive action, separate
from editing the plan or autosaving progress. Cancel adding is a quiet compact control.
See [Guided Cooking Mode](cooking-mode.md) for rules, tests and remaining limitations.

Current-step detail (#26) uses one content edge for instructions, controls and notes.
The title leads; planned time and dish stay secondary. Edit and Log temperature use consistent compact controls. Dish and step removal
share a quiet trash icon with confirmation and 44px tap targets on desktop/phone.

Brisket timing review: the active manual/estimated choice is explicit above its
actions. Timing applied stays disabled until the comparison changes; Use manual
timing appears only for an applied estimate and keeps current step times.

Planning's Start cooking, Save plan for later and Review checklist align at one
48px height. On phones, primary/secondary actions stack at equal width with space
between them; reviewing the checklist remains visually secondary.


## Following-step duration adjustment (#41)

Enter a duration in minutes or hours. Extending a step beyond the next planned start
pushes following timed recipe steps while preserving their spacing. Shortening or
Use plan timing removes the extra delay. Other dishes, fixed/recorded steps and actual
activity stay intact; conflicts and a serving-target overrun produce warnings. Untimed
stages break links; custom/general prep stays independent. See [step timing rules](step-timing.md).


## Personal template content (October 28, 2026)

Brisket, turkey and brats starters now reflect user-supplied methods. Turkey preparation has thawing status and editable remaining thaw days, brine hours and refrigerated air-dry hours, scheduled before roast day. The brat tray precedes Blackstone searing; brisket guessed weights are not measured estimator inputs. Personal notes and app timing allowances remain explicit. No historical completions are invented. See [personal template provenance](personal-templates.md).


## Prominent Beerometer (October 28, 2026)

Planning and Cooking Mode show the approved circle-mark Beerometer as a compact sticky banner. It stays visible through dish editing, checklist navigation and scrolling. The existing selected-dish start-to-finish calculation remains unchanged (brisket preferred, otherwise first dish); it is a time scale of 90 minutes per beer, not a prediction of beers remaining until dinner. Empty/untimed plans show a dash. Critical unsaved/conflict warnings take precedence over the sticky banner.


Workspace refinement: routine saved-on-device labels are removed from all views. Save failures/recovery and explicit Save plan acknowledgements remain. Planning and Cooking Mode include the prominent sticky Beerometer in the same combined preview; compact header/navigation spacing brings it closer to the primary workspace.


## Integrated account access (#19, October 28, 2026)

The shared header has a compact Sign in / Account control on Home, planning, cooking and history, on explicitly trusted dev/feature origins. It opens a native dialog without unmounting the cook or open editors. Email code sign-in completes in place; closing or Escape restores focus and preserves recipe drafts and exact saved progress. App-update reloads remain blocked while the account dialog is open. Disabled account builds retain the existing UI.

Email links and configured social providers return through a same-origin PKCE callback. Back to cook restores a valid one-use, tab-scoped previous view for the same cook; invalid, expired or unavailable hints fall back to Home. Navigation away still uses existing unsaved-draft guards. A shared provider verifies identity, handles sign-out across tabs, and offers retry after verification failure without changing the cook. The account panel explains that sign-in does not yet sync cooks across devices; no account-save success is invented. Existing cook/history data is neither uploaded nor removed. Google/Apple remain hidden until enabled in build configuration. Identity linking, account deletion and account-backed persistence remain unfinished work. See [account setup and security gates](account-foundation.md).

## Whole-cook Beerometer (#57)
The Beerometer measures elapsed time across all dishes, from the earliest scheduled
preparation to the latest serving/task end, counting overlaps once. Refrigerated
brine, air drying and advance trimming/seasoning count; turkey thaw reminders and
explicitly skipped brining do not. Removed/unscheduled tasks do not define planned
bounds. During cooking the primary reading is estimated beers remaining across unfinished
work. Completing the earliest/latest unfinished steps advances the remaining
window without double-counting overlaps; all eligible steps checked gives zero,
even before Finish cook or the serving target. Unknown timing or overdue unfinished
steps require review rather than falsely claiming completion. Projected total and
actual elapsed remain separate supporting readings, so completion does not rewrite
total duration. History shows zero remaining and uses the archived timeline and
archive time to freeze actual duration when a start was recorded, otherwise labels
the planned estimate. Existing events and
storage schemas are unchanged. The 90-minute conversion stays internal.


## Uploaded-recipe timing UX (October 30, 2026)
After adding a text/file recipe, each recipe step shows a labelled Estimated duration
field with minutes and an Unknown placeholder. Valid changes apply immediately to
the existing duration override, schedule and Beerometer. Edit remains available for
fixed starts, instructions and other details. Dish settings no longer duplicates the
imported duration list. One dish-level explanation replaces repeated generated
instructions; authored instructions are retained.

While any imported step lacks a valid start date, its source sequence is retained
in the checklist, Live Schedule and guided cook, with the serving milestone after
recipe work. Unknown dates remain explicit; this does not assign new dates or move
actual/fixed timestamps. Fully timed schedules stay chronological; explicit manual
checklist moves still work. The live schedule explains the recipe-order fallback.
The Beerometer asks for missing step durations when a serving/fixed anchor already
exists, instead of asking the user to set the anchor again. Basic explicit duration/range extraction is now included in the follow-up below;
full equipment/temperature and ingredient-structure extraction remains #77.


### Import with minimal re-entry
Preview recipe steps now replaces the text-entry controls with a focused Recipe
preview. Explicit written minutes/hours/seconds and compound durations fill the
editable minute fields. Ranges remain visible and use their longer endpoint as a
clearly disclosed planning default, confirmed by Add to this cook. The summary and
Add action are available before the long list, and Add reviewed recipe is also
available after review. Back to recipe text preserves the source for corrections.
Changing raw text and previewing rebuilds the draft; only Add mutates the cook.

Headed instruction sections supply the steps; ingredient/reference sections do not
become cooking actions. The complete original recipe is saved as reference and
available in Dish settings, including details that this basic parser does not
structure. Standalone halfway/every/after reminders attach to the previous step's
instructions, avoiding an extra cooking interval. Separately timed actions remain
steps. Unknown/vague times and multiple ambiguous duration phrases require review;
no safety endpoint or overnight duration is invented. Existing saved dishes are not
reparsed. Full #77 equipment, temperature and structured ingredient extraction
remains follow-up work.


## Active step forecasts (#81)
Current and upcoming timed imported work now has read-only live ETAs, shared by
the current card, flat checklist and sticky next-step footer. The live finish leads
with a concise instruction; original planned start stays in Step details. Completing prep early
can move eligible work forward, real starts anchor elapsed estimates, and actual
completion/reopening updates successors. Fixed/waiting/safety/unknown prerequisites
remain constraints, parallel dishes remain independent, and no forecast is stored
as an actual event or destructive plan edit. The Beerometer UI stays unchanged;
only eligible remaining-time windows share the forecast. See [Cooking Mode](cooking-mode.md).

Template timing review: wrapping/temperature decisions show Check when ready,
with checkpoint dates and explanations in Step details, not Duration unknown. Cook and rest/hold phases reuse the
existing dish estimates and actual activity anchors. Phase timing remains an
estimate rather than a doneness guarantee; no physical step durations or actual
history are inferred from checkpoint spacing.

## Cooking execution refinement (#81, owner review of PR #82)

Cooking Mode shows a concise current action/instruction, one duration/finish summary
for timed activity, and a simple next action. Condition checks say “Check when
ready”; their approximate planning checkpoints never imply readiness or completion.
Step details preserves the full authored text, original planned dates, checkpoint
assumptions, equipment/temperature metadata, editing, notes and activity. Cook tools
and broader warnings are secondary disclosures. Planning retains its detailed controls.

Entering Cooking Mode starts the session, not every physical phase. Explicit
“On smoker now”/“Begin rest now” actions record actual phase starts. Recognized timed
imported roasting/baking/smoking/grilling/simmering/cooling/resting actions have the
same optional start capture; preparation/checkpoint steps do not gain generic Start
buttons. Notes, readings, edits and rapid check-offs do not establish physical
phase starts. Earlier automatic start/completion pairs remain in history but do not
anchor physical forecasts. New explicit phase starts are marked with optional event
metadata; old records remain readable and unchanged. Reopening resets only the
current attempt. A checked loading action does not consume a 13-hour cook allowance.
The shared remaining-time model retains ongoing cook/rest windows until explicit
progress ends them, without changing Beerometer layout, fields or styling.

Validation includes a Sunday brisket rapidly checked to wrapping, persistent actual
smoker/rest starts, unresolved condition checks after elapsed time, and an imported
15-minute roast plus 10-minute cooling sequence. Inspect actual desktop and narrow
phone captures for information density, including expanded details and safety text.

Owner-approved template completion before merging #82 to dev: every built-in method
has relevant prep/preheat, cook, finishing and rest estimates. Brats are 120 minutes
covered plus the existing 15-minute searing allowance; wings use explicit finishing
stage allowances. Conditional checks remain Check when ready. Default stage estimates
are derived separately from the stored plan, with explicit overrides supported.
Actual phase starts anchor later stages; checking loading does not imply elapsed
cooking. The owner authorizes merging the completed, green PR to dev, not production.

## Structured text recipe review (#77, remaining scope)
Pasted and .txt/.md recipes now retain headed ingredient quantities, source/notes,
explicit equipment and unit-bearing temperatures. Review offers Equipment and a
starting smoker/oven setting, plus collapsed ingredients/reference and per-step
temperature corrections. A temperature's purpose is explicitly smoker/oven setting,
internal food target, or unclear; Celsius remains visible as written. Only a single
unambiguous internal target becomes the step's food target. Equipment temperatures
never become food endpoints. Ambiguous ranges remain in the authored text and need
review; no cooling time or safety endpoint is invented.

After adding, Dish settings exposes the same reference editor. Original recipe text
remains unchanged through corrections, reload, account saving and completed history.
These optional JSON fields require no database migration. Existing recipes are not
reparsed, and manual/template flows keep their existing behavior. URL, photo and PDF
ingestion remain outside this text importer.

## Short step editing and dish actions (#85, #62)
The shared planning/Cooking Mode step editor opens with Step name, Instructions,
estimated duration and its compact minutes/hours selector, Save and Cancel.
More options starts collapsed and retains planned/fixed/unscheduled timing, Use
plan timing, equipment and target food temperature. A small dot identifies custom
advanced values. DST offset selection appears only for repeated local times.
Saving without opening the disclosure preserves its values; blank and zero duration
retain their existing meanings. Template stage allowances remain derived metadata,
not new explicit duration overrides on a name-only save.

Dish rows align Edit, a labelled Move group and Remove at 44px touch targets.
Boundary moves are disabled, editing disables moves, and an accessible announcement
reports the new position. Add a step remains below each dish list; its inline form
focuses the title, accepts Enter, and returns focus on Cancel or Escape. Existing
IDs, events, calculations, account saves and other dishes are preserved.

## Overnight #87: execution correctness (#86)

A cook is target-based while planning and session-based after Start Cooking. A pure
execution projection supplies current/upcoming estimates, an overall Estimated finish
and the existing Beerometer numerical fields. Original target, planned times, fixed
constraints and immutable actuals/history are preserved. Time remaining comes from
unfinished timed work and genuine waits with overlap, rather than idle days until
serving. Real phase starts override provisional positions; no clock marks food done.
Unknown timing, overruns and infeasible fixed prerequisites show unavailable/review
states. Work added during a session carries optional creation metadata for a stable
forecast, never a fabricated physical event. See [Cooking Mode](cooking-mode.md).

The owner approved integrating Wave 1 into dev on November 1 for manual testing.
#85/#62 is one combined editing workstream and #77 covers remaining importer detail
only. #84 remains queued pending review of the integrated cooking behavior. Production
promotion requires separate approval.


## Cooking layout refinement (#84)
One progress treatment and a single-column current action replace redundant counts
and the empty desktop tools rail. All-checked shows one compact Finish action with
checklist review; no duplicate sticky finish or stale next-step announcement. Finish
early lives in Cook details & tools. Reopening, protected drafts and account/guest
finish behavior remain intact. The accepted Beerometer UI and calculations are
unchanged. See cooking-mode.md.

## Planning moves update estimates (#92, owner refinement)
Every dish step can be moved during planning, including cooking, checks, serving
and added steps. Known durations determine the next free start in the chosen
sequence. Fixed and saved times remain anchored with specific conflict messages;
unknown work and food-readiness checks remain explicit. Planning an active cook
does not modify its recorded starts, completions or notes. Current/upcoming
forecasts and the Beerometer share that sequence without changing the Beerometer
UI. Existing plans do not silently migrate. See step-timing.md.

## Retained cancellation (#61)
Cancel cook is separate from Finish cook. Confirmation defaults to Keep cooking;
only an acknowledged cancellation removes the cook from active/resume. Canceled
records remain retained outside normal completed history. Guests keep their existing
trial/legacy persistence policy; account writes preserve ownership, original actuals
and idempotent recovery. A new cook can start after successful cancellation.

## Upcoming account cooks (#83)

With the savedPlans server capability, Home shows one current cooking session plus
independent future plans. Plan another cook and Cook Again create future documents,
never replacement live sessions. Reuse the existing planner for each selected plan;
explicit start is blocked while another cook is active. Navigation protects pending
per-plan drafts and preserves current actuals. Upcoming plan backups are separate
from the existing cook/history backup, with clearly labeled scopes and atomic merge.
This is account-only; guest behavior and the timing/execution model remain unchanged.

Upcoming plan saving uses the existing account save icon and automatic transient
retries. Pending drafts are protected internally; there are no separate recovery,
retry or Resume draft controls for future plans. Conflicting newer-device edits
remain protected without automatic replacement. Cancel Cook is unchanged.

## Approved method review and default planning

On `/`, tailor one dish before adding it to the meal. Read short
instructions inline, expand only overflowing text, edit beside the title/estimate,
and drag a collapsed grip to reorder. The review omits the repeated generic
guidance and method-reference footer. **Review Meal Plan** opens the combined
steps across all dishes; it is distinct from reviewing one recipe method. The owner approved this as the default planner. Older `/recipe-first/` bookmarks
redirect home. Cooking semantics, source data and persistence formats are preserved.
Account save errors use the existing status icon; genuine blockers have one accurate
notice, with exceptional save tools behind Save details. Do not render duplicate
recovery banners or describe a tab lock as a newer device version.


## Step tools stay optional (#123)

The default cooking card retains its checkbox, short action/instruction and timing
cue. Step details is the single optional layer for contextual tools. Record actual
start opens one timestamp form (prefilled with now); recorded phases offer correction
instead. Notes, activity and supported remaining-estimate adjustments appear only
when selected, with no blank fields or disabled estimate action on opening details.
Activity expands inline rather than behind another nested disclosure. Full checklist
uses the same shortened action titles. Repeated instructions, generic forecast
explanations, duplicate checkpoint/finish timestamps and irrelevant equipment labels
are removed. Remaining authored instructions and concise safety cues stay available.
Closing/reopening details retains typed time/reading/estimate drafts and navigation
protection. Existing actuals, forecasts, Beerometer, saves and Hold → Finish semantics
are unchanged. Timing-cue improvements and template rewrites remain separate issues.
## Template cooking interval edits (#117)
During planning, editing a built-in cooking start or its explicit allowance keeps
estimated checkpoints within that known cooking interval. Checkpoint positions
scale with the allowance; finishing/rest and serving estimates move by the change
in cooking finish. For ribs, an 8:10 AM start with 330 minutes cooking and 20 minutes
rest gives 1:40 PM estimated doneness and 2 PM readiness, retaining the requested
1 PM serving target. Fixed/recorded anchors remain constraints. No actual event,
archived snapshot or active-session projection is rewritten; explicit planning
sequences retain their separate scheduling rules. Estimates never confirm doneness.


## Collapsed step timing (#124)

The collapsed card leads with Planned start for scheduled actions, or Actual start
for a recorded physical phase. Original plan metadata stays in Step details when
it differs from the primary cue. Duration remains supporting information. The card,
full checklist and Up Next use the same read-only timing selector and clock.
Supported checkpoints show Check around plus a short observable condition; missing
or uncertain timing shows the condition without an invented date. Expired check
estimates say Review now, never a renewed deadline or automatic completion. Fixed
constraints and actual observations retain their existing meanings. Corrected
actual starts update derived future cues without overwriting the original plan,
serving target, events or archived cooks. Rest/hold remains its existing interval
and Finish flow; no timers, steps or forecasting algorithms were added.

The brisket raise-225 instruction no longer claims a separate two-hour point:
its existing 18% checkpoint is approximate and requires reviewing bark, temperature
and progress. Direct planned-time editing remains the separate #125 issue.

## Consolidated post-brisket review

The owner superseded separate issue previews with one feature review for
#124/#125/#127/#126 and the agreed planning cleanup. Planned time is the direct
editing target in planning and cooking; full editors expose it without a nested
menu. Duration and advanced inputs stay optional. Dish settings follow the steps
and remain collapsed. New brisket dishes use concise steps and a 6-hour total
rest/hold reserve (8 hours via the existing optional inputs); old recipes remain
unchanged. Home upcoming plans show derived Start preparing and Serve times.
See [the consolidated contract and cook evidence](post-brisket-experience.md).

## Home current-cook next action (#145)

An active cook's existing Home card shows one read-only Next up summary between
its serving/dish summary and the unchanged Continue cooking / View cook / Cancel
cook controls. It uses canonical guided ordering and cook projections; there is
no second scheduler, stored next-action field or Home completion control.

Supported planned/estimated starts show the existing local date/time plus In N min,
Now or whole minutes overdue. Conditional work shows its observable condition;
untimed, blocked or uncertain work has a neutral cue instead of a readiness claim.
Recorded starts are not relabeled as forecasts. Completed actions leave guidance,
reopened actions return, and edits/resume refresh
the derived view. Running phase starts are not presented as instructions to start
again; in-phase checkpoints remain available. With no required manual action,
Home shows quiet cooking/holding or all-steps-checked text, not automatic doneness.

The existing page clock also runs on active-cook Home, including focus/resume;
it stops on inactive Home and does not add a separate timer to the summary.
V1 shows one canonical action for simultaneous work. It does not claim other
steps are unavailable or invent serialized timestamps / +N readiness. #3 can
supply improved priority and projections through the same presentation later.
## Parallel Cooking (#3)

Cooking Mode keeps known-duration, unstarted dishes aligned to one estimated
meal finish. It compares each original dish's preparation/cooking/holding budget
at the fixed session origin, preserving the shorter dish's later start across
clock ticks and reload. A known late actual can move guidance for the unstarted
dishes; recorded activity, fixed times and the requested serving target stay
unchanged. Unknown work remains uncertain, and dishes added during cooking keep
their existing creation anchor. The existing session-based behavior still avoids
inventing idle days of holding when cooking starts well before a calendar target.

Cooking retains its existing step/details view, flat chronological full checklist,
prominent Beerometer and sticky meal-wide guide. A checkbox performs an authored
action: start a bounded activity, confirm a milestone, or end the linked activity.
Only explicit observed boundaries create actual intervals. Checking an ordinary
step, recording a reading, or reaching a duration estimate never invents physical
cooking or confirms readiness. Multiple independent activities can run inside a
dish or across dishes. The guide checkbox and list row call the same handler.
Inspecting another row does not change activity or meal-wide action selection.

Preparing, Preheating, Cooking and Holding are the shared stage labels. Started
rows show a quiet stage/elapsed line, then actual duration once both boundaries
are recorded. A checked checkpoint keeps Record another reading available inline;
each temperature or note retains its own timestamp and task/activity association.
Oil-ready gates can log readings before the user explicitly confirms readiness.

Recipe review/planning has an optional Review activities disclosure with stage,
Start at, End at and No activity. Clear pairs are accepted while authoring;
ambiguous instructions remain ordinary until resolved. Confirmed links and explicit
rejections persist through recipe saving/copying and independent meal snapshots.
Activity links are frozen for execution. Actual start/end corrections append facts;
checkbox reopen never erases or restarts physical activity.

Old active phase plans upgrade once upon deliberate Cooking Mode entry, keeping
the original plan and every event. Missing relationships acquire no historical
timestamps from old completions. Home and archived reads do not run this upgrade.
Legacy sessions without a phase plan retain their existing execution path.
See [implementation and validation](implementation/issue-3-parallel-cooking.md).

All dated meal step lists use chronological display order across dishes, including
planning review, dish steps, live Cooking checklist and past-cook detail. Date edits
and reforecast update that order. Equal times remain stable; untimed work follows
timed work. This view sorting preserves authored recipe relationships, saved order,
actual events and historical snapshots.

The shared Cooking finish also follows remaining work after ordinary preparation
is completed. Unstarted dishes align to that current estimate; already observed
activities and fixed paths keep their anchors. Missing starts can move estimates
later, and recorded preparation can move them earlier, without changing any fact. Subsequent native-template prep actions retain their
assigned window after an early prep completion; their forecast does not jump back
to the completed step’s actual timestamp.
Ordinary prep retains its authored overlap with drying/preheating allowances
after an earlier prep action is checked, while manual sequences remain serial.

A confirmed terminal doneness check makes the following resting/holding action
due instead of extending cooking to its upper allowance. The cook still performs
the separate removal/holding action to record the actual transition. Readings and
time alone never trigger this handoff. Reopen or a newer explicit remaining
estimate can change its forecast without rewriting any observed interval.

November 18 independent QA follow-up: current built-in planning uses the same
physical/preparation projection as a fresh Cooking session. Required turkey
thawing is a full interval; Fully thawed and explicitly skipped preparation keep
zero allowances. The target remains requested when infeasible. Future preparation
windows survive early Cooking entry and reload as optional `phasePlan.forecastOrigin`
metadata, distinct from the real `startedAt`. Any recorded physical start takes
precedence over that opening window. Old active plans without this metadata keep
their existing behavior. Legacy authored planning gaps and fixed/manual sequence
feasibility retain their existing calculation and anchors.

Current step, footer, checkbox presentation and progress recognize an actual
activity start as satisfying its start instruction even after its end. This is a
derived status: no extra completion event is appended. Recorded-only starts show
a checked, disabled checkbox; start/end corrections remain available in details.
Other unchecked preparation remains available for review. Currently completed
checkpoints show Completed check with the recorded timestamp; explicitly reopening
the checkbox restores the unfinished review cue. Normal planning/cooking views
use the effective corrected phase start, with the original and correction retained
in Activity. Multi-day schedule labels include weekday, month and day.
Older brisket methods with authored idle planning gaps retain their established
execution policy when starting; the future-window metadata is for current methods.

## Next-action priority and dish status (#173)

Multi-dish Cooking Mode adds compact actual activity rows beneath the Beerometer.
Single-dish layout is unchanged. Cooking and Home use the same eligible manual
selection with stable chronological ties: reliably due work and active due
interventions precede future work, while stale ended-activity checkpoints yield.
Authored readiness gates require recorded progress. The full chronological
checklist, shared completion handler, repeated observations and independent actual
boundaries remain intact. Status is a read-only view of existing activity replay;
no persisted status, forecast or scheduler change is introduced.
