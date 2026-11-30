# Suggested serving time at a minute boundary

The planner rounds the earliest ready time up to the next whole minute. Its
suggestion button previously accepted the last rendered result. With the browser
paused at 12:00:59.900, a 2h45 brats plan suggested 14:46. Advancing 250ms without
the next 30-second display refresh and accepting it saved 14:46, while the newly
calculated earliest finish was 14:46:00.150. The honest rounded warning was one
minute. No elapsed tolerance or warning suppression is appropriate.

The click handler now samples the current clock and recomputes the existing
planningReadiness result before saving its rounded suggestion. The same example
accepts 14:47. A noncrossing click still accepts 14:46. Neither activity budgets,
fixed anchors nor calculation rules change. The original target changes only
through the owner's explicit suggestion click.

`e2e/serving-suggestion.spec.ts` reproduces the failed crossing case before the
fix, and checks both paths on desktop/phone/iPhone WebKit. These tests use a paused
clock so elapsed rendering/setup time does not affect the boundary. Existing
unknown-duration and fixed-start assertions remain untouched.

This is a separate planning PR based on dev, independent of #173 acceptance.
