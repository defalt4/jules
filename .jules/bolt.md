## 2024-05-24 - StencilJS Prop Reflection Bottleneck
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties like `value` in text inputs causes expensive DOM attribute mutations on every keystroke, degrading performance. Stencil updates the DOM attribute synchronously which forces browser re-paints.
**Action:** Remove `reflect: true` from frequently updated properties. When documenting this in code, use standard line comments (`//`) instead of JSDoc to avoid polluting generated documentation.
