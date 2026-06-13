## 2024-05-24 - Unnecessary DOM Mutations in Stencil Input Components
**Learning:** In StencilJS components, using `@Prop({ reflect: true })` on frequently updated properties (like `value` in text inputs) triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Avoid `reflect: true` on properties that update rapidly, like input values, unless it's strictly necessary for CSS styling or external framework integrations.
