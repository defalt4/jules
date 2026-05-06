## 2024-03-24 - Removing reflect: true from frequent StencilJS props
**Learning:** In StencilJS, properties decorated with `@Prop({ reflect: true })` automatically reflect their values as HTML attributes on the host element. For frequently updated properties like `value` in form inputs, this causes unnecessary DOM mutations on every keystroke, degrading performance.
**Action:** Remove `reflect: true` from frequently updated properties like `value` on form inputs unless specifically needed for CSS styling or external DOM interactions.
