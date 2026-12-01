# 💎 NeoMark • Advanced Markdown Editor & Live Workspace

[![Typography](https://img.shields.io/badge/Typography-Host_Grotesk-blue.svg)](https://fonts.google.com/specimen/Host+Grotesk)
[![Format](https://img.shields.io/badge/Format-Single_File_HTML5-emerald.svg)]()
[![License](https://img.shields.io/badge/License-MIT-purple.svg)]()
[![Zero Dependencies](https://img.shields.io/badge/Storage-100%25_Client_Side_Session-orange.svg)]()

> **NeoMark** is an ultra-sleek, distraction-free Markdown Editor and Real-Time Previewer engineered with **Host Grotesk** typography, industrial aesthetics, client-side session persistence, and advanced developer features.

---

## 🚀 Key Features

* **🎨 Host Grotesk & JetBrains Mono Typography:**
  Engineered with Google Fonts' *Host Grotesk* for clean, modern interface reading and *JetBrains Mono* for crisp code block editing.
* **⚡ Live HUD Metrics Bar:**
  * Real-time Word Counter.
  * Real-time Character Counter.
  * Estimated Reading Time (`1m read`, `5m read`).
* **📐 Triple Viewing Modes:**
  * **View Mode:** Full-screen rendered document reading.
  * **Split Mode:** Side-by-side real-time synchronized editing and instant preview.
  * **Edit Mode:** Focused, wide text area editing.
* **🧭 Automated Table of Contents (TOC):** One-click outline drawer that automatically parses document headings (`# H1, ## H2, ### H3`) for instant smooth-scrolling navigation.
* **📝 Built-in Boilerplate Templates:**
  Dropdown menu to instantly inject pre-built Markdown structures:
  * GitHub `README.md`
  * Diagnostic / Server Health Report
  * API Documentation
  * Product Changelog
* **📤 1-Click Export Tools:**
  * Export/Download `.md` file.
  * Copy rendered HTML snippet directly to clipboard.
* **🌓 Dual Theme Engine:**
  Smooth dark/light mode toggle with sci-fi cyan and violet glow accents.
* **💾 Local Storage Persistence:**
Automatically saves open tabs, active document selection, and editor state across browser sessions.

---

## 🛠️ How to Use

1. **Launch:**
Open `NeoMark.html` in any modern web browser (Chrome, Firefox, Edge, Safari).
2. **Import or Create:**
   * Click **"+ Nuevo"** to create a fresh Markdown tab.
   * Click **"Cargar .md"** or **drag and drop** `.md` files directly onto the sidebar.
   * Select a pre-built template from the top header dropdown menu.
3. **Format & Edit:**
Use keyboard shortcuts or the top formatting toolbar to add headers, bold text, code blocks, tables, checklists, and images.
4. **Export:**
Click **"Export"** to download the clean `.md` file or **"HTML"** to copy the styled HTML code.

---

## 🛠️ Built With

* **Fonts:** [Host Grotesk](https://fonts.google.com/specimen/Host+Grotesk) & [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
* **Markdown Parser:** [Marked.js](https://cdn.jsdelivr.net/npm/marked/marked.min.js)
* **Code Highlighting:** [Highlight.js](https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.7.0/highlight.min.js) (Atom One Dark theme)
* **Icons:** [FontAwesome 6.5.1](https://fontawesome.com)

---

*Designed & Prepared by Eliana Noé — Let's get High-End markdown workflows.*


---

## 📚 Design & UI Architecture

NeoMark's design and rendering specifications live in [docs/neomark](docs/neomark/):

- [Design System v1.1](docs/neomark/NEOMARK_DESIGN_SYSTEM_V1.1.md) — product direction, Dark/Bone themes, depth, typography and migration sequence.
- [Theme Tokens](docs/neomark/NEOMARK_THEME_TOKENS.css) — shared CSS variables and legacy compatibility aliases.
- [Component Specification](docs/neomark/NEOMARK_COMPONENT_SPEC.md) — component-level visual and interaction contracts.
- [HTML Rendering Policy](docs/neomark/HTML_RENDERING_POLICY.md) — safe embedded HTML, document CSS isolation and export parity.
- [QA Checklist](docs/neomark/NEOMARK_QA_CHECKLIST.md) — responsive, accessibility, regression and security release gates.

These files define the proposed design and implementation contract. They do not imply that the visual or HTML-rendering migration has already shipped.
