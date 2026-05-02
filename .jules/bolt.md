## 2024-03-24 - Avoid reflect: true on high-frequency StencilJS properties
**Learning:** Using `reflect: true` on high-frequency properties (like an input's `value` which changes on every keystroke) causes unnecessary DOM updates because Stencil synchronizes the property to a DOM attribute continuously.
**Action:** Avoid `reflect: true` for state that changes frequently but doesn't need to be targeted by CSS selectors or read back from the DOM attribute by external scripts. Remove it and update tests to ensure behavior correctness.
