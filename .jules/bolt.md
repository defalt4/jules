## 2024-05-18 - [StencilJS Form Input Performance]
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties (like `value` in text inputs) triggers expensive and unnecessary DOM attribute mutations on every single keystroke.
**Action:** Avoid `reflect: true` on properties that change frequently based on user input, like a text input's value, to prevent layout thrashing and keep form entry performant.
