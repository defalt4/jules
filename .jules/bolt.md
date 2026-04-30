## 2024-05-24 - Remove `reflect: true` from frequently updated StencilJS `@Prop`s
**Learning:** Removing `reflect: true` from frequently updated StencilJS `@Prop` decorators (like text inputs) prevents unnecessary synchronous DOM attribute updates, boosting performance during fast updates like keystrokes.
**Action:** Always consider the necessity of `reflect: true` for state that changes often. Remove it unless CSS specifically targets the attribute.
