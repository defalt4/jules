## 2024-05-24 - [Avoid reflect: true on frequent updates]
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties (like `value` in text inputs) triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Avoid using `reflect: true` on properties that update frequently, like input values.
