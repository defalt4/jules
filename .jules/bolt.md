## 2024-05-18 - StencilJS Component Performance Anti-Pattern
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties like `value` in text inputs causes expensive, synchronous DOM attribute mutations on every keystroke, degrading performance.
**Action:** Remove `reflect: true` from frequently updated properties and let standard HTML behavior manage internal state to avoid unnecessary DOM syncs. Use standard line comments to document this logic.
