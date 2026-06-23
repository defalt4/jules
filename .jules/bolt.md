## 2024-05-24 - Avoid reflect: true on frequent Stencil Props
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties like a text input's `value` triggers unnecessary and expensive DOM attribute mutations on every single keystroke.
**Action:** Use standard `@Prop()` (or `{ mutable: true }`) for frequently changing values and only reflect properties that are needed for CSS styling or external DOM querying.
