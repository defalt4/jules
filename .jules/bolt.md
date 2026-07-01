## 2024-10-24 - Avoid reflect: true on frequently updated properties
**Learning:** Using `@Prop({ reflect: true })` on high-frequency properties like a text input's `value` triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Remove `reflect: true` for high-frequency properties in StencilJS components to prevent costly DOM writes.
