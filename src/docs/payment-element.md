Let customers choose from the payment methods available for their currency, location and device.

## Confirm a payment

Start with the [payment form](/docs#add-the-payment-form). Add these declarations and the submit handler inside its script. Create a page at `/return` for customers returning from Stripe.

```typescript
import type { StripeElements } from '@stripe/stripe-js'

let elements = $state<StripeElements>()
let busy = $state(false)
let message = $state<string>()

async function submit(event: SubmitEvent) {
  event.preventDefault()
  if (!stripe || !elements || busy) return
  busy = true
  try {
    const { error } = await elements.submit()
    if (error) {
      message = error.message
      return
    }
    const result = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: `${location.origin}/return` }
    })
    message = result.error.message
  } finally {
    busy = false
  }
}
```

Replace the original `Elements` block with a form. Bind the Elements instance so the handler can validate the fields before confirmation.

```svelte
{#if stripe && clientSecret}
  <Elements {stripe} {clientSecret} bind:elements>
    <form onsubmit={submit}>
      <PaymentElement />
      <button disabled={busy}>Pay</button>
      {#if message}<p role="alert">{message}</p>{/if}
    </form>
  </Elements>
{/if}
```

Check the [payment status](https://docs.stripe.com/payments/payment-intents/verifying-status) on return. A redirect alone does not confirm that the payment succeeded.

## Link authentication

Import `LinkAuthenticationElement` and `Address` from `svelte-stripe`. Add them alongside `PaymentElement` in the same form to collect an email for Link and a billing address.

```svelte
<LinkAuthenticationElement />
<PaymentElement />
<Address mode="billing" />
```

[Try the example](/examples/payment-element) or [view the source](https://github.com/joshnuss/svelte-stripe/tree/main/src/routes/examples/payment-element).
