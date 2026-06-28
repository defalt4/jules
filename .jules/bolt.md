## 2024-05-24 - Unnecessary DOM mutations on Stencil inputs
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties like a text input's `value` triggers expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Avoid `reflect: true` for high-frequency state updates like input values in Stencil components. Use standard line comments to document this above the `@Prop`.
