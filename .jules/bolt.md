## 2024-05-24 - Avoid reflect: true on frequent inputs
**Learning:** Using @Prop({ reflect: true }) on frequently updated properties like 'value' in text inputs triggers unnecessary and expensive DOM attribute mutations on every keystroke, degrading performance.
**Action:** Remove reflect: true for input values and use standard state management.
