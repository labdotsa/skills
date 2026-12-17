# How to verify a platform journey

## Build a finite inventory

Start from the requested boundary. For a whole product, reconcile navigation with registered routes, deep links, dialogs, shortcuts, public commands, generated clients, scheduled work and recovery paths. For a specific correction, find all consumers of that behavior. Record adjacent problems outside scope separately.

Use this row for each materially different case. Split it when permissions, states or outcomes differ.

| Entry and task | Role and scope | State and platform | Expected result | Shared owner and downstream path | Observed result and evidence | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Invite from Members | Owner, one remaining seat | Two concurrent requests | Capacity holds | Invite command through acceptance and readback | Pending disposable fixture | Untested |

Count distinct entries separately from test cases. Record the build, locale, input method and viewport where relevant. For exhaustive requests, enumerate every reachable combination and explain exclusions. Group cases only for genuinely identical behavior. Inspect every distinct rendered state even if it shares a component. Label samples as samples.

## Adapt the controls

| Surface | Keep the same intent | Exercise |
| --- | --- | --- |
| Web | Breadcrumb context, responsive toolbar, direct row action, meaningful URL | Keyboard, pointer, narrow viewport, reload, history and deep link |
| Native or desktop | Native navigation, sheets, context menus, system focus and accessible actions | Touch or keyboard, back gesture, scaled text, resume, offline recovery when supported |
| CLI | Clear verbs, explicit target, predictable defaults, actionable errors | Interactive and scripted use, cancellation, exit status, structured output and retries |
| API, SDK or tool | Consistent identities, scopes, validation and errors | Direct request, generated client, unauthorized scope, retries, persisted result and old consumers |

For a local-only editor, test save, reopen and undo where supported. For a service, verify the actual authority and persisted effects. Avoid introducing a server, account model or UI solely to follow an example.

## Verify the boundaries

1. Create realistic disposable data through supported paths. Include no results, one, many, long values, different permissions and boundary values. Keep intentionally invalid fixtures isolated. Check the fixtures against the same business rules as real records.
2. Reproduce the reported sequence. Delay responses separately, switch scope during loading, dismiss overlays and retry failures. Compare each skeleton with the final content. Verify that old responses cannot overwrite the new selection. Check both text directions where supported.
3. Test normal, denied, invalid and repeated requests. For mutations, check double submission, concurrent changes and failure after partial progress where relevant. Inspect stored state and user-visible readback. Verify that denial leaves no unintended effects.
4. For a broad refactor, revisit each consumer after migration. Search for old implementations, routes, fixtures and tests that still encode outdated behavior. Replace obsolete expectations with checks for the agreed result. Preserve independent accessibility and safety checks.
5. Record passed, failed, blocked and untested cases separately. Their sum should equal the applicable case count. Mark a screen unified only after verifying its implementation and behavior. Report exact blockers and the smallest remaining retest. Keep release status separate.

## Examples that catch overcorrection

- **Desktop settings.** Remove the extra frame around a form. Keep the grouping and padding that associate an input with its explanation. Verify keyboard focus still reaches the input and never outlines the whole panel.
- **Mobile library.** A detail sheet opens read-only metadata. Present it as a view action. Keep Edit for the action that actually starts editing. Check the row, overflow menu, search results and screen reader actions.
- **Developer tools.** Renaming a project in a CLI must update the same resource seen in the dashboard. Confirm the target account, validate the name, reject unauthorized writes and check that old links still resolve according to the compatibility policy.
