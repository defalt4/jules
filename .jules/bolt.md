## 2025-03-01 - Avoid reflect: true on StencilJS inputs
**Learning:** Using @Prop({ reflect: true }) on frequently updated properties like a text input's `value` triggers expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Only use reflect: true for properties that act as CSS selectors or configure high-level component state, not for high-frequency user inputs.
