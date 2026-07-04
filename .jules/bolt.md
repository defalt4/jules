## 2024-05-24 - Removed reflect from frequently updated props
**Learning:** Using `@Prop({ reflect: true })` on frequently updated text properties (like `value` in inputs) triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance. Standard HTML `<input>` elements do not reflect the 'value' property back to the DOM attribute during typing.
**Action:** Avoid `reflect: true` on high-frequency props. Remove it to prevent synchronous DOM mutations on input.
