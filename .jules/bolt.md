## 2024-05-24 - StencilJS reflect: true Performance Penalty
**Learning:** Using reflect: true on frequently updated properties like 'value' triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Avoid reflect: true for high-frequency input properties; use standard properties without reflection.
