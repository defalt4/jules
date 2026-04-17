## 2024-05-24 - Avoid reflect: true for frequently changing Stencil properties
**Learning:** In StencilJS, using `reflect: true` on properties that change frequently (like input values) causes unnecessary, expensive DOM attribute updates on every change.
**Action:** Remove `reflect: true` for state-like properties to prevent performance bottlenecks unless attribute reflection is strictly required for external CSS styling or integration.
