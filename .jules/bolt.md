## 2024-05-24 - Optimize StencilJS Prop Reflection
**Learning:** Using @Prop({ reflect: true }) on frequently updated properties like 'value' in inputs triggers unnecessary and expensive DOM attribute mutations on every keystroke.
**Action:** Avoid reflect: true on high-frequency props. Keep state internal to avoid layout thrashing.
