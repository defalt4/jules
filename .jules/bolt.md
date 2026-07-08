## 2024-05-18 - [StencilJS Input Prop Reflection]
**Learning:** In StencilJS, using `@Prop({ reflect: true })` on frequently updated properties like `value` in text inputs triggers expensive and unnecessary DOM attribute mutations on every keystroke, which degrades performance and diverges from standard HTML behavior where value is not reflected.
**Action:** Avoid `reflect: true` on frequently updating properties.
