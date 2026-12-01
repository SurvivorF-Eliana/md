# NeoMark QA Checklist

**Release verification matrix · Design System v1.1 · 01 Dec 2026**

This checklist is the release gate for the visual migration and the HTML preview work. It separates requirements from execution results. A checkbox must not be marked complete until it has been tested in the target build.

## 1. Baseline and regression fixtures

Before implementation, capture a baseline build and retain test documents covering:

- Empty document.
- Short Markdown note with headings, paragraphs and lists.
- Long technical document with nested headings and a table of contents.
- Large table with long cell values.
- Fenced code blocks for multiple languages.
- Inline code and escaped Markdown characters.
- Task lists, blockquotes, links and images.
- Raw HTML with semantic sections and custom classes.
- Raw HTML with a document-level style block.
- Malformed or incomplete HTML.
- Large document with long unwrapped lines.
- Document containing external links and media.
- Existing documents loaded from the current local storage format.

Keep fixtures unchanged during visual-only work. Compare the same source documents before and after the migration.

## 2. Viewport matrix

Test exact viewport widths and representative heights:

| Target | Viewport | Required checks |
|---|---:|---|
| Small mobile | 393 × 852 | No horizontal page overflow; editor usable; controls do not collide |
| Tablet portrait | 768 × 1024 | Sidebar/workspace mode remains deliberate; preview readable |
| Compact desktop | 1024 × 768 | Toolbar and document controls fit or scroll locally |
| Desktop | 1440 × 900 | Full editor/preview split and normal file navigation |

Also inspect at 320px and 1920px as boundary checks. Do not treat a single desktop screenshot as responsive validation.

## 3. Theme and token checks

Run the complete matrix in both Dark and Bone.

- [ ] Dark canvas remains #090C11 and does not drift into medium grey.
- [ ] Bone remains warm and mineral, anchored by #D1CEC7.
- [ ] Text, secondary text and metadata remain readable.
- [ ] Raised and inset depths remain visible but restrained.
- [ ] Accent changes do not recolor theme surfaces.
- [ ] Accent-filled controls use a readable foreground.
- [ ] Danger, warning and success remain semantic and independent from Accent.
- [ ] Focus-visible is clear in both themes.
- [ ] Disabled controls remain readable.
- [ ] The active theme is visually unambiguous.
- [ ] The legacy body.paper theme state maps correctly during migration.
- [ ] Stored theme preferences survive reload.
- [ ] No duplicate token block or late hard-coded background overrides remain.
- [ ] Main application and Suite use the same token values.

Test an Accent color that is light, one that is dark and one with low saturation to verify foreground contrast logic.

## 4. Application behavior regression

### Files and persistence

- [ ] Create a document.
- [ ] Rename a document.
- [ ] Open multiple tabs and switch between them.
- [ ] Delete a document using the existing confirmation behavior.
- [ ] Import one Markdown file.
- [ ] Import multiple files.
- [ ] Drag and drop files onto the application.
- [ ] Autosave modified content.
- [ ] Reload and verify documents, selected tab and preferences.
- [ ] Export Markdown and compare bytes/content with the source.
- [ ] Create and restore a workspace backup.
- [ ] Existing local storage keys and documents are not lost or silently rewritten.

### Editor

- [ ] Typing, selection, cut, copy and paste work.
- [ ] Tab indentation and line breaks remain correct.
- [ ] Find, next/previous match, replace one and replace all work.
- [ ] Formatting toolbar preserves selection and caret behavior.
- [ ] Keyboard shortcuts still work.
- [ ] Gutter line numbers remain aligned while scrolling.
- [ ] Long lines scroll inside the editor.
- [ ] Focus mode can be entered and exited without losing content.
- [ ] Split scroll synchronization does not create loops or jumps.
- [ ] Editor and preview mode changes do not modify the document source.

### Suite

- [ ] Ctrl/Cmd+K opens the command palette.
- [ ] Escape closes overlays and dialogs.
- [ ] Inspector runs and identifies findings.
- [ ] Table Studio parses, edits and applies a table.
- [ ] Table Studio preserves column alignment if supported.
- [ ] Document Map jumps to the selected heading without editing source.
- [ ] Version snapshots are created, diffed, restored and deleted independently.
- [ ] Snippets can be inserted and saved.
- [ ] Assets can be added, inserted and deleted.
- [ ] Export Studio outputs Markdown, HTML, print/PDF and backup correctly.
- [ ] Suite and main application theme changes remain synchronized.
- [ ] No Suite launcher or modal overlaps mobile controls.

## 5. Markdown and HTML rendering tests

- [ ] Standard Markdown headings, paragraphs and lists render correctly.
- [ ] Nested lists preserve structure.
- [ ] Blockquotes and task lists render correctly.
- [ ] Inline code and fenced code blocks remain distinct.
- [ ] HTML-looking text inside fenced code stays literal.
- [ ] Tables preserve headers, alignment and cell content.
- [ ] Large tables scroll locally.
- [ ] Images scale to the document width and retain alt text.
- [ ] Figure and caption remain visually grouped.
- [ ] Details/summary works if enabled by the allowlist.
- [ ] Semantic section, article, aside and figure elements render.
- [ ] Approved inline styles render in the document frame.
- [ ] Approved style blocks affect only the document frame.
- [ ] Document CSS cannot restyle the application header, toolbar, editor or Suite.
- [ ] Application CSS does not override document-authored classes.
- [ ] External resource policy behaves as documented.
- [ ] Preview and standalone HTML export use the same sanitizer and URL rules.

## 6. Security tests

Use non-production test fixtures. Verify resulting DOM and browser side effects, not only visual output.

| Payload / scenario | Expected result |
|---|---|
| script element | Removed; no execution |
| onerror / onclick / other event handler | Removed |
| javascript: link or image URL | Rejected |
| vbscript: URL | Rejected |
| data:text/html URL | Rejected |
| malformed encoded dangerous scheme | Rejected |
| SVG with active content | Rejected or sanitized by a separate reviewed policy |
| iframe and srcdoc | Removed by default |
| object and embed | Removed |
| form submission attributes | Removed |
| CSS @import | Rejected |
| CSS url() with a disallowed scheme | Rejected |
| CSS selector targeting application chrome | Cannot affect application |
| malformed nested tags | Sanitized without destroying surrounding content |
| external https image | Matches explicit resource settings |
| external link | Safe rel behavior; no opener access |
| HTML inside code fence | Displayed as code, never interpreted |

- [ ] No script execution from document content.
- [ ] No application DOM access from document content.
- [ ] No top-level navigation from document content.
- [ ] No unapproved network request from CSS or embedded content.
- [ ] Sanitization runs after Markdown parsing and before preview insertion.
- [ ] Future editing tools cannot bypass the same sanitizer.
- [ ] HTML export uses the same safe rendering policy.

## 7. Accessibility checks

- [ ] All icon-only controls have accessible names.
- [ ] Keyboard focus order follows the visual task order.
- [ ] Focus is visible and not hidden behind fixed controls.
- [ ] Dialogs have a name, modal semantics and a deliberate focus strategy.
- [ ] Escape closes dismissible overlays.
- [ ] Focus returns to the invoking control after a dialog closes.
- [ ] Status and validation include text or icon, not color alone.
- [ ] Normal text targets 4.5:1 contrast.
- [ ] Large text and meaningful UI boundaries target 3:1 contrast.
- [ ] Reduced-motion preference is honored.
- [ ] Touch targets remain practical on mobile.

## 8. Performance and stability

Use the baseline fixtures to compare the old and new builds.

- [ ] Typing remains responsive in a large document.
- [ ] Preview rendering does not repeatedly process unchanged source.
- [ ] Theme changes do not trigger unnecessary document parsing.
- [ ] Scroll synchronization remains smooth.
- [ ] Large tables and code blocks do not expand the application beyond its viewport.
- [ ] Asset insertion and backup do not freeze the UI for common file sizes.
- [ ] IndexedDB failures produce a visible, recoverable error state.
- [ ] Console contains no uncaught errors or repeated warnings during the test flow.
- [ ] No memory leak or duplicate event binding appears after repeatedly opening/closing Suite dialogs.

Record document sizes, browser versions and test hardware when reporting performance. Do not report a performance improvement without a before/after measurement.

## 9. Browser coverage

Minimum desktop coverage:
- Chromium-based browser (current stable).
- Firefox (current stable).
- Safari (current stable, when available).

Mobile coverage:
- Android Chromium.
- iOS Safari.

Check CSS color-mix fallback, iframe sandbox behavior, clipboard permission, IndexedDB and print output.

## 10. Release gates

A release is blocked if any of the following occurs:

- Data loss or changed local storage behavior without a migration.
- Editor input, selection or keyboard shortcuts regress.
- HTML preview can execute arbitrary script.
- User CSS can alter the application shell.
- Dark or Bone becomes unreadable.
- Horizontal overflow blocks normal use at required viewports.
- Preview and export apply different security policies.
- Uncaught runtime error occurs in the primary workflow.

A release may proceed with documented non-critical visual differences only when all data, security, accessibility-critical and core editing checks pass.

## 11. Test report template

Record results with this format:

| Field | Value |
|---|---|
| Build / commit | |
| Date | |
| Tester | |
| Browser and version | |
| OS | |
| Viewport | |
| Theme / Accent | |
| Fixture | |
| Passed / failed | |
| Console errors | |
| Screenshots / evidence | |
| Known issues | |

**Completion rule:** do not mark this checklist complete from code inspection alone. Each item requires a runtime result in the target build.
