## 2024-05-24 - [Remove redundant DOM writes in StencilJS]
**Learning:** Using `reflect: true` on frequently updating properties like a text input's `value` causes unnecessary DOM attribute updates on every keystroke, which can degrade performance without providing a functional benefit since the component uses shadow DOM and internal state.
**Action:** Avoid using `reflect: true` on StencilJS component properties that map to native input values, particularly inside shadow DOM, unless explicitly required for external CSS attribute selectors.
