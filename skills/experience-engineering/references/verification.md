# Verification

## Define the denominator

Inventory the requested boundary from navigation, registered and hidden routes, redirects, dialogs, shortcuts, recovery paths and public clients. Search by purpose, visible wording and action handlers as well as component names. Include native controls, wrappers and duplicate implementations.

Track one row per materially distinct case. Expand each entry by applicable role, scope, state, locale, viewport and input method. For exhaustive requests, account for every reachable combination and explain exclusions. Count surfaces and cases separately.

| Entry and actor | State and scope | Expected outcome | Shared owner and effect | Evidence and gaps | Status |
| --- | --- | --- | --- | --- | --- |
| Invite as owner | One seat left, two concurrent attempts | Capacity holds | Invitation through acceptance and membership readback | Needs disposable data | Untested |

## Verify both directions

**Horizontal.** Compare the failing case with a working peer under the same data and timing. Inspect each consumer's composition, spacing and behavior. Exercise hard refresh, slow initialization, navigation, scrolling, overlays, rapid switching and retry. Compare positions before and after content settles. Test narrow layouts, long labels, supported text directions and themes. Preserve intentional exceptions.

**Vertical.** Trace input, validation, authorization, business rule, side effect, persistence, readback and visible outcome. Try a direct caller, denied access, duplicate submission, concurrent changes and partial failure where applicable. Confirm rejected actions leave no unintended effects. Verify related counts and views after reopening. For local interactions, stop at the actual boundary, such as selection, focus, undo or local storage.

Use realistic disposable fixtures. Cover empty, one, many and boundary values. Check fixture validity separately from enforcement. A plan showing ten occupied seats against a ceiling of one warrants both a data check and a real attempt at the limit. Distinguish mocked journeys, integration tests and end-to-end runs against real storage.

## Adapt the evidence

- **Web:** Test history, deep links, pre-interactive controls and recovery with scripts delayed or unavailable.
- **Native and desktop:** Test platform navigation, accessible actions, scaled text, resume and supported offline behavior.
- **CLI, API and SDK:** Check target selection, identifiers, direct and scripted calls, errors, exit status or structured results and compatibility.
- **Changed contracts:** Trace affected jobs, tools, docs and legacy links. Preserve identity defaults and storage boundaries. Justify new tables or abstractions. Reconcile migrations and ambiguous grants. Confirm external provider capabilities for the exact operation and account.

## Report only what passed

Separate identified, investigated and implemented work from horizontal, vertical and regression verification. For each applicable check, record passed, failed, blocked or untested. Include the build, observed outcome and smallest remaining retest. Label samples. Never count an interrupted run as a pass.

Retest the original sequence, siblings and an intentional exception. Confirm required tests actually ran. Reuse valid results for unchanged inputs, avoid duplicate runs and retain project release checks. Report implementation, local verification and live verification separately. Call the requested scope complete only when all applicable acceptance cases pass.
