## 2024-05-22 - [Avoid Reflection for Frequent Updates]
**Learning:** In StencilJS components, using `reflect: true` on frequently changing properties like `value` causes expensive DOM attribute updates on every change (e.g. keystroke).
**Action:** Always inspect `@Prop()` decorators for `reflect: true` on hot paths and remove it unless strictly necessary for styling or accessibility.
