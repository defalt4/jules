## 2026-02-01 - Avoid prop reflection on frequently updated inputs
**Learning:** Using `reflect: true` on input `value` props causes unnecessary DOM attribute updates on every keystroke. This is an anti-pattern for controlled inputs where the attribute value doesn't need to be mirrored to the DOM.
**Action:** Default to `reflect: false` for high-frequency state like input values unless attribute styling is strictly required.
