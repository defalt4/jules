## 2024-05-24 - Removed `reflect: true` from frequently updated StencilJS component property
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties (like `value` in text inputs) triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** When creating text inputs or components with frequently updated state, remove `reflect: true` to avoid unnecessary attribute reflections on the DOM.
