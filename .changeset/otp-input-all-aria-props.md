---
"@ui-sdk/react": patch
"@ui-sdk/vue": patch
"@ui-sdk/svelte": patch
"@ui-sdk/solid": patch
"@ui-sdk/web": patch
---

Every `aria-*` prop on `OTPInput` goes to its input, which is what takes focus and is named, not only the naming ones: `aria-busy`, `aria-required` and the rest landed on the root.
