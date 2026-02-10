## 2026-02-10 - [Performance] Avoid reflect: true for frequently changing properties
**Learning:** Using `reflect: true` on StencilJS component properties that change frequently (like input values) causes constant DOM attribute updates, leading to layout thrashing and performance degradation.
**Action:** Avoid `reflect: true` for properties that update on every user interaction (e.g., input values). Use it only for configuration or state that needs to be mirrored to the DOM for styling or accessibility.
