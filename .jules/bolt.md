## 2024-05-15 - [Optimize ui-input property reflection]
**Learning:** Using `reflect: true` on frequently updating properties (like an input's value on every keystroke) causes unnecessary and expensive DOM attribute updates, leading to rendering overhead in StencilJS components.
**Action:** Always avoid `reflect: true` for frequently changing properties unless there is a specific CSS dependency (like styling based on attribute presence). Verified by checking associated CSS.
