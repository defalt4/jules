## 2026-02-08 - Stencil Prop Reflection
**Learning:** Using `reflect: true` on frequently changing properties like `value` in Stencil components causes unnecessary DOM updates and attribute thrashing.
**Action:** Default to `reflect: false` for high-frequency props unless attribute styling is required.
