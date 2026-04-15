## 2024-05-24 - [Avoid reflect: true on frequently changing properties]
**Learning:** Using `reflect: true` on frequently changing properties, such as a text input's `value` attribute, causes significant performance issues due to excessive DOM updates blocking the main thread.
**Action:** Avoid using `reflect: true` for frequently changing properties, and rely on component state instead, especially for inputs. Check associated CSS to ensure no styles rely on these reflected attributes.
