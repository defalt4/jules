## 2024-05-24 - [Avoid `reflect: true` on frequently changing properties in StencilJS]
**Learning:** Using `reflect: true` on properties that change frequently (like input values) in StencilJS causes unnecessary DOM attribute updates and can negatively impact performance.
**Action:** Avoid `reflect: true` for frequently changing properties unless it's strictly necessary for CSS attribute selectors or external DOM querying.
