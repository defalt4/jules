## 2024-05-24 - Unnecessary attribute reflection on frequently changing props
**Learning:** StencilJS `@Prop({ reflect: true })` on frequently changing properties like an input `value` causes continuous, unnecessary DOM attribute updates on the host element whenever the user types, negatively impacting performance.
**Action:** Remove `reflect: true` from frequently changing properties in Stencil components unless specifically required by attribute-based CSS selectors or external DOM query reliance.
