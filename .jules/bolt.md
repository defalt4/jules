## 2024-05-24 - [Avoid reflect: true on frequent inputs]
**Learning:** Using `reflect: true` on StencilJS component properties that change frequently (like the `value` of an input element) causes unnecessary DOM updates because the attribute is written back to the host element on every keystroke.
**Action:** Remove `reflect: true` from frequently changing properties such as input values to prevent unnecessary DOM mutations and improve performance.
