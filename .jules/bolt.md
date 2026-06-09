## 2024-01-01 - Avoid reflect on frequent input props
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties (like `value` in text inputs) in StencilJS triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Avoid `reflect: true` for high-frequency properties and rely on property binding instead.
