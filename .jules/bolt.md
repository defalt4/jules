## 2025-03-05 - [Unnecessary DOM mutations via reflect: true]
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties (like `value` in text inputs) in StencilJS components triggers unnecessary and expensive DOM attribute mutations on every single keystroke, significantly degrading performance.
**Action:** Always avoid `reflect: true` on high-frequency update properties like `value`, `checked`, etc. unless strictly necessary for external CSS targeting or form integration.
