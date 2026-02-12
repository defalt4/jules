## 2026-02-12 - [StencilJS Reflection Overhead]
**Learning:** `reflect: true` on StencilJS component properties causes a DOM attribute update on every property change. For high-frequency updates (e.g., input `value` on every keystroke), this triggers unnecessary browser layout/paint operations and degrades performance.
**Action:** Avoid `reflect: true` for frequently changing properties like input values. Use component properties for data access instead of relying on DOM attributes.
