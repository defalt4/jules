## 2024-05-14 - Removed `reflect: true` from `ui-input` value
**Learning:** In StencilJS, using `reflect: true` on frequently changing properties like an input's `value` causes unnecessary DOM attribute updates on every keystroke, which can lead to performance bottlenecks. It is often unnecessary since the component manages its internal state regardless.
**Action:** Avoid `reflect: true` for frequently updated properties unless CSS attribute selectors specifically rely on them. Check associated CSS before removing.
