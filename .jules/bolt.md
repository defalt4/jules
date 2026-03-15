## 2024-03-15 - StencilJS DOM Update Optimization
**Learning:** Using `@Prop({ reflect: true })` on frequently updating properties, such as a text input's `value`, causes unnecessary and expensive DOM attribute updates on every single keystroke.
**Action:** Remove `reflect: true` from frequently changing component properties in StencilJS to prevent unnecessary DOM mutations and improve runtime performance. Only reflect state that is needed for external CSS attribute selectors or standard HTML form submissions.
