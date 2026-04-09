## 2024-05-24 - [Avoid reflect: true on frequently changing properties]
**Learning:** In StencilJS, using `reflect: true` on properties that change frequently (like `value` on inputs) causes unnecessary DOM attribute updates on the host element, slowing down performance due to DOM writes.
**Action:** Remove `reflect: true` from such properties to prevent unnecessary DOM mutations and keep state internal to the component, avoiding performance bottlenecks.
