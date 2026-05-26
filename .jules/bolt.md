## 2024-05-24 - Remove reflect: true on frequently updated props
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties like `value` in text inputs triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Avoid `reflect: true` on properties that change frequently based on user input, like input values.
