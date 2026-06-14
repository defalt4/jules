## 2025-03-05 - Avoid reflecting frequently updated properties
**Learning:** Reflecting frequently updated properties (like `value` in text inputs) to DOM attributes using `@Prop({ reflect: true })` causes unnecessary and expensive DOM mutations on every keystroke, degrading performance in StencilJS components.
**Action:** Avoid using `reflect: true` on properties that update frequently from user interaction, unless explicitly required for CSS selectors.
