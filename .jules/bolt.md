## 2026-02-21 - Avoiding Attribute Reflection for Inputs
**Learning:** Reflecting frequent property updates (like input `value`) to DOM attributes (`reflect: true`) is expensive and unnecessary for data binding. It causes attribute updates on every keystroke, which can trigger layout thrashing if attribute selectors are used, and adds overhead.
**Action:** Use `reflect: false` (default) for frequently changing properties unless styling depends on attribute selectors.
