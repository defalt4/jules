## 2024-03-18 - Avoiding reflect: true for frequently changing properties
**Learning:** In StencilJS, using `reflect: true` on properties that change frequently (such as the `value` property on an input component) causes unnecessary DOM attribute updates on the host element for every keystroke. This can lead to performance degradation, especially in complex applications.
**Action:** Avoid using `reflect: true` for frequently changing properties unless there is a specific CSS or external requirement to select the element by its attribute. Ensure to check associated CSS styles before removal.
