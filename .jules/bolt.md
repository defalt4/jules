## 2025-03-09 - StencilJS Prop Reflection Bottleneck
**Learning:** Using `@Prop({ reflect: true })` on frequently updated text input properties (like `value`) triggers unnecessary and expensive DOM attribute mutations on every keystroke, which can significantly degrade typing performance and increase main thread work.
**Action:** Avoid `reflect: true` on high-frequency input properties. Only reflect properties that are needed for external styling or querying, and keep internal state changes like text input values confined to the component's internal state.
