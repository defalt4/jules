## 2025-05-18 - Removed Reflection on Input Value
**Learning:** StencilJS components with `reflect: true` on frequently changing properties like `value` in inputs cause unnecessary DOM attribute updates on every keystroke. This mirrors the property state to the DOM attribute, which is expensive and usually unnecessary for input values.
**Action:** Avoid `reflect: true` for high-frequency properties unless CSS styling or query selectors specifically rely on the attribute value.
