## 2025-03-05 - Avoid reflect: true for frequently changing properties in StencilJS
**Learning:** Using `reflect: true` on frequently changing `@Prop()` properties like `value` in form inputs causes unnecessary DOM attribute updates on the host element, which degrades performance without adding value.
**Action:** Remove `reflect: true` from such properties and only use it when CSS attribute selectors or external JavaScript specifically require reflecting the property to an HTML attribute.
