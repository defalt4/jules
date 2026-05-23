## 2024-05-23 - [StencilJS Input Property Reflection]
**Learning:** Using `reflect: true` on frequently updated properties like `value` in StencilJS components triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Avoid `reflect: true` on frequently updated properties and use standard line comments instead of JSDoc for internal notes.
