## 2024-05-24 - [Avoid reflect: true on frequently updated Stencil props]
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties like `value` in StencilJS text inputs triggers unnecessary and expensive DOM attribute mutations on every keystroke, which degrades performance.
**Action:** Do not use `reflect: true` on value props or props that update very frequently (like on every user input event).
