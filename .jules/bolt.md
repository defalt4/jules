## 2023-10-25 - Avoid `reflect: true` on frequently updated Props
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties (like `value` in text inputs) triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Remove `reflect: true` from such properties to keep the state internal and avoid DOM thrashing.