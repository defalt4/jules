## 2024-05-24 - StencilJS Prop Reflection Bottleneck
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties (like `value` in text inputs) in StencilJS components triggers unnecessary and expensive DOM attribute mutations on every keystroke, severely degrading performance.
**Action:** Avoid `reflect: true` for frequently changing state like input values; only reflect state that is needed for CSS styling or external DOM queries where frequent updates are not expected.
