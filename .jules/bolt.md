## 2025-05-23 - StencilJS Attribute Reflection on Inputs
**Learning:** Stencil's `reflect: true` on input values causes unnecessary DOM attribute updates on every keystroke. This is an anti-pattern for frequently changing values where property binding is sufficient.
**Action:** Avoid `reflect: true` for `value` props in input-like components unless attribute styling is strictly required.
