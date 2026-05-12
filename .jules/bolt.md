## 2025-05-12 - Prevent Excessive DOM Updates on Input
**Learning:** Using `@Prop({ reflect: true })` on frequently updated properties like `value` in StencilJS text inputs causes expensive and unnecessary DOM attribute updates on every keystroke, which can significantly degrade performance during user typing.
**Action:** Remove `reflect: true` from frequently updated string properties bound to text inputs to prevent unnecessary DOM mutations.
