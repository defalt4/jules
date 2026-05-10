## 2025-03-05 - Optimize StencilJS Prop Reflection
**Learning:** In StencilJS, using `reflect: true` on a highly mutable property like a text input's `value` causes continuous unnecessary DOM writes (updating the HTML attribute every time a user types). This degrades rendering performance, especially since native input elements already manage their internal value state without needing attribute reflection.
**Action:** Remove `reflect: true` from frequently changing properties like form input values unless CSS specifically relies on the attribute selector (e.g., `:host([value])`).
