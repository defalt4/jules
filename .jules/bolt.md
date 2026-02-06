## 2026-02-06 - Avoid reflect: true for High-Frequency Inputs
**Learning:** Using `reflect: true` on properties like `value` in StencilJS components causes synchronous attribute updates on the host element for every change. For high-frequency events like typing, this causes unnecessary DOM operations and can degrade performance.
**Action:** Only use `reflect: true` when the attribute is needed for CSS selectors or accessibility that relies on the attribute presence on the host element. Avoid it for internal state or data passed to children.
