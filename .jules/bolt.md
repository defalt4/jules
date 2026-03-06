## 2024-05-14 - StencilJS DOM Reflection on Inputs
**Learning:** Using `@Prop({ reflect: true })` on frequently changing properties like an input's `value` causes a DOM attribute write on every keystroke, which is expensive and unnecessary (native inputs don't do this).
**Action:** Never use `reflect: true` on properties that update rapidly from user input unless explicitly required by styling or external query selectors.
