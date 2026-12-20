# Interactions

## Share behavior across variants

Use the product's existing primitives. Put layout, focus, validation, pending states and feedback in the smallest shared component that owns them. Let callers supply data, constraints and meaningful variants. Check native controls and local overrides for drift.

- **Rows.** Lead with one useful identity cue and a fallback. Prioritize the identifying value over prose. Keep Copy next to its value. Align passive status, role and actions at the trailing edge. Reflow before hiding important content. Resolve references to authorized names. For activity, distinguish action, scope, actor, time and outcome.
- **Actions.** Match the row and its primary affordance. A chevron opens details or review, a pencil starts editing, and More offers distinct secondary actions. Keep Edit discoverable beside a menu. Prevent child actions from triggering the row. Use a specific danger action for destructive changes. Explain who loses what, recovery and remaining access. Protect the last owner.
- **Pickers.** Match related triggers, icon sizes and padding. Show the selected value, align the trigger opposite its label where space permits and mark selected options at the trailing edge for single and multiple selection.
- **Settings.** Use one card per independently saved value. Share title, subtitle, field, hint and footer across text, image, date and picker variants. Accept a validator without forking the card. Keep immutable variants recognizable, with a clear reason and inactive controls. Save dependent values together when partial updates would be invalid.

## Exercise each mutation

| Transition | Expected behavior |
| --- | --- |
| Open or switch records | Load the authoritative values before enabling edits. Prevent stale data or a failed read from becoming a blank overwrite. |
| Unchanged or reverted | Keep Save disabled. Compare normalized values with the loaded baseline. |
| Invalid | Explain the error at the field. Share validation across client and server. Reject invalid direct requests. |
| Valid change | Enable Save only for an authorized, meaningful change. Check each action's own permission. |
| Submit | Show pending feedback on the initiating action, such as a leading spinner. Bind the write to the original record and scope. Recheck authority at the write boundary, prevent duplicates and detect stale versions when edits can conflict. |
| Success | Announce once through the shared feedback channel, refresh affected views and reset the baseline from the saved result. Verify when the change takes effect. |
| Failure | Restore controls, preserve input and explain how to recover. Announce the failure and associate field errors with their inputs. Check the outcome before retrying an uncertain write. |

Apply pending and outcome behavior to every mutation, including shortcuts, menus and destructive actions. Prefer the product's shared toast for operation results where available. Keep field guidance accessible and avoid duplicate status messages.

## Check what happens between states

- Inspect first paint, initialization, slow responses and final content. Match skeleton geometry to the destination. Show navigation feedback immediately. Ignore late results from a previous context.
- Share state layout and spacing. Stack icon, title and explanation. Offer Create only when permitted, Clear filters for no matches and a working Retry for recoverable failures. Use distinct semantic cues for empty and error states and consistent secondary recovery actions. Never rely on color alone.
- Preserve the real failure. Distinguish missing, denied and temporarily unavailable. Test fallback pages before scripts start, unavailable search, retry behavior and environment-specific links.
- At a limit, show consumption and the ceiling. Prevent impossible actions and offer a real upgrade, owner or support path.
- Check hover, pointer, touch, keyboard, dismissal and focus return. Press Shift alone, then Tab. Avoid lingering accents, duplicate outlines and focus on unrelated containers. Keep keyboard focus visible.
