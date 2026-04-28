## 2024-05-24 - Unnecessary DOM writes with `reflect: true` in StencilJS
**Learning:** Using `@Prop({ reflect: true })` on frequently changing properties like an input's `value` causes unnecessary DOM writes (attribute updates) every time the user types. This triggers browser repaints/reflows.
**Action:** Remove `reflect: true` from high-frequency properties unless CSS attribute selectors (e.g., `:host([value])`) strictly require it for styling.
