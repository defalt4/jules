## 2024-06-10 - StencilJS Prop Reflection Performance
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties like `value` in text inputs causes unnecessary and expensive DOM attribute mutations on every keystroke, which can degrade input responsiveness and performance.
**Action:** Remove `reflect: true` from frequently updated properties in Stencil components to avoid unnecessary DOM manipulations. Check other input components for similar patterns.
