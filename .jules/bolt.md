## 2025-05-18 - StencilJS Reflection Performance
**Learning:** Using `reflect: true` on frequently changing properties (like `value` in inputs) causes unnecessary DOM attribute updates on every keystroke, leading to layout thrashing.
**Action:** Default to `reflect: false` (the default) for high-frequency properties unless attribute mirroring is strictly required for CSS styling.
