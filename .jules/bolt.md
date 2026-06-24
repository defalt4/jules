## 2024-05-15 - [Remove reflect: true from frequently updated Stencil props]
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties (like text inputs) causes expensive DOM attribute mutations on every keystroke in StencilJS components.
**Action:** Avoid `reflect: true` for frequently changing props like `value` in form controls to improve input responsiveness.