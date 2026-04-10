## 2024-05-24 - Avoid reflect: true on StencilJS input value properties
**Learning:** Setting `reflect: true` on frequently changing properties like an input's `value` causes unnecessary and potentially expensive DOM updates on the host element for every keystroke. Stencil components using Shadow DOM often handle their visual state internally.
**Action:** Remove `reflect: true` from `@Prop()` decorators for properties that update on every user interaction unless specifically required for CSS attribute selectors or external library integrations.
