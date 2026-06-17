## 2024-06-17 - Unnecessary `reflect: true` on `ui-input`
**Learning:** StencilJS's `@Prop({ reflect: true })` on frequently updated properties (like `value` in text inputs) triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Remove `reflect: true` from the `value` property in `ui-input.tsx` to optimize performance. Update spec tests to ensure they don't expect the `value` attribute to reflect in the DOM on property change.
