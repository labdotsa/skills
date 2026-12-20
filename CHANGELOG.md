# Changelog

Notable repository and skill changes are documented here.

## Unreleased

- Fixed the deployed browser check to distinguish the canonical Hoko analytics script from remote presentation assets. Failed requests still fail the check.

- Updated macOS and Linux directory screenshots for the 46th skill and the fifth Design entry. Renewed the scoped axe contrast review through 2027-01-18 after 4,240 measurements across 30 states passed.

- Added `experience-engineering` with guidance on page structure, shared interactions and end-to-end verification across platforms.

- Refresh screenshot baselines for the five-layer Functioning Prototype recipe and current related skills, separate Darwin and Linux captures, and pin CI to Ubuntu 24.04 without changing pixel thresholds.

- Renewed the scoped axe color-contrast adjudication through 2026-11-22 after fresh checks found no independent contrast failures across all 30 route and state scopes; measurement thresholds and human release-evidence requirements remain unchanged.

- Raised deterministic publication-backed Playwright server startup budget to 120 seconds after measuring a 42-second cold two-profile build, preventing valid CI builds from timing out during server launch.

- Integrated essential cross-platform HIG guidance and relevant UX references into `ux-ui-system-refactor`, `deconstruct`, `information-architecture`, `public-pages`, and `design-app-store-screenshots` while preserving each workflow's scope and evidence requirements.

- Added the stable `usability-audit` skill for heuristic reviews, state-bound findings, exact screenshot callouts, and retest conditions, with essential HIG guidance and a dependency-free annotation helper.

- Added the stable `design-system` skill for semantic tokens, component contracts, platform adaptations, and incremental system evolution, with HIG as essential guidance for every target.

- Extend `seo-engine` with separate Search Console Manual Actions and Security Issues checks, explicit missing-evidence and review states, and a semantic-structure handoff to optional `public-pages` guidance.

- Add `backlinks` with source-bounded audits, editorial prospecting, startup and directory launch planning, placement verification, outcome measurement, a researched 50-site candidate inventory, and a six-skill skills.sh comparison.

- Promote `security-audit` to the stable installable catalog after 20 behavioral cases, isolated repair trials, report-checker boundary tests, and independent QA; include portable fixtures and recorded evaluation limits.

- Harden the `security-audit` draft with reproducible isolated evaluation fixtures, source-bound reviewer provenance, complete final-review accounting, and explicit baseline/final-state requirements for verified repairs.
- Upgrade `seo-engine` with eight evidence-backed SEO and AI-citation workflows, comparable baselines, optional calibrated semantic review, a deterministic report-only portfolio helper, and portable source attribution.
- Add the incubating `security-audit` draft with source-grounded threat models, bounded repository/path/diff and agent-package reviews, independent candidate and final-record validation, explicit execution limits, and a workflow for independent security-fix verification.
- Rename `user-interface-refactor` to `ux-ui-system-refactor` to reflect its behavior-preserving UX/UI system scope, including source-grounded design-thinking primitive contracts, design-system-aware corrections, responsive and localization stress testing, deterministic contrast checks, and adversarial activation evals.
- Add the `issuer` skill for compiling all accepted product artifacts, specifications, and findings into complete, validated AFK issue graphs, with deterministic local Markdown contracts, stable numeric IDs, dependency checks, HITL separation, idempotent tracker publication, completion-ledger reconciliation, and Orchestrator-compatible output.
- Add the `validate-prototype` skill and a fifth Validate layer to the Functioning Prototype recipe. Validation now requires repository-native Playwright or the built-in browser, uses focused risk-triggered coverage, diagnoses browser-observed states through targeted source tracing, emits one bounded report, and supports evidence-backed retesting without silently expanding into implementation or whole-codebase audit work.
- Added one-command bulk installation to every Recipe page, preferring an optional skills.sh Pack while retaining a generated repository-grouped fallback and excluding built-in tools that require no installation.
- Added the `public-pages` skill for the complete evidence-driven lifecycle of public website pages, with integrated creation, implementation, release, audit, prioritization, improvement, and ongoing operations.
- Added the `design-app-store-screenshots` skill for evidence-backed screenshot strategy, copy, visual direction, auditing, localization, and controlled App Store or Google Play experimentation, with explicit handoff to `submit-mobile-app-stores` for specification validation, packaging, upload, review, and release.
- Refined `client-brief` with a context-efficient existing-product checkpoint and structured handoff to a separate product diagnosis when product performance is material to the engagement.
- Added the `product-diagnosis` skill for defining outcome gaps, locating behavioral breakdowns, comparing causal hypotheses, and selecting evidence-backed investigations or interventions for existing products.
- Generate a unique, catalog-backed 1200 × 630 social thumbnail for every Skill, Recipe, and directory route, and publish complete Open Graph and Twitter image metadata.
- Align generated thumbnails with the LAB identity system: exact Research, Design, Development, Marketing, and shared LAB backgrounds; the flask mark; and IBM Plex description typography.
- Added the `client-brief` skill for resolving client identity, researching public evidence, interpreting request context and positioning, and producing a sourced pre-engagement brief with prioritized discovery questions and explicit confidence statuses.
- Integrated canonical Discovery Site navigation with the Hoko `OTa83BOY` attribution link, preserving campaign parameters across route-aware page tracking without exposing a private API key or polluting preview publications.
- Isolated Lighthouse route groups in fresh Chromium processes and preserved incomplete reports with runtime diagnostics, preventing long-lived DevTools session corruption from masking otherwise valid release evidence.
- Added the `submit-mobile-app-stores` skill with an evidence-backed submission dossier, exhaustive App Store/TestFlight/Google Play requirements, Fastlane and browser execution routes, approval gates, runtime requirement checks, and a structural dossier validator.
- Added the stable `hoko` skill for end-to-end link attribution, campaign routing, QR distribution, conversion tracking, analytics, API/MCP integration, and team governance, including a verified embedded-click implementation playbook with framework-neutral and SvelteKit examples.
- Renamed `product-opportunity-recipe` to `evaluate-product-opportunity` so the orchestration skill communicates its user-facing outcome more directly.
- Added the `architect-modular-monorepo` skill with evidence-driven app/package classification, layered kernel and transport rules, auth/context/loading patterns, Portless local topology, Netlify deployment matrices, and operational workflow guardrails.
- Added the stable `database-design` skill, distilled from an end-to-end multi-tenant Postgres/analytics audit with normalization, computation placement, tenant integrity, query-plan evidence, event lifecycle, and migration guidance.
- Expanded `database-design` with tagged-ID strategy, shared identity roots, role-table normalization, polymorphic-reference boundaries, and composite role constraints.
- Added the stable `prefixed-ulid-ids` skill with strict tagged-ID contracts, role-aware relationship patterns, ORM/database validation, and migration playbooks.
- Upgraded `pricing-research` with a reproducible Van Westendorp analyzer for JSON/CSV/TSV responses, explicit range conventions, response diagnostics, seeded bootstrap intervals, execution references, and a Pricing Evidence Report template.
- Added the 23-skill product-opportunity collection and its evidence-gated orchestration guide to the stable public catalog.
- Calibrated the Lighthouse TBT regression ceiling to the measured SvelteKit detail-page baseline while preserving the 200 ms optimization target and every performance-score/LCP/CLS gate, and upgraded validation to SHA-pinned Node 24 actions.
- Replaced the page-wide 180 ms theme interpolation with one atomic, transition-suppressed light/dark swap so text, icons, controls, borders, and surfaces reach their final accessible colors together while normal interaction motion remains intact.
- Added a read-only GitHub Pages availability gate so organization-disabled Pages is reported as an intentional skipped backup deployment instead of failing every master workflow, while unexpected API failures remain blocking.
- Recalibrated the pre-revamp JavaScript and request budgets to the measured component-based SvelteKit application (120 KiB gzip, 375 KiB raw, 30 requests) while retaining the 500 KiB cold-transfer ceiling and all third-party/runtime-fetch prohibitions.
- Made the Lighthouse release gate respect publication intent: canonical indexable routes retain the 0.90 SEO minimum, while intentional `noindex` backup routes and the non-indexable 404 still enforce every performance, accessibility, best-practice, LCP, CLS, and TBT threshold without treating their expected Lighthouse SEO score as a failure.
- Isolated sequential publication-profile builds by clearing SvelteKit's disposable generated workspace before each build, preventing canonical and project-base route graphs from leaking into one another in release workflows.
- Split deterministic CI validation from the named human release-evidence ledger, so GitHub workflows run every automatable gate without fabricating keyboard, zoom, forced-colors, VoiceOver, or NVDA attestations; the complete `npm run validate` release command still requires both.
- Aligned deployed browser smoke with the site's intentional two-state theme contract by verifying the light default first paint instead of obsolete system-dark inheritance.
- Replaced Netlify's colliding physical Recipe `.html` aliases with permanent redirects to their clean SvelteKit routes, while retaining physical aliases in local canonical and GitHub Pages artifacts.
- Separated Netlify artifact verification from route verification: immutable bytes are checked at physical manifest paths while the browser smoke journey independently proves clean SvelteKit routes and compatibility navigation.
- Disabled Netlify's pretty-URL rewriting so canonical trailing-slash SvelteKit directories cannot be redirected onto legacy `.html` compatibility aliases with different publication bytes.
- Disabled Netlify post-processing so provider-side HTML rewriting cannot change SvelteKit's validated bytes after the immutable publication manifest is generated.
- Normalized deployed Content-Type casing and optional Cache-Control directive whitespace in Netlify smoke verification without weakening the required media types or cache directives.
- Scoped `.nojekyll` to GitHub Pages publication profiles so Netlify's canonical manifest contains only resources that its platform can serve and verify byte-for-byte.
- Declared the canonical publication manifest's UTF-8 JSON response contract explicitly in Netlify headers so deployed smoke verification observes the same media type as the generated artifact.
- Split Netlify's deterministic production preflight from the Playwright-equipped GitHub release gate, retaining repository, catalog, dependency, type, unit, and static-publication validation without requiring browser downloads or non-automatable human evidence in the provider build image.
- Replaced horizontal scrolling in compact Recipe requirement commands with one-line ellipsis truncation while preserving complete command text for copying, accessibility, and hover disclosure.
- Removed organization and collection labels from detail-page eyebrows so the single breadcrumb owns navigation while the eyebrow communicates only content classification.
- Extended the collapsed Package contents mask across several rows so long file inventories fade gradually into the owning page surface instead of ending abruptly.
- Split visible and structured detail breadcrumbs into the explicit `LAB → Skills/Recipes → detail` hierarchy, and aligned collection/detail hero eyebrows to the same taxonomy.
- Aligned Skill contents navigation with Recipe navigation: sticky page-owned positioning, source heading hierarchy, contextual descendant expansion, no independent scrollbar, and collapsed-state filtering to headings actually visible in the instruction excerpt.
- Removed resting fills from mobile Sidebar navigation rows, added page-branded hover/focus feedback, constrained the sheet, and corrected the shared Sidebar separator width so the content genuinely fits without horizontal overflow.
- Replaced the fixed-width Skill package table with a responsive ordered file list whose full rows link to GitHub source in a new tab, eliminating narrow-screen overflow while preserving file order and metadata.
- Replaced horizontal scrolling inside narrow hero installation commands with a one-line ellipsis clamp while preserving the complete command for copying, accessibility, and hover disclosure.
- Added a responsive, sticky contents rail to every Skill detail page by sharing the Recipe navigation behavior, including current-section tracking, keyboard focus, deep links, and automatic expansion of collapsed instructions.
- Sized hero installation commands to their intrinsic single-line content width while retaining a viewport-safe maximum width and local horizontal overflow for long commands.
- Rebuilt the production footer lockup around equal 48px mark and label boxes, shared center alignment, and corrected internal wordmark optics instead of unequal image padding.
- Moved hero command corner ownership to the outer panel, leaving its inner single-line code grid square and cleanly clipped at the shared perimeter.
- Aligned the compact LAB lockup with equal 32px mark and label boxes on one shared centered axis.
- Replaced the collapsed-content color overlay with a surface-revealing mask so fades remain seamless across page brands and themes.
- Removed the visible language/title segment from hero installation commands, leaving one uninterrupted single-line command and full-cell copy action while retaining the accessible installation group label.
- Centered the LAB mark, wordmark label, navigation text, appearance icon, and active navigation rule on one shared header axis without letting inline baselines or underline borders shift their visible content.
- Expanded every single-line command copy action to fill its complete trailing cell, so hover, focus, and click feedback cover the entire control instead of a smaller inset icon box.
- Matched the footer LAB lockup to lab.sa's production geometry and typography: the same 32 px flask, 8 px gap, 48 px Maax Unicase label, tracking, weight, line height, vertical padding, and opacity interaction.
- Matched primary Button borders to their background in resting, hover, focus, active, expanded, themed, and disabled states so filled CTAs retain the same box height without exposing a separate outline.
- Centered the desktop Skills, Recipes, and appearance controls on one header axis and removed the divider before the appearance toggle.
- Made the footer pillar strip proportional to the current published Skill catalog, deriving Research, Design, Development, and Marketing widths during every prerendered build instead of maintaining a fixed color list.
- Reworked the Discovery Site footer around the applicable lab.sa pattern: compact brand copy, theme-aware surfaces, dedicated Discover and LAB service columns, and one quiet legal row without unrelated corporate controls.
- Standardized detail breadcrumbs as `> Subject > Sub-subject` through one shared shadcn-svelte composition.
- Completed a codebase-wide theme-motion audit: every color-aware component now uses the shared 180ms token, and an explicit transition lifecycle overrides local timings only while light/dark mode is changing.
- Standardized light/dark theme interpolation across the complete shell—including Recipe requirement tables, command cells, borders, icons, and buttons—on one reduced-motion-safe duration and easing contract.
- Collapsed every hero installation panel into one shared single-line row containing its label, command, prompt, and copy action, with local overflow for long commands.
- Removed the repeated Shell/Codex leading labels and detached copy boxes from Recipe installation cells, leaving one uninterrupted inline-code surface with a direct borderless copy action.
- Wrapped long lines in every multiline Text and Shell fence while preserving explicit line breaks, indentation, language headers, and copy actions.
- Promoted Recipe installation commands to fill their complete Install or Use cells, removing nested padding, radii, borders, and shadows while retaining shared language and copy controls.
- Promoted the directory search input to its full toolbar cell, removing the nested padded field while preserving keyboard focus, shortcuts, live counts, and responsive stacking.
- Refined Recipe requirements into a lighter interactive install matrix with compact inline language headers, quiet numbered markers, row-level brand hover feedback, and smaller copy controls.
- Matched the footer to LAB's live product-innovation slogan and stacked every Work with LAB service in one vertical list.
- Completed the parent-owned Related Content surface with one rounded perimeter, clipped hover states, and sibling-only dividers around fully borderless rows.
- Unified each page's navigation, links, focus treatment, selection, and code surfaces under its owning LAB brand color; standardized single- and multiline code panels on shared headers and muted branded backgrounds.
- Tightened the LAB footer into a balanced twelve-column desktop grid, reduced excess vertical space, and removed the duplicated service-name strap from its legal row.
- Moved directory and related-row separators to their parent lists so the final record no longer doubles the enclosing surface's bottom border.
- Standardized every Recipe record on LAB indigo and changed directory rails to slide in horizontally from the leading edge instead of growing vertically from their center.
- Constrained every hero to one responsive three-track contract: all content occupies the leading two tracks, the trailing track remains intentional desktop whitespace, and the grid collapses to one track below `lg`; consolidated collection and Skill installation lines onto one shared component.
- Matched the page atmosphere to lab.sa's full-viewport linear gradient geometry and 6.7% LAB color strength, while retaining category-specific page accents.
- Unified the Skills index, Recipe index, Skill detail, and Recipe detail heroes on one invariant responsive anatomy: optional prelude, eyebrow, controlled title measure, and a shared description/actions/supplemental grid.
- Replaced the permanent hero accent rail with a subtle page-level LAB gradient, added reduced-motion-safe directional transitions between Skills and Recipes, synchronized directory rail/background hover treatments to their pillar colors, introduced consistent footer breathing room, and restored pointer affordances for clickable controls.
- Refine the shared hero system with direct search-intent copy, LAB-style inline CTA placement, compact display scale, and synchronized visible and social metadata for the Skills and Recipe collections.
- Move the Recipe contents rail to the right side of the desktop reading layout while retaining its compact single-column placement on smaller screens.
- Corrected every Recipe prompt fence to truthful Text labeling and added a rendered-language regression guard limiting Recipe code panels to Text or Shell.
- Linked Recipe requirement names and sources directly to their references in new tabs, removed the redundant Reference column, and restored compact responsive cards below the desktop table breakpoint.
- Matched the Discovery Site header to LAB's production identity with its standalone flask mark, local Maax Unicase display typography, IBM Plex Sans Arabic body typography, a far-edge mobile trigger, and a real shadcn-svelte Sidebar navigation composition.
- Unified home, Skill, Recipe-index, and Recipe-detail heroes on one LAB editorial composition; replaced Recipe handoff boxes with blockquotes, condensed Recipe requirements into a table, simplified Recipe metadata, and completed rounded directory and package borders.
- Realigned the SvelteKit Discovery Site with the approved LAB prototype: a Skills-first directory with Recipes in global navigation, a two-state icon theme toggle, compact package-content tables, and a LAB-branded editorial shell and footer.
- Enforced the atomic cutover boundary by removing tracked `site/` output, ignoring all regenerated publication bytes, and validating both the sole npm lockfile and generated-output policy.
- Added the single-source GitHub Pages backup workflow with project/root profile selection, least-required deployment permissions, exact-byte artifacts including `.nojekyll`, normalized canonical comparison, immutable run records, and shared deployed HTTP/browser smoke evidence.
- Added the single-source Netlify publication path: locked supported tooling, context-bound canonical/preview profiles, validated staging-to-`site/` materialization, immutable and machine-response headers, provenance records, and deployed HTTP/browser smoke evidence.
- Added the cross-profile publication quality gate: exhaustive static HTML checks, shadcn component contracts, WCAG axe scans, browser resilience and reflow coverage, pinned visual baselines, transfer budgets, three-run Lighthouse evidence, and explicit human/field evidence records.
- Published canonical LLM-readable discovery from the same immutable Catalog snapshot as HTML: curated `llms.txt`, exact-byte Markdown and license mirrors, deterministic schema-v2 catalogs, canonical detail alternates, permissive audited crawler policy, cross-surface digest/identity/safety validation, and HTML-only backup profiles.
- Published complete canonical SEO surfaces from one typed model: unique prerendered metadata, canonical/social tags, truthful JSON-LD, clean sitemap and root robots output, noindex backup profiles, exhaustive static crawl validation, and separate lab-TBT/field-INP measurement semantics.
- Shipped complete prerendered Recipe reading pages from the shared typed Recipe model, including phase/step contents, sticky indices, handoffs, skill installation references, prompt copying, accessible hash navigation, a physical `/recipe.html` compatibility page, and canonical/GitHub Pages quality parity.
- Shipped the complete prerendered Recipe discovery index at `/recipes/` with a physical `/recipes.html` compatibility page, searchable phase summaries, shared home/index filtering components, accessible no-JavaScript navigation, and canonical/Pages-project visual parity.
- Shipped complete prerendered Skill reading pages with typed installation, source, rich-instruction, package, and related-content components; progressive overflow disclosures; resilient clipboard feedback; axe and visual regression coverage; and browser-verified canonical/Pages-project parity.
- Shipped the prerendered SvelteKit discovery directory with one shared Skill/Recipe workbench, local query/category filtering, progressive no-JavaScript navigation, accessible keyboard controls, base-aware detail links, and responsive LAB rows.
- Replaced the ad hoc catalog parser with one exact-byte, strict YAML/Zod, GFM-to-typed-rich-content Catalog snapshot shared by SvelteKit loaders and deterministic v2/publication projections.
- Established the source-exclusive SvelteKit 5 application foundation with Tailwind CSS v4, locally owned shadcn-svelte primitives, concrete Lucide icons, reusable `ui → shared → site` components, a storage-safe theme controller, local LAB assets, a real prerendered 404, and canonical/GitHub Pages publication profiles from one route graph.
- Published and audited the dependency-aware SvelteKit implementation graph as native GitHub sub-issues, and reconciled stale downstream ticket ownership in the hosting and design-system contracts.
- Defined the WCAG 2.2 AA, keyboard and screen-reader, reduced-motion, theme, responsive/reflow, no-JavaScript, component-behavior, asset, transfer-budget, Core Web Vitals, cross-browser, visual-regression, and exception gates for the SvelteKit cutover.
- Accepted an atomic SvelteKit cutover: isolate migration work behind a one-source boundary, squash the complete replacement into one reviewed commit, move generated `site/` to CI/provider artifacts, and preserve a checksummed tagged legacy rollback release.
- Accepted the existing functioning Discovery Site as the representative prototype for a complete SvelteKit revamp, eliminating a separate throwaway UI while preserving the approved product experience and parity evidence.
- Accepted the three-layer LAB component system: locally owned shadcn-svelte primitives, product-neutral shared compositions, product-aware feature components under `site/`, thin routes, typed Svelte 5 APIs, and explicit reuse and update rules.
- Defined the portable static-hosting contract: one SvelteKit route graph, validated publication profiles, complete prerendering, base-aware URLs, exact legacy aliases, and a real static 404 for Netlify and GitHub Pages.
- Defined the single-read shared content pipeline, typed Skill/Recipe model, component-rendered rich-content boundary, deterministic publication graph, and vertical implementation gates.
- Defined canonical LLM discovery, Markdown, catalog identity, license, crawler-access, and validation contracts without introducing a second content source or treating `llms.txt` as a standard.
- Defined the Discovery Site technical SEO and measurement contract, including crawl and canonical invariants, page-intent metadata, structured data, internal linking, Core Web Vitals, analytics, and regression gates.
- Accepted the single-source SvelteKit boundary and canonical URL policy: Netlify owns `skills.lab.sa`, GitHub Pages remains a non-indexable backup, and clean Recipe routes retain generated `.html` aliases.
- Added a reproducible Discovery Site parity harness covering public output contracts, browser interactions, desktop and mobile captures, and CI artifacts.
- Rebuilt the discovery site to match LAB's current product-innovation brand system across catalog, recipe, and skill-detail pages.
- Consolidated homepage discovery into a toggleable Skills/Recipes directory, restored the original command-led hero in LAB styling, and simplified skill pages around installation, source content, and related items.
- Refined detail pages with pillar gradients, vertical installation heroes, animated copy feedback, copyable Markdown blocks, collapsible instructions and package contents, device-aware light/dark theming, and side-entering directory hover states.
- Unified home, skill, and recipe pages on a full-width LAB frame; simplified the recipe into a vertical blockquote-led reading flow with non-repetitive navigation, stacked prompts, and copyable skill-install references.
- Standardized recipe steps on one LAB accent and one reusable code surface, with icon-only copy controls, readable step indices, and right-side page navigation.
- Replaced recipe skill-reference panels with the same compact LAB-striped install command used on skill detail pages, keeping source links separate and copy controls centered inside the command.
- Stabilized recipe phase and step layouts on one numbered editorial grid, with aligned headings and bodies, top-aligned indices, safer wrapping, and a compact narrow-screen rail.
- Unified command, prompt, and Markdown code panels on one background token, with darker light-mode borders and brighter dark-mode borders across panels and copy controls.
- Added an accessible recipe scrollspy so the contents aside highlights the section currently owning the reading viewport and stays synchronized with hash navigation.
- Matched every recipe phase index (`01`–`04`) to the step-index treatment, including the shared research accent, weight, line height, and responsive size.
- Refined recipe reading mechanics with centered icon-only copy controls, sticky step-number rails, full-bleed active navigation, theme-aware code borders and headers, and one consistent content-column inset for handoffs and closing sections.
- Presented every recipe phase handoff as the same padded, rounded notice surface used for step guidance.
- Moved recipe skill-source links onto the installation metadata row, right-aligned above the full-width command with a compact narrow-screen label.
- Standardized every copy glyph on one 18 px box across single-line commands, multi-line code headers, and their loading and success states.
- Moved the AFK/HITL classification notice from the opening conversation rule to Planning step 3.1, where tickets are first classified for implementation.
- Placed package contents before related recommendations on skill pages, sized hero installation commands to their content with responsive width limits, and unified copy-control footprints across command and code headers.
- Fixed folded YAML frontmatter parsing so recipe descriptions render as their full text in discovery cards.
- Establish the initial public repository structure.
- Publish the initial skill collection: `build-product-artifacts`, `copywriting`, `deconstruct`, `information-architecture`, `seo-engine`, and `tailwind`.
- Add a searchable, filterable GitHub Pages discovery site generated from stable skill metadata.
- Redesign the discovery site as a dense, categorized skill index with install commands, deep links, and responsive detail views.
- Rebuild the catalog and discovery data automatically before every GitHub Pages deployment.
- Refine the discovery experience into a more compact, file-oriented index with the catalog visible above the fold.
- Embed generated skill data directly in `site/index.html` and commit refreshed catalog artifacts after pushes to `main`.
- Consolidate the three Tailwind entries into one `tailwind` skill with v4, responsive-layout, and localizable-layout references.
- Rebuild the discovery site as a LABs working library with a searchable catalog, persistent protocol sheet, package maps, keyboard navigation, and mobile detail views.
- Separate editable website source from generated Pages output, version the catalog data contract, add direct package-file links, and test the catalog model and generated site.
- Redirect direct filesystem previews of the editable website template to the generated catalog.
- Replace the compact split-pane catalog with spacious linked rows and generate a dedicated, source-connected detail page for every public skill.
- Add the first LABs Recipe: the four-conversation Foundation, Visuals, Planning, and Implementation path from idea to functioning prototype, with durable handoffs, mixed-source skills, copyable prompts, and a final delivery gate.
- Apply the LABs offset shadow consistently across top-level cards and render each skill's Markdown instructions directly on its detail page.
- Add a searchable Recipes index, generated directly from `recipes/*/RECIPE.md`, with full-row links to individual delivery playbooks.
- Add a persistent System, Light, and Dark appearance control across every discovery and detail page.
- Reimagine the discovery site in LAB's monochrome product language with a flask identity, editorial typography, reagent-lime interaction states, softer panels, and a responsive recipe timeline.
