## 2024-05-24 - Avoid reflect: true on frequently changing properties
**Learning:** Using `reflect: true` on StencilJS `@Prop` for frequently changing properties, like `value` in input fields, causes unnecessary DOM updates and repaints on the host element for every keystroke.
**Action:** Remove `reflect: true` for state-like properties that update rapidly unless there is a specific need for CSS attribute selectors to match against them.
