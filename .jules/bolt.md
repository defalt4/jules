## 2024-03-24 - Avoid reflect: true on StencilJS input components
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties (like `value` in text inputs) triggers unnecessary and expensive DOM attribute mutations on every keystroke, severely degrading performance.
**Action:** Use standard `@Prop()` without `reflect: true` for frequently changing state that doesn't need to be read from the DOM attribute externally. Ensure tests are added to verify non-reflection behavior.
