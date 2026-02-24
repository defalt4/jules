## 2025-03-01 - Avoid reflect: true for inputs
**Learning:** Using `reflect: true` on input values triggers unnecessary DOM updates on every keystroke, which can degrade performance in StencilJS components.
**Action:** Avoid `reflect: true` for frequently changing properties like `value` unless strictly necessary for styling or accessibility.
