## 2026-03-22 - Avoid reflect: true on StencilJS input properties
**Learning:** Using `reflect: true` on frequently changing properties like an input's value in StencilJS components causes unnecessary DOM updates and attribute reflections on every keystroke, which can degrade performance.
**Action:** Remove `reflect: true` from `value` props in components like `ui-input` to prevent these unnecessary DOM updates. Ensure associated CSS does not rely on attribute selectors (e.g., `:host([value])`).
