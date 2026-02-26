# Bolt's Journal ⚡

## 2024-05-22 - Stencil Input Reflection
**Learning:** In StencilJS, `reflect: true` on high-frequency inputs (like `value`) triggers a DOM update on every keystroke, causing unnecessary layout thrashing. Removing it aligns with native input behavior.
**Action:** Always audit `reflect: true` on mutable props in Stencil components. Use `reflect: false` (default) unless attribute mirroring is strictly required for CSS styling.

## 2024-05-22 - Playwright Shadow DOM Ambiguity
**Learning:** `get_by_placeholder` matches both the Stencil host component (if it has the prop) and the internal input element, causing "strict mode violation".
**Action:** Use `get_by_role('textbox')` or pierce the shadow DOM explicitly to target the actual input element when verifying input behavior.
