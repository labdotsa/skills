---
name: experience-engineering
description: Design, implement, or audit platform journeys across screens, roles, states, and underlying business rules. Use when building or simplifying a product flow, unifying repeated interactions, or fixing a UX issue everywhere it occurs across web, native, desktop, API, SDK, or CLI surfaces. Skip isolated styling, brand exploration, and backend work with no user-facing contract change.
metadata:
  author: labdotsa
  category: design
---

# Experience engineering

Start with a concrete task. Name the actor, what they control, the decision they need to make, the expected result and how they return. Ask what could disappear without losing a capability. Remove needless choices before polishing the controls.

Use the relevant sections of the [platform checklist](references/checklist.md) for every journey. For a whole-platform review, use all seven sections and the [coverage procedure](references/coverage.md). Read the coverage procedure whenever a correction must apply everywhere, crosses interfaces or changes persisted behavior.

## Set the scope

- For a new flow, sketch the shortest path and its failure paths. Specify ownership, shared controls and acceptance cases before implementation. Mark unbuilt behavior as planned.
- For an audit, reproduce the issue where possible. Report the user consequence, cause, affected surfaces and retest. Keep the product unchanged.
- For implementation, inspect the current stack, domain language, approved references and working examples. Fix the shared cause and migrate affected callers within scope. Preserve unrelated work. Separate optional redesigns from the requested change.

Use the product's own nouns. A workspace might be a household, repository or local project. Skip concepts the product lacks. Preserve explicit user choices and platform conventions. Treat a later clarification as a refinement of the original rule. Capture both a failing case and an intentional exception.

## Work in two directions

1. **Horizontally**, inventory the same task and interaction across entry points. Search by purpose, labels, actions, native controls, wrappers and duplicate code. Include alternate roles and rarely visited states. A shared import can still have conflicting overrides.
2. **Vertically**, follow each distinct action through its public inputs, validation, authority, business rule, write or side effect, readback and visible result. Include direct callers that bypass the screen. For a local interaction, follow event, state, rendering, focus and dismissal. Stop where the actual behavior ends.
3. **Join the results.** Map each surface to the rule it invokes. Distinguish accidental duplication from legitimate differences in permissions, environment or platform. Resolve contradictions at the owner and retest the original symptom plus siblings and exceptions.

## Choose the smallest useful interaction

- Give each task one obvious home. Offer shortcuts to that destination. Keep context through switching, back navigation, refresh and recovery. Prefer direct editing for a small change and a dedicated destination for substantial or shareable work.
- Keep repeated actions predictable. Use one shared implementation per compatible platform and a common behavioral contract across platforms. Share tokens, validation and domain rules at the appropriate layer. Avoid abstractions that require every caller to override the defaults.
- Show useful data and the next available action. Distinguish unavailable, exhausted, empty, loading and failed states. Explain consequences before irreversible actions. Preserve accessibility, required consent and meaningful safeguards.
- When a design exposes an implementation detail, ask whether the user can make a meaningful decision. Derive defaults where safe. Check compatibility before removing any existing capability.

## Finish with evidence

Exercise the relevant checklist cases on the resulting build. For broad work, track the inventory as you go. Report what changed, how the original task now works, what was verified and what remains unobserved. Give counts against explicit totals. Distinguish discovery, implementation, local verification and live verification. Never infer complete coverage from representative screenshots or a passing suite.

Keep changes independently reviewable. Follow the project's checks. Commit, publish, migrate live data or deploy only within authorization.
