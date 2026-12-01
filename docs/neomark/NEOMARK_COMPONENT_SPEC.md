# NeoMark Component Specification

**Component contract · Design System v1.1 · 01 Dec 2026**

This document maps the NeoMark visual system to the existing product. It describes intended behavior and styling; it is not a claim that the components have already been migrated.

## 1. Component rules

Every component must define:

- Purpose: what job it performs.
- Hierarchy: primary, secondary or tertiary.
- Surface: flat, raised or inset.
- States: default, hover, active, focus-visible, disabled, loading and error where relevant.
- Responsive behavior: what changes at narrow widths.
- Accessibility: semantic element, accessible name and keyboard behavior.
- Persistence: whether its state is temporary or saved.

Components consume shared theme tokens. They must not hard-code new theme palettes.

## 2. Application shell

### 2.1 Topbar

**Current anchor:** .topbar, .brandArea, .brandCopy, .topActions

The current build has a theme toggle but no dedicated Accent picker. Treat the Accent swatch/control described here as a planned addition, not an existing UI element.

Purpose: global identity and high-level actions.

- Surface: flat / primary panel.
- Height remains compact; responsive behavior may reduce padding and hide low-priority labels.
- Brand name is the strongest typographic element in the bar. Version is metadata, not a competing title.
- Global actions use icon buttons or compact secondary buttons.
- Theme and Accent controls must expose the active state and have descriptive accessible labels.
- Do not place status, version and metrics in competing visual badges.
- On narrow screens, controls may move into an overflow menu. Do not simply shrink hit targets.

States:
- Icon button default: flat or raised small.
- Hover: subtle surface change.
- Active: Accent-soft background and clear boundary.
- Focus: visible outline.
- Disabled: readable, no hover effect.

### 2.2 Sidebar and file list

**Current anchor:** #sidebar, .sidebarHead, .fileList, .fileItem, .dropZone

Purpose: document navigation and file operations.

- Surface: primary panel.
- Sidebar header: compact mono metadata, secondary contrast.
- File row: flat by default.
- Hover: slight raised/surface change.
- Selected file: Accent-soft with a visible boundary; text remains high contrast.
- File name truncation must not collide with action controls.
- Delete remains a separate destructive control and must not be triggered by selecting a file.
- Dropzone: inset or recessed dashed target; the drag state uses Accent border and a restrained Accent-soft fill.
- Dropzone browse action must remain obvious and have a keyboard-accessible alternative.

Responsive:
- Desktop: fixed or resizable side column, depending on existing behavior.
- Tablet/mobile: drawer with backdrop and reliable Escape/close behavior.
- Opening the drawer must not change document selection.
- Prevent the drawer from covering essential editor controls without providing a close path.

### 2.3 Workspace header

**Current anchor:** .workspaceHead, .fileNameWrap, .fileNameInput, .savePill, .metrics, .modeGroup

Purpose: current document identity, save state and editor mode.

- Surface: flat secondary panel.
- Document name is editable and should have a clear focus state.
- Save status uses semantic state: saved, modified, saving or error.
- Word/character/read-time metrics are tertiary metadata.
- Mode selector is a segmented control with a persistent visible active state.
- The header must wrap or reorganize at small widths without overlapping metrics, title or mode controls.

### 2.4 Document tabs

**Current anchor:** #docTabs, .docTab

Purpose: switch between open documents.

- Surface: flat strip.
- Inactive tabs are muted but readable.
- Active tab uses Accent as a short underline or restrained inset/surface state.
- Tab title truncates before controls are clipped.
- Keyboard navigation should follow tab semantics if the component is implemented as a true tablist; otherwise keep ordinary button semantics.
- Horizontal overflow stays inside the tab strip.

### 2.5 Formatting toolbar

**Current anchor:** #toolbar, .toolbarBtn, .toolbarSep, .toolbarSpacer

Purpose: apply formatting and access common editor actions.

- Surface: flat secondary panel with a structural separator.
- Controls are compact and grouped by task: text, headings, lists, blocks, links/media, alignment, navigation and export.
- Do not make every button Accent-filled.
- Active formatting state uses Accent-soft plus a visible state indicator.
- Tooltips or accessible names describe icon-only controls.
- Horizontal scrolling is local; it must not expand the page width.
- Mobile can collapse low-frequency actions into an overflow menu, but common formatting remains reachable.

### 2.6 Mobile mode bar

**Current anchor:** #mobileBar, .mobileBtn

Purpose: switch between Edit, Split and View on small screens.

- Surface: raised small floating control group with safe-area-aware positioning.
- Active mode is clearly indicated.
- The bar must not cover the editor caret, last paragraph or fixed controls.
- Respect env(safe-area-inset-bottom).
- Avoid glass/blur as a substitute for a real surface.

## 3. Main workbench

### 3.1 Editor pane

**Current anchor:** .editorPane, .editorScroll, .gutter, #editor

Purpose: write Markdown and supported HTML source.

- Surface: inset prominent well.
- Editor and gutter share one continuous recessed surface.
- Source uses JetBrains Mono, stable line-height and tab-size.
- Preserve whitespace and indentation.
- Long unwrapped lines scroll horizontally inside the editor.
- Selection, caret and current focus must remain visible in Dark and Bone.
- Avoid applying document typography tokens to the source editor.
- The editor must remain a native textarea unless a separate implementation proposal proves a concrete advantage; preserve existing shortcuts and selection semantics.

Gutter:
- Monospace, subdued, aligned to editor line-height.
- No decorative raised card.
- Scroll position stays synchronized with the editor.
- At mobile widths, reduce width only enough to preserve readable line numbers.

### 3.2 Preview pane

**Current anchor:** #previewPane, #previewInner

Purpose: read the rendered Markdown/HTML document.

- Surface: flat document canvas, not a raised application card.
- Default document measure: approximately 68–88 characters per line where practical.
- Reading padding adapts to viewport width.
- Headings have distinct scale and rhythm; body prose uses a readable sans-serif.
- Links remain recognizable and keyboard-focusable.
- Tables scroll locally.
- Code blocks preserve indentation and scroll locally.
- Images never exceed available width.
- Figures and captions remain associated.
- Callouts and blockquotes use clear semantic markers.
- User-authored HTML follows HTML_RENDERING_POLICY.md.
- Do not let application tokens or controls restyle content authored by the document.

The document's own HTML/CSS must be able to define layouts and presentation within the safe preview boundary.

### 3.3 Scroll synchronization

**Current anchor:** #syncBtn and editor/preview scroll handlers.

- Sync state is visible and must have an accessible label.
- Synchronization should use normalized scroll progress or a stable anchor strategy.
- It must not create scroll loops or fight manual scrolling.
- When one pane is hidden, the sync setting remains saved but does not force hidden-pane calculations.
- Disabling sync must not jump either pane unexpectedly.

## 4. Document controls and overlays

### 4.1 Find and replace

**Current anchor:** #findBar, #findInput, #replaceInput

- Raised popover attached to workspace.
- Search field uses inset small surface.
- Match count and current match are text, not color-only.
- Replace one and replace all are distinct actions.
- Focus moves into the query field when opened; Escape closes the popover and returns focus to the invoking control.
- Empty queries disable replacement actions.

### 4.2 Table of contents

**Current anchor:** #tocDrawer, #tocList

- Raised small navigation panel.
- Indentation communicates heading depth.
- Current heading can be highlighted without overpowering the outline.
- Long outlines scroll locally.
- Each item has a clear accessible name.
- Opening and closing does not reset document scroll.

### 4.3 Drag-and-drop overlay

**Current anchor:** #dropOverlay, .dropCard

- Appears only while files are being dragged over the application.
- Uses a restrained Accent border and clear file import instruction.
- Must not cover the dropzone with competing controls.
- The active state disappears reliably on drop, cancel or drag leave.

### 4.4 Toast

**Current anchor:** #toast, .toast

- Compact, non-blocking feedback.
- Raised small surface.
- Text must state the result, not only use an icon.
- Do not stack indefinitely; group or replace repeated messages.
- Errors must remain visible long enough to read and should not disappear before the user can act.

### 4.5 Empty state

**Current anchor:** #emptyState, .emptyCard

- Explain what NeoMark does in one concise sentence.
- Primary action: create a document.
- Secondary action: open/import a document.
- Use one prominent surface, not nested cards.
- Provide a small capability summary without turning the screen into a marketing page.
- Actions remain reachable by keyboard and touch.

## 5. NeoMark Suite components

**Current anchor:** injected by neomark-suite.js.

The Suite must consume the exact same canonical theme tokens as the main application. It must not carry a parallel palette.

### 5.1 Suite launcher

- Compact secondary control.
- Positioned away from mobile controls and ambient player.
- Tooltip and accessible name describe the Suite.
- Must not block editor text or file operations.

### 5.2 Suite modal shell

- Main dialog: raised prominent.
- Backdrop: subdued; not the primary visual.
- Header: title left, Reading / Focus / Close actions right.
- Navigation: compact horizontal strip on narrow screens; sidebar on desktop.
- Content: scrolls inside the dialog, not the page behind it.
- Close on Escape and backdrop click; restore focus to launcher after closing.
- Dialog needs role="dialog", aria-modal="true", an accessible label and a focus strategy.

### 5.3 Overview cards

- Use flat or raised-small surfaces, not multiple large shadows.
- Metric is visually prominent but not oversized.
- Description explains the metric.
- Main action is grouped with its section.
- Do not show invented health scores as if they were definitive quality measurements; label heuristic scores as heuristic.

### 5.4 Inspector findings

- Error, warning and success states use semantic tokens.
- Each issue has a textual severity, concise title and location/context.
- Results should support jumping to a source location.
- Empty result state should say which checks were run.
- Avoid color-only left borders as the sole severity signal.

### 5.5 Table Studio

- Table grid is inset/flat, not a stack of raised input cards.
- Header row remains visually distinct.
- Inputs preserve visible focus and selection.
- Add/remove row and column actions remain adjacent to the grid.
- Apply action is distinct and reports success/failure.
- Large tables scroll inside the grid container.
- Any source rewrite must preserve alignment markers if supported; do not silently destroy per-column alignment.

### 5.6 Document Map

- Heading hierarchy is communicated through indentation and heading level.
- Selecting an item should focus and position the source editor without altering text.
- Long documents must remain responsive.
- Empty documents have a clear no-headings state.

### 5.7 Version History

- Snapshot timestamp, document name and size are metadata.
- Restore and delete are explicit, distinguishable actions.
- Restore requires confirmation and must preserve a recovery point.
- Diff must be readable for long lines and long documents.
- Deleting one snapshot must not delete document files or assets.

### 5.8 Snippet Library

- Snippet preview should be short and readable.
- Insert is a primary per-item action.
- Saving selected text requires a name and non-empty selection.
- Avoid rendering snippet text as trusted HTML.

### 5.9 Asset Manager

- Preview thumbnails are contained, not cropped by default.
- Filename, file size and insertion action remain visible.
- Oversize/unsupported files report a clear reason.
- Deleting an asset should warn if references may break.
- Asset data must remain within the storage and backup contract.

### 5.10 Document Library

- Search should show matching filename and a useful excerpt.
- Empty, loading and error states are distinct.
- Migration from legacy localStorage keys must not overwrite or silently drop documents.
- Search remains responsive with larger libraries.

### 5.11 Export Studio

- Group exports by output type: source Markdown, standalone HTML, print/PDF and workspace backup.
- Each export explains what is included.
- HTML export must use the same safe renderer policy as preview.
- Backup import/export must preserve version metadata and report partial failures.
- Print should use a print-specific stylesheet that excludes application chrome.

## 6. Shared interaction states

| State | Required signal |
|---|---|
| Default | Clear surface and readable label |
| Hover | Slight surface or border change |
| Active / selected | Persistent indicator, usually Accent-soft |
| Pressed | Shallow inset or 1px movement |
| Focus-visible | 2px Accent outline with offset |
| Disabled | Reduced emphasis, still readable |
| Loading | Stable dimensions and visible progress |
| Error | Semantic danger plus text |
| Success | Semantic success plus text |

Do not use animation as the only feedback.

## 7. Icon and content conventions

- Use one consistent icon family and stroke weight.
- Icon-only controls require accessible names and tooltips.
- Avoid mixing emoji, Font Awesome and unrelated icon styles in the same toolbar.
- Use text labels for destructive actions.
- Keep technical metadata in compact monospace only where alignment benefits.

## 8. Component acceptance criteria

A component is ready when:
- It uses canonical tokens only.
- Its interaction states are implemented and visible in both themes.
- Keyboard access and accessible naming work.
- It behaves correctly at 393px, 768px, 1024px and 1440px.
- It does not overflow or overlap neighboring controls.
- It does not alter existing file, editor, storage or export behavior.
- Its document-preview behavior respects the HTML rendering boundary.
