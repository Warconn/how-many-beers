# Planning share header refinement

Owner requested this focused refinement while accepting #173. This independent
feature starts from the approved documentation branch over dev, so PR #178 and
its Cooking Mode preview remain unchanged.

One labeled Share plan action now lives in the serving-plan header. Native
sharing remains primary. Unsupported/failed native sharing opens a compact native
dialog with a read-only snapshot and Copy plan text; canceled sharing does
nothing. Clipboard failure selects the text for manual copy. Closing/Escape
restores focus to the header control. Sharing still does not save or mutate a
plan, start a cook or publish a public link.

Browser coverage checks header placement, no standalone Copy text, original
native payload, cancellation, unsupported/failed sharing, successful/failed
clipboard, snapshot immutability, dismissal/focus and desktop/narrow-phone layout.
The sharing spec joins existing iPhone WebKit coverage. Existing historical
account fixture clocks use the same four-line stabilization already validated in
PR #178; their timing/integrity assertions remain unchanged.

No cooking selector, scheduling, recipe, database, account functionality or
production configuration changes are included. Stop at a separate tested preview
and PR to dev, pending owner acceptance; no automatic merge.
