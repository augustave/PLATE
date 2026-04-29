# PLATE Agent Instructions

## Knowledge Vault

Path: `/Users/taoconrad/Documents/Obsidian Vault`

When saving any output, research, or generated note to the vault, write to `00 - Inbox/` with filename `YYYY-MM-DD_CDX_title.md` and frontmatter:

```yaml
---
date: YYYY-MM-DD
source: codex
tags: [inbox]
---
```

See `/Users/taoconrad/Documents/Obsidian Vault/VAULT_MAP.md` for the full folder structure and project index.

## PLATE UI Surfaces

- `tectonics.html`, `tectonics.css`, and `tectonics.js` are the active new UI direction.
- `plate-data.js` is the structured local demo data source for Chronological Tectonics.
- The local simulation engine is implemented in `tectonics.js` and is driven by `agents` and `processMachine` data in `plate-data.js`.
- `index.html`, `styles.css`, and `script.js` are the earlier dark Surge War Room prototype and should not be used as the visual baseline unless explicitly requested.
- The project is static HTML, CSS, and vanilla JavaScript. There is no bundler, framework, component compiler, package manager, Tailwind, React, Vue, or build step.
- New UI work should preserve local file loading via `file://` and must not require a server unless explicitly requested.

## Chronological Tectonics Design System

Use this system for all new PLATE UI work unless the user explicitly asks for a different direction.

### Visual Thesis

- PLATE is an aerospace tooling release chronograph: tooling evidence is organized as flat chronological strata.
- The X-axis is time. Evidence, blockers, CoVe claims, release gates, and recovery actions appear as horizontal blocks snapped to timeline intervals.
- The Y-axis is tooling taxonomy. Each lane represents a tooling package or release artifact such as assembly jig, transport fixture, robot EOAT, inspection nest, certification record, or maintenance plan.
- The UI should feel like a printed exhibition chart or engineering archive, not a glassy dashboard.

### Core Geometry Rules

- IMPORTANT: All UI geometry is flat, rectangular, and orthogonal.
- IMPORTANT: Border radius is `0` for all Chronological Tectonics UI elements.
- IMPORTANT: Do not use shadows, glow effects, blur, glassmorphism, gradients, 3D effects, or layered transparency.
- Use 1px structural rules for dividers, grid lines, timeline intervals, and lane separation.
- Blocks may bleed past the right edge of the viewport to imply an ongoing timeline.
- Prefer long horizontal blocks, compressed barcode-like clusters, and large negative space over cards.

### Color Tokens

Chronological Tectonics tokens are defined in `tectonics.css` under `:root`:

```css
--substrate: #ecebe8;
--rule: #a1a1a1;
--black: #0d0d0d;
--cobalt: #1a428a;
--crimson: #cb2a2a;
--ochre: #c48c31;
--paper-dark: #d9d7d1;
--soft-ink: #5b5a56;
```

- IMPORTANT: Do not hardcode new colors inside components. Add named tokens to `:root` first.
- The warm museum substrate must dominate the page.
- Use color only as data encoding inside bounded rectangles or categorical structural elements.
- Use `--cobalt` for verified/releaseable evidence, `--crimson` for blocked evidence, `--ochre` for at-risk or active run states, and `--black` for hard gates or absolute labels.
- Do not use neon cyan, glowing teal, synthetic green, hot pink, or high-saturation digital colors.

### Typography Rules

- Use the existing stack in `tectonics.css`: Helvetica/Arial plus Japanese Gothic fallbacks.
- Use massive uppercase taxonomic text as background or primary hierarchy.
- Use small uppercase micro-labels for indexes, metrics, axis labels, and metadata.
- Keep letter spacing at `0` for large headings unless implementing micro labels, where `0.08em` is allowed.
- Do not use decorative, rounded, script, serif-display, or sci-fi type treatments.
- Use vertical text only for ghost taxonomy or structural labeling; keep interactive content horizontally readable.

### Layout Patterns

- Primary layout should preserve:
  - Header index block
  - Phase/control band
  - Left lane taxonomy
  - Horizontally scrollable timeline canvas
  - Bottom detail register
- Lists should become lanes or horizontal block sequences, not cards.
- Inspector/details should be register-like panels attached to a structural rule, not floating modals.
- Avoid nested cards. If information needs grouping, use lane rows, structural columns, or bounded blocks.

### Interaction Rules

- Primary interaction is horizontal panning/scrubbing through time.
- Vertical wheel input may be translated into horizontal timeline movement.
- Hovering or selecting a block may isolate the row and show a 1px perpendicular guide line.
- Interaction should invert, isolate, or dim using flat fills. Do not scale, glow, bounce, or cast shadows.
- Motion should be linear, mechanical, and plotter-like. Avoid spring easing.
- The `Run Plotter` action should feel like scanning across an evidence timeline, not playing a cinematic animation.

## Domain Rules For PLATE Tooling

- PLATE stays inside aerospace manufacturing tooling and production readiness.
- Do not redesign aircraft, primary structure, propulsion architecture, facility infrastructure, or PLC/workcell control software.
- Keep content focused on fixtures, jigs, nests, EOAT, datum transfer, inspection linkage, calibration, sustainment, access, collision, handling, and release evidence.
- Every tooling package should have a datum lineage concept: design datum, tooling datum, and inspection datum.
- Every blocked or at-risk state must explain the missing evidence or physical tooling constraint.
- Every release decision should reference a CoVe-style claim or verification method.
- Simulation agents are product/demo agents, not autonomous code agents. They should model tooling readiness functions such as datum, metrology, automation, tooling, and release authority.
- Process-machine events should mutate the UI by selecting evidence blocks, updating phase metrics, changing active agent state, and appending event-log entries.
- Use fictional defense-flavored content only. Do not introduce real controlled technical data, real program details, or real procedures.
- Do not use fiducial marker language or fiducial-marker UI motifs.

## Figma MCP Integration Rules

These rules define how to translate Figma inputs into this project.

### Required Flow

1. Run `get_design_context` for the exact Figma node being implemented.
2. Run `get_screenshot` for the same node and use it as the visual reference.
3. If the design context is too large, re-fetch only the required node or section.
4. Download or reference any assets provided by the Figma MCP response.
5. Translate Figma output into this project’s static HTML/CSS/vanilla JS conventions.
6. Validate the local browser render against the Figma screenshot before marking complete.

### Translation Rules

- Treat Figma MCP output as design information, not final code style.
- If Figma returns React or Tailwind, translate it into semantic HTML, plain CSS, and vanilla JavaScript.
- Reuse existing PLATE class patterns where possible:
  - `index-header`, `control-band`, `chronograph`, `lane-index`, `timeline-viewport`, `timeline-canvas`
  - `lane-row`, `time-block`, `guide-line`, `annotation`, `detail-register`
- Keep data-bearing timeline elements as buttons when interactive.
- Preserve accessible labels on major regions and interactive controls.
- Keep JavaScript state in simple structured objects at the top of the relevant `.js` file.
- Do not add external icon libraries, frontend frameworks, package managers, or build tooling without explicit instruction.

### Asset Handling

- The current Chronological Tectonics direction does not use photography.
- If Figma provides image assets, only use them when the design explicitly requires them.
- If media must be represented, prefer abstract barcode-like color slices over photographic display.
- If the Figma MCP server returns a localhost asset URL, use that source directly for implementation testing.
- Store durable local assets in an `assets/` directory if assets become necessary.

## File And Naming Conventions

- Keep alternate UI directions as separate file triplets:
  - `name.html`
  - `name.css`
  - `name.js`
- Do not overwrite `index.html` or `tectonics.html` unless explicitly requested.
- Use kebab-case for new filenames.
- Use semantic, descriptive CSS class names; avoid generated class names.
- Keep CSS tokens at the top of the corresponding CSS file.
- Keep Chronological Tectonics demo data in `plate-data.js`.
- Do not move data back into inline HTML attributes unless the user requests a disposable visual sketch.

## Verification

- Run `node --check <file>.js` after JavaScript edits.
- Capture at least one desktop screenshot at `1440x900` after visual changes.
- For responsive work, also capture a mobile screenshot around `390x844`.
- Check for:
  - clipped headings
  - overlapping labels
  - accidental rounded corners
  - shadows/glows/gradients
  - text that no longer aligns to the timeline/lane structure
  - color drift away from the Chronological Tectonics palette
