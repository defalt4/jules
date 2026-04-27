## 2024-05-24 - Unnecessary DOM Updates in StencilJS Inputs
**Learning:** Using `reflect: true` on high-frequency updating props (like the `value` property of a text input component) in StencilJS causes unnecessary DOM mutations on every keystroke. Stencil updates the attribute on the host element, which triggers layout recalculations and degrades typing performance, especially on slower devices.
**Action:** Avoid `reflect: true` for frequently changing properties unless specifically required for CSS attribute selectors or external integrations.
