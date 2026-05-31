## 2024-05-24 - Avoid reflecting high-frequency props to DOM attributes
**Learning:** Using `@Prop({ reflect: true })` on frequently updated text inputs causes expensive DOM attribute mutations on every keystroke, which degrades performance without functional benefit.
**Action:** Remove `reflect: true` on props that update frequently (like `value` on inputs) and do not need to be synchronized to DOM attributes for styling or external querying.
