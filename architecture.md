# COSMOSIS — architecture and design

## Project fit

This is a separate, private copy of the user-authorized public COSMOSIS site. The original site remains untouched. The source is a static public website with two visible routes; the rebuild will use the current Vite project as a static, multi-page frontend, retaining editable HTML, CSS, and TypeScript rather than serving the source's minified bundles as the implementation.

## Design

**Design movement:** Cosmic editorial field guide: a quiet, dark reading environment that combines literary typography with precise scientific labels and restrained orbital motifs.

**Core principles:** Keep claims inspectable; distinguish observation, model, definition, and commitment; give long-form text room to breathe; make every interaction provisional and user-controlled.

**Color philosophy:** Near-black surfaces (#07070a and related charcoal tones) create a low-glare night-sky field. Warm antique gold (#d9b56d) carries emphasis and navigational focus; muted violet (#8d6bd1) marks reflective/modeling passages; silver-gray and soft white carry reading text. The colors remain accents, not decorative noise.

**Layout paradigm:** A long editorial essay with a sticky chapter rail and reading column on the main page; the Framework Literacy route uses a broad introduction, browsable library, comparative panels, and a staged self-reflection flow. Keep the source's asymmetry and generous spacing rather than converting it into a generic dashboard.

**Signature elements:** A small orbital wordmark and thin orbit lines; numbered chapter labels with a progress rail; gold quotation treatments and subtle violet ambient glows. Reuse the existing Build Thyself emblem rather than generating a substitute.

**Interaction philosophy:** Slow, explicit transitions. Comparison is capped at three frames. Self-Build prompts are asked sequentially without leading; the resulting mirror is provisional, editable, and only confirmed by the visitor. User entries stay in page memory unless the visitor deliberately exports or shares them.

**Animation:** Preserve the source's restrained reveal and active-section behavior, with smooth anchor navigation and no motion that blocks reading. Respect `prefers-reduced-motion` and keep essential content visible without animation.

**Typography system:** Manrope for body/UI, Newsreader for literary emphasis, and DM Mono for small labels and indexes. Use the source hierarchy: expressive serif display/emphasis, sans-serif explanatory copy, monospaced metadata.

**Brand essence:** A revisable orientation for people examining how reality, consciousness, agency, care, and future choice fit together; distinct because it marks what is observed, modeled, defined, and chosen instead of presenting one closed creed. Personality: candid, curious, careful.

**Brand voice:** Direct, reflective, and willing to name uncertainty. Example lines: “Reality constrains the model. Correction keeps it alive.” “A Frame is not an opinion. It is what you see through.”

**Wordmark & logo:** Preserve the COSMOSIS wordmark, the small orbital mark, and the existing Build Thyself emblem in the same prominent placements.

**Signature brand color:** Antique gold `#d9b56d`, used sparingly for focus, action, and emphasis.

## Runtime and structure

- Static Vite build on the initialized Webdev project; no application server, database, authentication, account, or LLM is needed.
- Stable pages: `/` and `/frames/`, plus the main page's existing section anchors.
- Editable source: `client/index.html` and `client/frames/index.html` for page content; `client/src/index.css` and a frames-specific stylesheet for visual styling; TypeScript modules for navigation, comparison, Self-Build, Duel Mode, exports, and reflection handoff.
- The route manifest will enumerate `/` and `/frames/`; Vite's multi-page build will preserve both on refresh.
- Use the supplied emblem, and keep the visual assets local. Prefer self-hosted versions of the reference fonts so a page visit does not require a third-party font request.
- Remove the starter's development-only browser log collector and platform-config injection from this independent site. Do not copy the original Manus editor or analytics scripts.
- No answers, comparisons, or reflection responses are transmitted or automatically persisted. Optional file save, OS share/clipboard, and email-app handoffs require an explicit visitor action and are clearly distinct from site storage.

## Fidelity boundary

Reproduce the public rendering and observable client-side interactions. Public bundles can reveal visible copy and bundled logic, but cannot establish unpublished or server-only behavior. Do not claim transfer of the friend's original source project or its hidden settings.