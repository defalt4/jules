## 2024-03-25 - Avoid `reflect: true` on frequently changing properties in StencilJS
**Learning:** Using `@Prop({ reflect: true })` on frequently changing properties like an input's `value` causes unnecessary DOM attribute updates (writes) on every keystroke, leading to performance degradation and layout thrashing without any real benefit.
**Action:** Avoid using `reflect: true` on input values unless absolutely required for CSS attribute selectors. Use standard line comments to explain the removal.
