## 2026-02-18 - Avoid reflect: true on frequent updates
**Learning:** Found `reflect: true` on `ui-input`'s `value` prop, which triggers DOM attribute updates on every keystroke. This is unnecessary overhead for high-frequency state.
**Action:** Audit all new components for `reflect: true` on properties that change rapidly (like inputs, scroll positions). Only use it for configuration that needs to be selectable via CSS or accessible via `getAttribute`.
