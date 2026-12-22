Use Stripe’s prebuilt checkout form without sending customers to a separate checkout page.

## Create a session

Create a [Checkout Session](https://docs.stripe.com/checkout/embedded/quickstart) on your server with `ui_mode: 'embedded'`, line items and a return URL. Pass the session’s client secret to your page. This is different from a PaymentIntent client secret.

## Mount Checkout

Load Stripe as in [Getting started](/docs#add-the-payment-form). Import `EmbeddedCheckout` from `svelte-stripe` and mount it directly, without an `Elements` wrapper.

```svelte
{#if stripe && clientSecret}
  <EmbeddedCheckout {stripe} {clientSecret} />
{/if}
```

[Try the example](/examples/embedded-checkout) or [view the server and page code](https://github.com/joshnuss/svelte-stripe/tree/main/src/routes/examples/embedded-checkout).
