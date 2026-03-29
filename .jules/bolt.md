## 2024-05-14 - StencilJS `reflect: true` on inputs
**Learning:** StencilJS components with `reflect: true` on frequently changing properties (like input `value`) trigger unnecessary DOM updates because every property change forces a write to the corresponding DOM attribute.
**Action:** Avoid `reflect: true` for frequently changing properties to prevent unnecessary DOM updates, provided no CSS relies on the attribute selector (e.g., `:host([value])`).
