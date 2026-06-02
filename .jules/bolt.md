## 2024-06-02 - Avoid reflect on frequent input updates
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties like text input `value` in StencilJS triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Avoid `reflect: true` on properties that update frequently (e.g., input values).
