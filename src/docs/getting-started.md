Build a checkout with SvelteKit and Stripe Elements. Start with test keys so you can try payments without moving money.

## Installation

Run this command in your SvelteKit project:

```bash
pnpm add stripe @stripe/stripe-js svelte-stripe
```

Use `svelte-stripe` for the components, `@stripe/stripe-js` in the browser and `stripe` on the server.

## Set up Stripe

Copy your [test API keys](https://dashboard.stripe.com/test/apikeys) into the `.env` file at the root of your project.

```bash
PUBLIC_STRIPE_KEY=pk_test_...
SECRET_STRIPE_KEY=sk_test_...
```

Keep the secret key on the server. Never give it a `PUBLIC_` prefix or commit it to source control.

In SvelteKit 3, declare both keys in `src/env.ts`. Only the publishable key should reach the browser.

```typescript
import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
  PUBLIC_STRIPE_KEY: { public: true, static: true },
  SECRET_STRIPE_KEY: {}
})
```

## Create a payment intent

Create `src/routes/payment-intent/+server.ts`. Set the amount on the server so a customer cannot change the price. This example charges $20 in US dollars.

```typescript
import { json } from '@sveltejs/kit'
import Stripe from 'stripe'
import { SECRET_STRIPE_KEY } from '$app/env/private'

const stripe = new Stripe(SECRET_STRIPE_KEY)

export async function POST() {
  const intent = await stripe.paymentIntents.create({
    amount: 2000,
    currency: 'usd',
    automatic_payment_methods: { enabled: true }
  })
  return json({ clientSecret: intent.client_secret })
}
```

## Add the payment form

In `src/routes/+page.svelte`, load Stripe in the browser. Wait for both Stripe and the client secret before mounting `Elements`.

```svelte
<script lang="ts">
  import { onMount } from 'svelte'
  import { loadStripe, type Stripe } from '@stripe/stripe-js'
  import { Elements, PaymentElement } from 'svelte-stripe'
  import { PUBLIC_STRIPE_KEY } from '$app/env/public'

  let stripe = $state<Stripe | null>(null)
  let clientSecret = $state<string>()

  onMount(async () => {
    stripe = await loadStripe(PUBLIC_STRIPE_KEY)
    const res = await fetch('/payment-intent', { method: 'POST' })
    clientSecret = (await res.json()).clientSecret
  })
</script>

{#if stripe && clientSecret}
  <Elements {stripe} {clientSecret}>
    <PaymentElement />
  </Elements>
{/if}
```

## Test a payment

Follow the [Payment Element guide](/docs/payment-element) to add a submit button, or open the [working example](/examples/payment-element). Use card number `4242 4242 4242 4242`, any future expiration date and any three-digit CVC.

Try a [declined test card](https://docs.stripe.com/testing#declined-payments) next. Before you fulfill an order, confirm payment on the server using [webhooks](/docs/webhooks).
