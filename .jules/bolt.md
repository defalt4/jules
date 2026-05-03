## 2024-05-24 - Removed `reflect: true` on ui-input's value property
**Learning:** `reflect: true` on frequently updated properties like an input's `value` causes unnecessary DOM mutations on every keystroke, which is a performance bottleneck in StencilJS components.
**Action:** Avoid using `reflect: true` for frequently changing state, unless the attribute is strictly required for external CSS attribute selectors or integration purposes.
