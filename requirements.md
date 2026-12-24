# COSMOSIS — requirements

## Goal and boundary

Create an editable, separate Webdev project that reproduces the user-authorized public COSMOSIS site. Preserve its visible pages, established visual language, copy, and observable interactions. Do not modify, take over, or publish the friend's original site. The new copy remains unpublished unless the user later asks otherwise.

## Pages and content

The main route `/` preserves the original long-form essay and navigation: Orientation, Reality & structure, Consciousness, The Bridge, Ethics & care, The Third Axis, and Coda. Maintain its distinctions between observations, models, definitions, and commitments; retain the uncertainty around subjective experience and the original sensitive context rather than silently reframing it.

The route `/frames/` preserves the Framework Literacy introduction, public frame library, comparison area, Self-Build, provisional mirror, built-frame view, Duel Mode, and reflection handoff. Preserve the original emblem, headings, copy, and links. Main-page chapter links and cross-navigation must reopen the same section or route.

## Observable interactions

- Main-page Index toggles the chapter navigation; chapter selection, scroll progress, and restrained reveal behavior remain functional.
- The library supports selecting no more than three frames, shows the current count, compares selected frames, and clears the comparison.
- Self-Build presents the eight published questions one at a time, supports back/continue navigation, then shows an editable provisional mirror for the visitor to correct before confirmation/build.
- A confirmed frame can be compared with library entries. Duel Mode offers the published reflective stances and keeps the conversation local to the current page session.
- Visitors can explicitly save JSON to their device, use the platform's share/clipboard handoff, or open their email client from the reflection form. No action sends answers to a site backend.
- Include keyboard-operable controls, visible focus, labelled form fields, responsive layouts, and reduced-motion support.

## Privacy and data

No login, application-authored analytics or tracking scripts, backend, database, automatic submission, or persistent answer storage. The Webdev site-analytics injection is disabled. The Manus badge remains visible to match the source; hiding it is membership-gated, and its scripts may include badge-level analytics, so platform-side analytics or other platform/CDN processing cannot be ruled out. Comparison selections, Self-Build answers, and Duel Mode text are held in memory for the active session. Any device download, operating-system share, clipboard copy, or mailto is initiated only when the visitor presses the corresponding control. Preserve the source's privacy statement while making no broader claim about hosting logs or external destinations chosen by a visitor.

## Constraints and acceptance

Use a static Vite build on the initialized Webdev project, with stable routes `/` and `/frames/`. Reuse the source site's local visual assets and exact public content where available. Exclude original Manus editor/analytics scripts and the starter's development logging collector. The finished build must pass TypeScript/build checks, serve both routes with HTTP 200, return valid `manus-routes.json`, and retain a private/unpublished state.

The public bundle is the fidelity boundary: hidden source files, unpublished content, and server-only behavior cannot be verified. If the public bundle lacks a user-visible frame entry or behavior, ask for the user's original material rather than guessing.
