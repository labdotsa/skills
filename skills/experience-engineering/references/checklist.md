# Platform design and code review checklist

Use this before adding a route, when changing a shared component, and before calling a platform change complete. Start with one real task. Write down who does it, what they own, what changes, and where they land afterward.

**Review in two directions.** Horizontally, find every place that offers the same experience. Vertically, trace one action through the interface, permissions, business rules, storage and back to the visible result. A screenshot identifies a place to start. It rarely defines the scope.

## 1. Decide what belongs in the product

- [ ] Name the person and the object in ordinary language. Can someone explain how their profile, workspace, app, environment and subscription relate without reading the schema?
- [ ] For every setting, ask what choice it gives the user. Remove implementation details that have one correct default. If a sign-in URL already expresses the choice, explain what a separate custom sign-in page would add.
- [ ] Give each task one obvious home. Put renaming in Settings, consumption in Usage, invitations in Members and invoices in their own destination when people retrieve them independently.
- [ ] Treat variations of one record as states first. An invited person can appear alongside active and suspended members. Split a collection only when the task or ownership changes.
- [ ] Separate what people can see from what they control. A member can inspect usage without changing developer limits. Verify both the visible actions and the server permission.
- [ ] Cut sections that have no meaning for this person. If the app publishes no roles and the viewer cannot define any, omit the role section. Keep useful information, such as real activity trends on an otherwise empty overview.

## 2. Walk the route before styling it

- [ ] Choose the shortest useful destination. Selecting an app should open the appropriate workspace directly. Group related summaries vertically in General. Keep tabs for distinct tasks.
- [ ] Try one workspace, several, a missing default and no access. Skip a pointless choice when there is only one. Offer a switcher when there are several. Recover without a redirect loop when the remembered choice is invalid.
- [ ] Put app, workspace and environment selectors in the breadcrumb toolbar where applicable. Select Production once, open a detail, reload, go back and share the link. Check the selected context each time. Clear spent sign-in return parameters.
- [ ] Derive the sidebar, breadcrumbs, title and links from the same route data. A subscription detail should lead back to Subscriptions. Check the actual destination and browser history.
- [ ] Show the destination and active navigation immediately. Defer slow content, preserve permission checks and prevent late responses from the previous scope appearing after a switch.

## 3. Use one implementation for each repeated interaction

- [ ] Find the approved example and inspect every caller, including native controls and local wrappers. Compare actual imports, markup and behavior. Remove local copies and overrides that recreate the same interaction.
- [ ] Use rows for comparable records by default. Choose columns for side-by-side comparison or folders for hierarchy. Use the same toolbar across collections.
- [ ] On wide screens, order controls as Filter, Sort, page size, Previous, Next, flexible space, Search, Create. Show only the selected page size and chevron.
- [ ] On narrow screens, stretch Filter and Sort beside page size and pagination. Put expanding Search and Create on the second line. Check long labels and translated text.
- [ ] Align the leading icon, name, description, passive status and role badges, and trailing action. Keep badges readable. Make the row and its primary affordance agree. Check dividers between groups and at list boundaries.

| When activation does this | Use this control | Check for this mistake |
| --- | --- | --- |
| Opens details or a read-only review | Chevron, even for a dialog | Pencil that only shows information |
| Starts editing immediately | Pencil and direct edit dialog | Menu with one item or a page with one button |
| Offers distinct secondary actions | More menu, such as Assign role | Duplicate links to the row destination |
| Creates a record or invites a member | Collection toolbar action | Action scattered across individual rows |
| Revokes access or deletes data | Danger styling and a specific verb | Vague Disconnect with no account or consequence |

- [ ] Explain who loses what, what remains and whether recovery is possible. Protect the last owner. Use one meaningful confirmation. Remove a checkbox that merely repeats the same decision. Preserve independent choices and required consent.
- [ ] Check that secondary controls never trigger the parent row. Test keyboard activation, pointer clicks, Escape and focus return.

## 4. Inspect visual details in motion

- [ ] Share height, padding, typography, borders, dividers and interaction tokens. In a Tailwind project, define these in shared utilities and variants. Compare adjacent controls at actual size.
- [ ] Match hover and pointer cues to what is clickable. Click Search, dismiss it, close a menu, press Shift alone, then Tab through the page. Keep keyboard focus clearly visible. Prefer changing the existing border color. Look for double outlines, lingering accents and whole panels gaining focus.
- [ ] Remove borders that frame the same group twice. Keep settings input cards and their spacing. Give important notices a full-width treatment with a leading icon. Test an example that must stay unchanged before applying a broad fix.
- [ ] Compare sign-in, verification, recovery, invitation and error screens with the default sign-in screen. Match branding, heading hierarchy, alignment and form width. Check for accidental indentation and extra frames.

## 5. Review every reachable state

| State | What to exercise |
| --- | --- |
| Loading | Delay each request. Compare the skeleton with the loaded page, including row count, headings and control positions. Avoid generic loading paragraphs. |
| Empty | Stack icon, title and subtitle vertically. Add a fourth row with Create only when this person can create. For filtered results, offer a way to clear filters. |
| Invalid | Share validation rules across client and server. Explain the invalid value and mute and disable submission until valid. Test direct invalid requests too. |
| At the limit | Show usage against the ceiling. Block the action before a failed click. Offer an available upgrade, contact the owner or offer support as appropriate. |
| Failure or denied access | Preserve recoverable input, explain the next step and provide a working retry or safe return. Check expired links and lost permissions. |
| Success | Verify the saved result after reload, including counts, related lists, navigation and other affected accounts. |

## 6. Follow the rule into the code

- [ ] Give each business rule one owner. Use domain names consistently. Separate reusable definitions from scoped grants, such as app roles with distinct Test and Production assignments.
- [ ] Justify each table, column and abstraction with a concrete behavior or constraint. Consolidate repeated work such as scheduled jobs. Check that simplification still covers billing, access, history and recovery.
- [ ] Preserve established ID defaults, references and audit fields. Keep storage conventions behind the persistence boundary. Where public IDs are bare, test URLs, API responses, SDKs, CLI and tool inputs for redundant prefixes or encoding.
- [ ] Trace changes through every consumer, including background jobs, docs and old links. For removals, find alternate entry points and stale writes. Test existing bookmarks, pending invitations and integrations before cutover.
- [ ] Keep the implementation, schema and migration register aligned. Account for each legacy item with a destination and reason. Reconcile migrated data and isolate ambiguous permissions for review.
- [ ] Check provider capabilities against the exact operation needed. Confirm who can initiate it, under which account and how completion is observed. Track missing capabilities separately from work that can ship.

## 7. Prove the change

- [ ] Build a coverage list from actual routes and entry points, including dialogs and recovery screens. Cross each with applicable roles, data states, locales and screen sizes. Mark unreachable combinations with a reason.
- [ ] Seed a disposable database through the real application path. Include multiple workspaces for one app, different roles, empty and populated collections, and plans with and without upgrades.
- [ ] Reproduce the original interaction. Check related screens horizontally and business enforcement vertically. Inspect rendered states individually. A route visit alone says nothing about its loading state or visual quality.
- [ ] Run affected checks during development. Reuse valid results, remove duplicate visits and parallelize independent work. Keep required release checks. Measure fresh and reused runs separately.
- [ ] Record reviewed, changed, verified, blocked and remaining counts against a named inventory. Distinguish local verification, committed changes and live verification. Keep independently reviewable changes in separate commits when authorized.

### Worked review for a seat limit

A workspace shows ten occupied seats on a plan capped at one. First check the fixture, the plan, and which membership states count. Then try inviting and accepting at the boundary, including two simultaneous attempts for the last seat. Check the toolbar, member list, usage view and upgrade path as both owner and member. Call the API directly and inspect persisted memberships after reload. A corrected fixture can hide an enforcement bug. A server rejection can leave the user clicking an impossible action.

### Review record

| Task and role | Routes and states | Shared implementation | Server and data result | Evidence and gaps |
| --- | --- | --- | --- | --- |
| | | | | |

Record one row per distinct outcome. Include the build, viewport, locale, observed result and any untested cases. Before closing a broad correction, name one example that changed and one intentional exception that still works.
