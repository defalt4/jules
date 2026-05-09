## 2025-03-01 - Prevent unnecessary DOM writes in StencilJS components
**Learning:** `reflect: true` on frequently updated `@Prop`s (like `value` in an input) causes unnecessary DOM writes on every change in StencilJS. This should be avoided unless explicitly required for CSS selectors (e.g., `ui-input[value="something"]`).
**Action:** When creating or optimizing StencilJS components, avoid `reflect: true` for stateful properties that update frequently on user interaction, like `value`, `checked`, etc.
