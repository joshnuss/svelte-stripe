---
'svelte-stripe': major
---

Upgrade `@stripe/stripe-js` to `^10.5.1` and replace the removed `Ideal` component with `PaymentElement` in your checkout. `EmbeddedCheckout` now uses `createEmbeddedCheckoutPage`.

Expose payment method availability, payment field changes, card network and loading events, and typed update errors. Address fields and validation now respond to prop changes.
