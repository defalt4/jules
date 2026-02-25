## 2024-05-22 - StencilJS Attribute Reflection Performance
**Learning:** In StencilJS, using `reflect: true` on properties like `value` in input components causes the property value to be synchronized to the DOM attribute on every change. For high-frequency inputs, this causes unnecessary DOM attribute thrashing and layout thrashing, which can degrade performance.
**Action:** Avoid `reflect: true` for frequently changing properties unless the attribute is explicitly needed for CSS styling (e.g., `:host([value])`) or accessibility. Always check associated CSS before removing reflection.
