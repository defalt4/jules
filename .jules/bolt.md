## 2024-05-23 - StencilJS reflect: true performance anti-pattern
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties like `value` in Stencil text inputs triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Avoid `reflect: true` for frequently changing properties unless explicitly required for CSS targeting or external state reading.
