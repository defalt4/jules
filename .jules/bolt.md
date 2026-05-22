## 2025-03-04 - StencilJS reflect: true performance bottleneck
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties like `value` in StencilJS text inputs triggers unnecessary and expensive DOM attribute mutations on every keystroke, severely degrading performance.
**Action:** Avoid `reflect: true` on properties bound to frequent events (e.g., input keystrokes, scroll positions). Use it only for state that needs to be styled via CSS or read by external query selectors and changes infrequently.
