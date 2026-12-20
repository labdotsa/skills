---
name: experience-engineering
description: Design, implement or audit a user journey across screens, roles, states and business rules. Use for platform redesigns, recurring UI drift, confusing workflows, layout shifts, inconsistent forms or actions, and fixes that must reach every affected surface. Covers web, native, desktop and developer tools. Skip isolated cosmetic edits, branding and internal changes with no user-facing effect.
metadata:
  author: labdotsa
  category: design
---

# Experience engineering

Describe one task in the user's words. Who acts, on what, in which context, and how will they know it worked? Start with the reported symptom and a working peer when available.

## Choose the mode

- **Design** the shortest useful path, its failure paths and acceptance cases. Mark unbuilt behavior as planned.
- **Audit** without changing the product. Reproduce the issue where possible. Record current and expected behavior, affected entry points, owning files or packages, evidence, proposed fix and retest. Distinguish observations from suspected causes.
- **Implement** at the shared owner. Migrate affected callers within scope. Preserve intentional differences and test one example that should remain unchanged.

## Apply six principles

1. **Justify every element.** What decision or action does it support? Could a default, existing control or simpler path do the job? Preserve safeguards and compatibility.
2. **Give each responsibility one owner.** Align navigation, language, data authority and permissions. Separate independent resources even when they appear together.
3. **Reuse complete interaction patterns.** Compare how siblings compose controls, own spacing and handle state. Shared imports alone prove little.
4. **Complete the workflow.** Follow prerequisites through configuration, actual use, management, recovery and retirement where applicable. Verify the next step after success.
5. **Design states and transitions.** Inspect what happens before content settles, while work is pending and when it fails.
6. **Verify in both directions.** Find every equivalent entry point horizontally. Trace each distinct behavior vertically to its effect and back to the user.

## Use only the relevant guidance

- Read [Structure](references/structure.md) for routes, hierarchy, shared layouts and resource boundaries.
- Read [Interactions](references/interactions.md) for repeated controls, forms, mutations, loading and recovery.
- Use [Verification](references/verification.md) to scope a review, test a change or report coverage. Use all three for platform-wide work.

Follow the product's approved examples, vocabulary and platform conventions. Adapt the examples to the task. Use specialist guidance for visual tokens, accessibility, domain modeling or framework mechanics when needed. No companion skill is required.

Respect the requested scope. Record adjacent findings separately. Keep changes independently reviewable and follow project checks. Commit, publish, migrate live data or deploy only when authorized.
