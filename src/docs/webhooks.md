After the payment succeeds or fails, Stripe will send out a webhook, which can be used to provision or fulfill the purchase.

## Verify the signature

Verify the signature in the `stripe-signature` header against the raw request body before processing an event.

In SvelteKit 3, add `STRIPE_WEBHOOK_SECRET: {}` alongside `SECRET_STRIPE_KEY` in [your environment declarations](/docs#set-up-stripe). Set its value to the endpoint's signing secret in `.env`.

Here's an example of handling a `charge.succeeded` webhook with SvelteKit:

```javascript
// in src/routes/stripe/webhooks/+server.js
import Stripe from 'stripe'
import { error, json } from '@sveltejs/kit'
import { SECRET_STRIPE_KEY, STRIPE_WEBHOOK_SECRET } from '$app/env/private'

// init api client
const stripe = new Stripe(SECRET_STRIPE_KEY)

// endpoint to handle incoming webhooks
export async function POST({ request }) {
  // extract body
  const body = await request.text()

  // get the signature from the header
  const signature = request.headers.get('stripe-signature')

  // var to hold event data
  let event

  // verify it
  try {
    event = stripe.webhooks.constructEvent(body, signature, STRIPE_WEBHOOK_SECRET)
  } catch (err) {
    // signature is invalid!
    console.warn('⚠️  Webhook signature verification failed.', err.message)

    // return, because it's a bad request
    throw error(400, 'Invalid request')
  }

  // signature has been verified, so we can process events
  // full list of events: https://stripe.com/docs/api/events/list
  if (event.type == 'charge.succeeded') {
    // get data object
    const charge = event.data.object

    // TODO: fulfill the order here
    console.log(`✅ Charge succeeded ${charge.id}`)
  }

  // return a 200 with an empty JSON response
  return json({ received: true })
}
```

[View the example handler](https://github.com/joshnuss/svelte-stripe/tree/main/src/routes/examples/credit-card/webhooks)

## Test locally

In development mode, webhooks can be routed to your dev machine using [Stripe's CLI](https://stripe.com/docs/stripe-cli). Example:

```bash
stripe listen --forward-to localhost:5173/stripe/webhooks
```

For more information on webhooks, see [Stripe's Webhook Docs](https://stripe.com/docs/webhooks).
