## 2024-05-23 - Avoid reflect: true for high-frequency inputs
**Learning:** StencilJS `reflect: true` on props causes a DOM attribute update on every change. For inputs where the value changes on every keystroke, this causes unnecessary DOM thrashing.
**Action:** Default to `reflect: false` for `value` props in input components unless there is a specific CSS attribute selector requirement.
