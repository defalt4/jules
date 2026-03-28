## 2024-05-15 - [StencilJS: Avoid reflect: true on frequently changing props]
**Learning:** Using `reflect: true` on StencilJS `@Prop`s for frequently changing values like input values causes unnecessary DOM attribute updates on every keystroke, which can degrade performance.
**Action:** Avoid using `reflect: true` on frequently changing properties unless styling explicitly relies on the attribute.
