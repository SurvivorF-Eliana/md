# NeoMark Design System

**Product UI specification · Dark / Bone · v1.1 · 01 Dec 2026**

> A product-specific adaptation of the supplied Neumorphic UI Style Guide. It preserves the original direction — restrained neumorphism, deep charcoal, warm Bone, configurable Accent and Host Grotesk / JetBrains Mono — while defining how those rules apply to NeoMark's editor, Markdown renderer, HTML preview and tool suite.

**Status:** Design specification. This document does not claim that the visual migration has been implemented.

---

## 1. Product intent

NeoMark is a Markdown authoring and viewing workspace. Its identity must serve two different layers:

1. **The application** — navigation, editor controls, file management, settings, tools and status.
2. **The document** — Markdown and permitted embedded HTML authored by the user.

These layers must remain visually and technically independent. The application owns its chrome. The document owns its content presentation. A user's document must not inherit application controls, and application CSS must not unexpectedly restyle document-authored components.

### Design direction

NeoMark uses **restrained technical neumorphism**. It should feel like a precise desktop instrument, not a toy dashboard, a generic glass panel collection or an exaggerated skeuomorphic device.

- Dark is deep charcoal with a restrained cool undertone, not medium grey.
- Bone is warm mineral off-white, not pure white or yellow beige.
- Raised and inset surfaces communicate interaction and hierarchy.
- Borders clarify structure; they are not decoration around every object.
- Accent is configurable and independent from the theme.
- Typography separates interface language from source code.
- Information density is preserved. Visual softness must never reduce scanability.

### Non-goals

- Do not rebuild the Markdown engine for visual reasons.
- Do not remove existing features to simplify the interface.
- Do not force a card-based layout onto every workspace region.
- Do not make user-authored HTML follow the application's neumorphic design.
- Do not enable arbitrary JavaScript in documents as a side effect of HTML support.
- Do not change the storage format without a migration and recovery plan.

---

## 2. Core visual principles

1. **One surface family per theme.** Components consume canonical tokens instead of hard-coded surface colors.
2. **Depth communicates purpose.** Raised is for interactive controls and selected containers; inset is for editing wells and recessed work areas; flat is for canvas and content.
3. **Contrast outranks softness.** Text, keyboard focus, status and selection must remain legible without relying on shadow.
4. **Accent is not a theme.** Changing Accent must not recolor the canvas, panels or semantic status colors.
5. **The document is sovereign.** The Markdown/HTML preview is a content surface with its own typography and styling rules.
6. **Shared language, distinct jobs.** The editor, preview, file browser and Suite share tokens but retain different interaction patterns.
7. **Responsive by component.** The application reorganizes based on each component's purpose; it does not blindly stack every flex row at one breakpoint.

---

## 3. Theme and color architecture

### 3.1 Dark

Dark is the primary technical workspace. Its canvas is the darkest large surface. Panels rise only a little above it.

| Token | Value | Role |
|---|---|---|
| --nm-bg | #090C11 | Application canvas |
| --nm-surface-1 | #10151C | Primary panel |
| --nm-surface-2 | #141B24 | Nested panel / toolbar |
| --nm-surface-3 | #19222D | Raised control / hover |
| --nm-text | #E8EDF4 | Primary text |
| --nm-text-soft | #C1CBD8 | Secondary emphasis |
| --nm-text-muted | #929EAE | Labels and metadata |
| --nm-line | rgba(184,199,218,.09) | Subtle boundary |
| --nm-line-strong | rgba(184,199,218,.16) | Strong boundary |
| --nm-danger | #FF647C | Error / destructive |
| --nm-warning | #F4BE58 | Warning |
| --nm-success | #55D69A | Success |

Do not let the global Dark base drift toward #22262B, #262B31 or similarly bright grey. That compresses the intended depth hierarchy.

### 3.2 Bone

Bone is a warm mineral surface. The base remains consistent across large areas; subtle panel changes establish nesting.

| Token | Value | Role |
|---|---|---|
| --nm-bg | #D1CEC7 | Application canvas |
| --nm-surface-1 | #D1CEC7 | Primary panel |
| --nm-surface-2 | #D8D5CE | Nested panel |
| --nm-surface-3 | #E2DFD8 | Raised control / hover |
| --nm-text | #292923 | Primary text |
| --nm-text-soft | #49473F | Secondary emphasis |
| --nm-text-muted | #68665E | Labels and metadata |
| --nm-line | rgba(65,61,53,.13) | Subtle boundary |
| --nm-line-strong | rgba(65,61,53,.22) | Strong boundary |
| --nm-danger | #B93845 | Error / destructive |
| --nm-warning | #94600C | Warning |
| --nm-success | #24734D | Success |

Avoid pure white cards and cool blue-grey panels. They break the mineral character.

### 3.3 Accent

- Default Accent: #6C63FF.
- Accent can be changed without changing either theme.
- Use it for primary actions, active navigation, selected rows, progress and focus.

**Current implementation baseline:** the inspected NeoMark build still uses a hard-coded lime Accent (#D6FF00) and does not expose an Accent picker or persisted Accent preference. #6C63FF is the target default for the redesign. Accent customization is a planned capability, not an existing feature; do not describe it as shipped until the control, persistence and contrast handling are implemented.
- Never use Accent as a full-page background.
- Do not use Accent in place of danger, warning or success.
- A user-selected Accent needs a contrast-aware foreground. The application should calculate or validate --nm-accent-fg rather than assuming white or black works for every custom color.

Derived tokens include Accent-soft, Accent-softer, Accent-border and Accent-focus. Use color-mix where supported and provide a fallback.

### 3.4 Semantic states

Semantic status is stable across themes. Each state must have more than color alone: pair it with an icon, label or textual explanation.

- Success: valid, saved, ready.
- Warning: incomplete, potentially unsafe or needs attention.
- Danger: error, destructive action or invalid input.
- Muted: pending, unavailable or inactive.

---

## 4. Neumorphic depth system

Neumorphism is a relationship between a surface and two restrained light sources. Shadows must clarify touch and elevation without reducing edge contrast.

| Depth | Treatment | NeoMark use |
|---|---|---|
| Flat | Theme surface, no shadow | Canvas, preview content, separators |
| Raised small | --nm-shadow-sm | Buttons, compact controls, small popovers |
| Raised prominent | --nm-shadow | Main dialogs, selected floating tools |
| Inset small | --nm-inset-sm | Search fields, compact inputs |
| Inset prominent | --nm-inset | Editor well, recessed workspace areas |

Rules:

- Do not stack prominent shadows on nested cards.
- A panel inside a panel should usually be flat or use the small shadow.
- Use borders to preserve boundaries where the shadow is too subtle.
- Hover changes should be slight. Do not add a large glow.
- Pressed controls may shift by 1px or use a shallow inset state.
- Avoid neumorphic treatment on every line of rendered content.

---

## 5. Typography

| Role | Typeface | Typical scale |
|---|---|---|
| Application UI | Host Grotesk | 12–14px body, 15–17px section, 22–26px page title |
| Source editor | JetBrains Mono | 12–13px |
| Code and technical preview | JetBrains Mono | 12–13px |
| Rendered document body | Host Grotesk / readable system sans | 14–16px |
| Metadata | Host Grotesk | 10–12px |

Fallbacks:
- UI: Inter, Segoe UI, system-ui, sans-serif.
- Monospace: Consolas, ui-monospace, monospace.

Do not use monospace for long-form prose. Do not use UI fonts for source code, JSON, XML or classnames where alignment matters. Confirm that the fonts actually load before treating them as part of the shipped identity.

Uppercase is for compact technical labels and metadata only. Avoid long uppercase instructions.

---

## 6. Layout, spacing and geometry

Use a 4px spacing scale:

**4 / 8 / 12 / 16 / 20 / 24 / 32 / 40**

- Primary workbench padding: 16–20px.
- Related control spacing: 8–12px.
- Major section spacing: 20–28px.
- Standard component radius: 12px.
- Primary panel radius: 18px.
- Large dialogs: 20px.
- Pills: 999px, only for compact badges or segmented controls.

Avoid fixed heights for content cards. Use min-width: 0 and min-height: 0 in nested grid/flex workspaces to prevent overflow. Primary actions and status indicators must not rely on absolute positioning over content.

---

## 7. Application architecture and component mapping

### 7.1 Application shell

The shell includes the topbar, brand, global actions, sidebar, workspace header, document tabs, formatting toolbar, mobile controls and ambient player.

- Keep the brand and primary navigation identifiable but quiet.
- Theme and Accent controls must be discoverable and must show the active value.
- File count, save state and metrics should remain readable but secondary.
- Sidebar rows use a flat default state, subtle raised hover and clear selected state.
- Destructive file actions remain separated from ordinary file navigation.

### 7.2 Editor workbench

The editor is the primary authoring tool.

- The editor well uses inset prominent depth.
- The gutter is integrated into the editor surface, not a separate floating card.
- Source text uses JetBrains Mono and preserves whitespace and indentation.
- Selection and caret remain visible in both themes.
- Long lines scroll inside the editor.
- Focus mode removes distractions without changing the document or storage state.

### 7.3 Preview workbench

The preview is a reading surface, not a control panel.

- It uses a flat theme surface with generous, responsive reading width.
- Headings, prose, lists, tables, images and code blocks have clear document hierarchy.
- Code blocks may use a restrained inset or flat well; never a bright full-panel syntax background.
- Table overflow stays inside a local scroll wrapper.
- The preview must support document-authored HTML according to the separate HTML Rendering Policy.
- Application CSS must not leak into the document, and document CSS must not leak into the application.

### 7.4 Document tabs and toolbar

- Tabs use a compact segmented/tab language.
- Active state uses Accent and a clear boundary, not a large glow.
- Formatting controls are compact, keyboard-accessible and grouped by task.
- Toolbar overflow is local and horizontally scrollable when needed.
- On mobile, hide or reorganize low-priority controls; do not shrink every control until it becomes unusable.

### 7.5 NeoMark Suite

The Suite includes Inspector, Table Studio, Document Map, Versions, Snippets, Assets, Library and Export.

- It must consume the same theme tokens as the main application.
- Main dialogs use raised prominent depth.
- Nested cards are flat or raised small.
- Tables and diagnostics prioritize scanning over decoration.
- Destructive actions are visually and behaviorally distinct.
- Suite controls must not create a second competing accent or theme.
- Keyboard navigation and Escape behavior must remain reliable.

### 7.6 Empty state and overlays

- Empty state explains the next useful action and provides clear create/open actions.
- Drag-and-drop overlay uses a distinct active state without covering the file's information.
- Toasts are transient, non-blocking and readable.
- Modal backdrops may use restrained translucency, but the modal surface remains solid enough for contrast.

---

## 8. Document presentation system

The rendered document is not required to look neumorphic. It needs a consistent editorial baseline and permission to override that baseline through supported HTML/CSS.

Default Markdown styles should define:
- Heading rhythm and hierarchy.
- Body measure and line length.
- Paragraph and list spacing.
- Inline code and fenced code blocks.
- Tables with sticky/clear headers where appropriate and local horizontal scrolling.
- Blockquotes and callouts.
- Images, figures and captions.
- Links, horizontal rules and task lists.

Document-authored HTML may create its own sections, layouts, cards and data presentations within the safe rendering policy. The user document must never be forced into application surface tokens.

See **HTML_RENDERING_POLICY.md** for the security boundary and supported markup.

---

## 9. Responsive behavior

| Viewport | Expected behavior |
|---|---|
| Above 1100px | Full desktop workbench; editor and preview side by side |
| 760–1100px | Reduce sidebar and panel pressure; preserve functional control sizes |
| Below 760px | Single-column or deliberate split stack; local scrolling |
| Below 420px | Compact padding, wrapped actions, no collisions |

Mobile requirements:
- No horizontal page overflow.
- No overlapping fixed action bars.
- Editor remains practical for typing and selection.
- Tables scroll inside their own containers.
- Toolbar controls wrap, scroll or move into a menu deliberately.
- Status labels never cover the document name.
- Safe-area insets are respected.
- Focus and modal controls remain reachable.

Do not use one global media query that turns every flex row into a column.

---

## 10. Interaction and accessibility

- Standard transition: 140–180ms.
- Use restrained ease curves.
- Hover should signal interactivity, not produce a large glow.
- Active controls can use a shallow inset treatment or 1px movement.
- Focus-visible must use a clear 2px outline with offset.
- Disabled controls remain legible and do not react to hover.
- Loading states preserve control dimensions.
- Respect prefers-reduced-motion.
- Normal text target contrast: WCAG AA 4.5:1.
- Large text and meaningful UI boundaries: target 3:1.
- Do not rely on color alone for status or validation.
- All actions must work with keyboard navigation.

---

## 11. Implementation contract and compatibility

The current application has a compact single-file HTML architecture, with the Suite CSS injected from **neomark-suite.js**. The design migration must account for both layers.

### Canonical theme contract

Use one canonical root theme attribute: data-theme="dark" or data-theme="bone". During migration, preserve the existing body.paper behavior as a compatibility alias until all old theme reads/writes and stored preferences have been verified.

**Observed baseline:** the current build stores theme as dark/paper in the existing NeoMark state object, persists that state in neomark_v11 and neomark_session, and applies the light theme by toggling body.paper. It does not currently set a root data-theme attribute. The migration must map stored paper to Bone and preserve the existing document data.

### Legacy token aliases

The existing page uses names such as --bg, --panel, --panel2, --panel3, --text, --text2, --muted, --line, --line2, --accent and --accentSoft. Keep aliases mapped to canonical NeoMark tokens during the first migration. Remove an alias only after a code search proves that no component or injected stylesheet depends on it.

### CSS ownership

- The main application owns global theme tokens and application components.
- The Suite consumes the same tokens; it must not define its own theme palette.
- The document preview owns its editorial defaults.
- User HTML/CSS is isolated from application CSS.
- Avoid broad selectors and unnecessary !important overrides.
- Do not add a second conflicting :root token block.

### Behavior preservation

Visual-only commits must not change file parsing, selection, autosave, local storage keys, keyboard shortcuts, synchronized scrolling, import/export or ambient audio behavior.

The existing storage and theme model must be inspected before implementation. Any data migration requires an explicit backup, a reversible path and tests against existing user data.

---

## 12. Delivery sequence

1. **Specification lock:** finalize tokens, component rules, HTML policy and QA matrix.
2. **Baseline audit:** inventory actual selectors, theme state, persistence keys, render pipeline and keyboard shortcuts.
3. **Theme foundation:** implement canonical tokens and legacy aliases. Verify Dark and Bone before styling individual components.
4. **Application shell:** update topbar, sidebar, workspace header, tabs and toolbar.
5. **Editor and preview:** refine the editor well and editorial preview separately.
6. **Suite alignment:** migrate injected Suite CSS to the shared tokens.
7. **HTML preview boundary:** implement the safe HTML rendering model without enabling arbitrary scripts.
8. **Responsive and accessibility pass:** test the viewport matrix, keyboard and reduced motion.
9. **Regression and release:** verify all existing behaviors, data recovery and export output before shipping.

Do not combine a broad visual rewrite, storage migration and HTML security rewrite in one unreviewable change.

---

## 13. Definition of done

NeoMark is visually aligned when:

1. Dark is deep, restrained and layered.
2. Bone is warm and tactile with #D1CEC7 as its anchor.
3. Accent is configurable and independent from the theme.
4. Main UI and Suite share one token system.
5. Raised and inset surfaces consistently communicate purpose.
6. Editor and preview remain distinct working surfaces.
7. User-authored HTML is visually independent from application chrome.
8. Responsive layouts remain usable at 393, 768, 1024 and 1440px.
9. Keyboard focus, contrast and reduced motion are respected.
10. Existing files, preferences, shortcuts, import/export and audio behavior remain intact.
11. The HTML rendering policy passes the security test matrix.
12. No visual release ships with unverified runtime errors.

**Design summary:** restrained neumorphism, deep charcoal, mineral Bone, independent Accent, precise typography, editorial document rendering and a strict boundary between application UI and user content.
