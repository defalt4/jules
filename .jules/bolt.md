## 2024-06-21 - Prevent Expensive DOM Mutations in Stencil Inputs
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties like `value` in text inputs triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Avoid `reflect: true` on high-frequency update properties in StencilJS components to preserve main thread performance.
