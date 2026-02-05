## 2026-02-05 - [StencilJS Reflection Overhead]
**Learning:** `reflect: true` on high-frequency props like `value` causes expensive DOM attribute updates on every keystroke.
**Action:** Avoid `reflect: true` for frequently changing state unless attribute-based styling is strictly required.
