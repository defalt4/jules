## 2025-03-05 - Avoid reflecting frequently updated text properties
**Learning:** Avoid using `@Prop({ reflect: true })` on frequently updated properties in StencilJS components (like `value` in text inputs) because it triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** When creating form inputs or other high-frequency update components in StencilJS, do not use `reflect: true` for the primary value prop unless explicitly required for CSS targeting or external framework integration that depends on the attribute.
