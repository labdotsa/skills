# Structure

## Decide what deserves a home

| Need | Prefer |
| --- | --- |
| Independent resource with its own lifecycle or shareable destination | Route, screen or command |
| Related views under one owner | Tabs, linkable when useful |
| Small edit or focused review | Dialog or native sheet |
| Occasional action on one record | Row menu |
| Independently saved setting | Settings card |
| Create or manage a collection | Collection toolbar |
| Change context across destinations | Persistent context selector |
| Select a value within a task | Picker |
| Confirm a consequential action | One specific confirmation |

Ask what disappears if you remove a control. Drop duplicate links beside the same tab, internal metadata that changes no decision and unnecessary intermediate steps. Keep useful shortcuts, independent consent and required approval. A publishing step earns its place when saving and releasing have distinct consequences.

## Walk the whole task

Start with empty and populated accounts. Can the person discover prerequisites, reuse existing resources, configure the result, apply it and see its effect? Can they correct or retire it? After creating a role, find its permissions, assign it and verify the resulting access. When building a plan, let people select existing features and explain how to create missing ones.

Group states of one resource, such as invited and active members. Separate resources with independent identities, actions or permissions. Follow that distinction through routes, APIs, storage and clients. Distinguish visibility from control, definitions from grants, actor from subject and editable values from immutable history.

## Compare sibling destinations

Use the approved peer as a starting point. Compare both rendered behavior and the parent structure.

- **Shell.** Keep context, sidebar, breadcrumb order, URL, title and back destination consistent. Use one public name per concept. Preserve old links when flattening routes. Carry persistent context through links and reloads. Clear spent return targets. Handle one, many, missing and inaccessible selections.
- **Header.** Give the page one title. Place its subtitle, tabs and page controls together. Keep frequently used controls reachable while scrolling. Remove repeated headings, stray badges and duplicate selectors. Keep context visible wherever it changes the meaning of actions.
- **Main.** Give a shared container ownership of tabs, toolbar, results and their gaps where applicable. Inspect wrappers, forms, margins, overflow and scroll boundaries. Compare loaded, empty, error and loading layouts. Identical toolbars inside different parents can still move apart during initialization.

For comparable records, prefer rows. Use columns for comparison and folders for hierarchy. A typical wide toolbar orders Filter, Sort, page size, Previous, Next, flexible space, Search and Create. On narrow screens, group paging with the filters and give Search and Create a second line. Omit inapplicable actions.

Keep meaningful groups and settings card padding. Remove redundant nested frames. Give important notices enough width and a clear leading cue. Compare sign-in, recovery, invitation and error screens against the same hierarchy and alignment.
