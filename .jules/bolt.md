## 2025-03-05 - StencilJS DOM Updates

**Learning:** Using `reflect: true` on frequently changing properties like `value` in StencilJS components (e.g., `<ui-input>`) causes unnecessary and expensive DOM attribute updates on every keystroke, leading to performance degradation.
**Action:** Remove `reflect: true` for frequently changing properties, and rely on internal property state for data binding, while ensuring tests assert that the DOM attribute remains unchanged.
