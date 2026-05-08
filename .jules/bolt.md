## 2024-05-24 - Unnecessary DOM mutations with StencilJS reflect: true
**Learning:** Using `reflect: true` on StencilJS `@Prop` decorators for frequent user input properties (like `value` on a text input) causes unnecessary and expensive DOM mutations on every keystroke, even when the attribute reflection isn't needed for styling or external querying.
**Action:** Remove `reflect: true` from such properties unless strictly required, to keep DOM operations minimal.
