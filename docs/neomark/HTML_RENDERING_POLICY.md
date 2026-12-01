# NeoMark HTML Rendering Policy

**Document rendering contract · v1.0 · 01 Dec 2026**

## 1. Purpose

NeoMark is a Markdown editor/viewer that can render embedded HTML. That capability is valuable because it lets technical authors combine ordinary Markdown with richer document layouts.

The goal is to support **rich, custom document presentation without turning a Markdown file into unrestricted executable web content**.

This policy separates:
- Markdown parsing.
- HTML sanitization.
- Document CSS.
- Application UI styles.
- External resources.
- Exported standalone HTML.

It describes the target behavior. It does not claim that the current renderer already implements every control below.

## 2. Current behavior observed in NeoMark

The current preview pipeline in NeoMark.html is approximately:

1. Marked parses Markdown into HTML.
2. A local sanitize function removes selected elements and event-handler attributes.
3. Video links may be converted into video elements.
4. Highlight.js decorates code blocks.
5. Tables receive local scrolling wrappers.
6. Code blocks receive copy buttons.
7. Text alignment and the table of contents are applied.

The existing sanitize function removes script, iframe, object, embed, form, style and link elements; strips attributes beginning with on; and removes javascript: links.

**Important limitation:** this is a lightweight filter, not a comprehensive HTML security boundary. It does not constitute a complete URL policy, CSS sanitizer or isolation boundary. The current export path also needs to be checked against the preview pipeline so that preview and export do not silently apply different security rules.

## 3. Product behavior

### 3.1 Supported authoring model

A document may mix:
- Standard Markdown.
- Fenced code blocks.
- Tables, lists and task lists.
- Raw HTML elements supported by the safe-rendering policy.
- Document-level CSS within the isolated preview, when enabled.
- Images, figures, captions and permitted media.
- Semantic layout elements such as section, article, aside and details.

Markdown remains the default authoring format. HTML is an escape hatch for layouts that Markdown cannot express cleanly.

### 3.2 What the preview must preserve

For allowed content, preserve:
- Element hierarchy and semantic structure.
- Class and ID attributes.
- Safe ARIA attributes and data attributes.
- Table spans and list attributes.
- Image alternative text and sizing metadata.
- Details/summary open state in the rendered document.
- Inline and document-level CSS within the isolated document scope.
- Responsive layout behavior within the preview viewport.

Do not silently flatten permitted HTML into plain text.

### 3.3 Unsupported by default

The following are not enabled in the default safe preview:
- Arbitrary JavaScript.
- Script elements and event-handler attributes.
- Arbitrary iframe embeds.
- Forms and form submission.
- Object, embed and plugin content.
- Top-level navigation or window access.
- Service workers, workers and module imports.
- Meta refresh, base URL overrides or document-level navigation controls.

A trusted, explicitly separate execution mode would require a separate threat model and must never be enabled merely because a document contains HTML.

## 4. Recommended rendering architecture

### 4.1 Application and document boundary

The rendered document should be hosted in an isolated preview context rather than inserted into the application's control DOM.

Target structure:

- NeoMark application owns editor, toolbar, navigation, file controls and Suite.
- Preview host owns viewport sizing and communicates only the minimum required state.
- Document frame owns document markup and document CSS.
- No document stylesheet can select or alter NeoMark application controls.
- No application stylesheet should unintentionally restyle document-authored components.

A sandboxed iframe with a restrictive policy is the recommended direction. Default sandbox permissions must not include script execution, top navigation, form submission, popups or arbitrary embedded content. Any permission added later requires a documented security reason and test.

### 4.2 Sizing and scrolling

The preview frame must:
- Fit its available pane.
- Provide a stable internal scrolling surface.
- Support table and code-block local scrolling.
- Avoid changing editor layout as document content grows.
- Synchronize scroll only through a deliberate, tested mechanism.
- Respect mobile viewport and safe-area behavior.

If the chosen sandbox configuration prevents measuring document height from the parent, use a deliberate fixed/scrolling frame model or a narrowly scoped messaging mechanism. Do not weaken the sandbox casually just to obtain a height measurement.

## 5. Sanitization contract

Use a maintained HTML sanitizer such as DOMPurify or an equivalent well-tested allowlist sanitizer. Pin and maintain the dependency; do not rely on an improvised set of string replacements.

Sanitize the final HTML after Markdown parsing and before it enters the preview frame. Also sanitize any raw HTML inputs that are inserted by future editing tools.

### 5.1 Element policy

A practical initial allowlist may include:

**Text and structure**
- a, abbr, b, blockquote, br, cite, code, del, div, em, h1–h6, hr, i, ins, kbd, li, main, mark, ol, p, pre, section, small, span, strong, sub, summary, sup, u, ul.

**Semantic document layout**
- article, aside, details, figcaption, figure, footer, header, nav.

**Tables**
- caption, col, colgroup, table, tbody, td, tfoot, th, thead, tr.

**Media**
- img, picture, source, video, audio only if its resource policy and controls are tested.

SVG should be handled by a separately reviewed allowlist. Do not enable arbitrary inline SVG as a shortcut.

### 5.2 Attribute policy

Allow only attributes needed by permitted elements, for example:
- id, class, title, lang, dir.
- Safe role, aria-* and data-* attributes.
- href on links, subject to URL validation.
- src, srcset, alt, width, height, loading and decoding on approved media.
- colspan, rowspan, scope and headers on table cells.
- open on details.
- controls, preload, muted, loop and playsinline on approved media.
- style only after a CSS policy has been implemented.

Never allow:
- Attributes beginning with on.
- srcdoc.
- formaction, formmethod or other form submission attributes.
- autofocus on arbitrary content.
- nonce, integrity or other attributes that could subvert application policy.
- target values that bypass the safe external-link policy.

This list is a starting contract. The implementation must be validated against the actual sanitizer's behavior.

### 5.3 URL policy

Reject javascript:, vbscript:, file:, filesystem: and data:text/html URLs.

For links:
- Allow relative document links and explicitly approved http:, https:, mailto: and tel: destinations.
- External links should use rel="noopener noreferrer".
- Do not permit URL parsing tricks, whitespace obfuscation or encoded dangerous schemes to bypass checks.

For media:
- Allow local/blob URLs and safe raster data images where needed.
- Allow remote https resources only under the configured external-resource policy.
- Do not treat every data: URL as safe.
- Do not allow remote CSS or media to silently create an unrestricted network channel.

## 6. Document CSS policy

Supporting style blocks and inline styles is desirable because it unlocks custom cards, grids, callouts, diagrams and richer technical documentation.

However, document CSS must be isolated from the application.

Recommended model:
- Permit a document-level style block only inside the isolated preview frame.
- Permit inline style only after validation.
- Scope all user CSS to the document frame by architecture, not by trying to rewrite every selector.
- Do not inject user CSS into the parent document's head.
- Block @import and CSS constructs that can bypass the resource policy.
- Validate url() values and restrict them to permitted resource types and schemes.
- Keep a safe default document stylesheet, but allow authored CSS to override the document's own presentation.
- Application variables and class names must not be required by user content.

A preview-specific Content Security Policy should default to deny. A starting policy should include:
- default-src 'none'
- script-src 'none'
- connect-src 'none'
- object-src 'none'
- base-uri 'none'
- form-action 'none'
- frame-src 'none'
- style-src 'unsafe-inline' only inside the isolated document context
- img-src and media-src restricted to explicitly permitted sources
- font-src restricted to approved sources

The exact policy depends on the final iframe and export architecture and must be tested in supported browsers. Do not copy a CSP string into production without validating it against the actual resources the preview needs.

## 7. Media and embeds

- Images must have meaningful alt text or an explicitly empty alt for decorative images.
- Images remain responsive and never expand the preview width.
- Figures and captions remain grouped.
- Video files may use native controls when their URL and resource type are allowed.
- Arbitrary iframe embeds are disabled by default.
- Provider-specific embeds, if added, must use a reviewed provider allowlist and a restrictive sandbox.
- Remote media failures should not break the rest of the document.

## 8. Markdown rendering compatibility

- Keep Marked as the Markdown parser unless a separate engineering proposal justifies replacement.
- Preserve code fences and syntax highlighting.
- Do not interpret HTML-looking text inside fenced code blocks as live HTML.
- Ensure sanitizer processing happens after Markdown parsing.
- Ensure generated copy-code controls are added after sanitization and remain application-owned controls, not part of the source document.
- Table wrappers and TOC IDs must not collide with IDs authored in the document.
- Avoid mutating source Markdown during rendering.

## 9. Preview and export parity

Preview and exported HTML must use the same:
- Markdown parser configuration.
- Sanitization policy.
- Safe URL rules.
- Document baseline CSS.
- Code highlighting rules, where included.
- Table and media behavior, where technically possible.

Standalone export should not include application chrome or application scripts. It should include only the sanitized document output and the CSS required for its presentation. Scripts must remain disabled by default in exported files too.

The HTML copied to clipboard should be clearly documented as either:
- The sanitized rendered fragment, or
- A complete standalone HTML document.

Do not label one as the other.

## 10. Security test cases

The preview must be tested with at least:

| Test input | Expected result |
|---|---|
| script element | Removed; no execution |
| onclick / onerror attribute | Removed |
| javascript: link | Disabled or removed |
| vbscript: URL | Disabled or removed |
| data:text/html URL | Rejected |
| SVG with event handler | Rejected or sanitized under explicit SVG policy |
| iframe / srcdoc | Removed by default |
| object / embed | Removed |
| form submission | Removed / blocked |
| CSS @import | Rejected |
| CSS url(javascript:...) | Rejected |
| CSS targeting application selectors | Cannot affect application |
| malformed nested HTML | Sanitized without breaking surrounding document |
| HTML inside fenced code | Rendered as code, not executed |
| external https image | Allowed or blocked according to explicit resource setting |
| external link | Opens safely without access to opener |

Security tests must verify both the resulting DOM and the absence of script/network side effects. A visually harmless result is not sufficient proof.

## 11. Implementation sequence

1. Capture current renderer output and existing Markdown regression fixtures.
2. Define sanitizer allowlist and URL policy.
3. Add the maintained sanitizer and verify Markdown output compatibility.
4. Introduce the isolated preview boundary.
5. Add approved document CSS support inside that boundary.
6. Verify table, code, image, media and TOC behavior.
7. Make standalone export use the same sanitized pipeline.
8. Run the security matrix and browser tests.
9. Document any unsupported HTML feature in the UI.

Do not enable raw script execution in order to make HTML support feel more complete.

## 12. Definition of done

- Markdown and permitted raw HTML can coexist in one .md file.
- Safe HTML structures render without being flattened.
- Document-level CSS is isolated from the application.
- Arbitrary JavaScript does not execute.
- Dangerous URLs and event attributes are blocked.
- Preview and export share the same policy.
- Code fences remain literal code.
- Existing Markdown documents continue to render correctly.
- Security tests pass in supported browsers.

**Product promise:** rich documents, controlled execution. HTML expands what authors can express; it does not grant a document control over the application or the user's browser.
