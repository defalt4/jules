## 2025-02-27 - StencilJS Input Reflection Overhead
**Learning:** In StencilJS, using `reflect: true` on high-frequency properties like `input.value` causes a DOM write on every keystroke, which is a significant performance anti-pattern.
**Action:** Always check `ui-input` and similar components for `reflect: true` on `value` or other rapidly changing props and remove it to prevent unnecessary layout thrashing.
