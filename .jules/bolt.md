## 2024-05-17 - Prevent unnecessary DOM attribute updates in StencilJS components
**Learning:** In StencilJS, using `reflect: true` on properties that change frequently (like input `value`) causes unnecessary and potentially expensive DOM updates by writing the attribute back to the DOM element on every keypress.
**Action:** Remove `reflect: true` for frequently changing properties, and rely on property data-binding instead to improve performance.
