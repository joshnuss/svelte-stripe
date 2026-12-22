Use these examples for individual payment methods. For a form that adapts to the customer, start with [Payment Element](/docs/payment-element).

## Credit cards

These use the `<CardNumber>`, `<CardExpiry>` and `<CardCvc>` components:

```svelte
<Elements {stripe}>
  <form onsubmit={submit}>
    <CardNumber bind:element={cardElement} />
    <CardExpiry />
    <CardCvc />

    <button>Pay</button>
  </form>
</Elements>
```

When the form submits, pass `cardElement` to [`stripe.confirmCardPayment()`](https://stripe.com/docs/js/payment_intents/confirm_card_payment):

```javascript
const result = await stripe.confirmCardPayment(clientSecret, {
  payment_method: { card: cardElement }
})
```

[code](https://github.com/joshnuss/svelte-stripe/tree/main/src/routes/examples/credit-card)
[demo](/examples/credit-card)

## Wallet buttons

Use `ExpressCheckout` to display Google Pay or Apple Pay when available. The currency and amount must match the payment intent you create on the server.

```svelte
<Elements {stripe} mode="payment" currency="usd" amount={1099} bind:elements>
  <ExpressCheckout
    onclick={click}
    onconfirm={confirm}
    buttonHeight={50}
    buttonTheme={{ googlePay: 'white' }}
    buttonType={{ googlePay: 'donate' }}
    paymentMethodOrder={['googlePay', 'link']}
  />
</Elements>
```

Handle the `onclick` event to add line items:

```javascript
async function click(event) {
  const options = {
    emailRequired: true,
    phoneNumberRequired: true,
    lineItems: [
      {
        name: 'Rad T-Shirt',
        amount: 1099
      }
    ]
  }

  event.resolve(options)
}
```

Then handle the `onconfirm` event to complete the payment:

```javascript
async function confirm(event) {
  let result = await elements.submit()

  if (result.error) {
    // validation failed, notify user
    error = result.error
    return
  }

  // create payment intent server side
  const clientSecret = await createPaymentIntent()
  const return_url = new URL('/examples/express-checkout/thanks', window.location.origin).toString()

  // confirm payment with stripe
  result = await stripe.confirmPayment({
    elements,
    clientSecret,
    confirmParams: {
      return_url
    }
  })

  if (result.error) {
    // payment failed, notify user
    error = result.error
  } else {
    // payment succeeded, redirect to "thank you" page
    goto('/examples/express-checkout/thanks')
  }
}
```

[code](https://github.com/joshnuss/svelte-stripe/tree/main/src/routes/examples/express-checkout)
[demo](/examples/express-checkout)

## SEPA

To process SEPA debits, use the `<Iban>` component:

```svelte
<Elements {stripe}>
  <form onsubmit={submit}>
    <input name="name" bind:value={name} placeholder="Name" />

    <!-- customize the list of countries, or use "SEPA" to allow all supported countries -->
    <Iban supportedCountries={['SEPA']} bind:element={ibanElement} />

    <button>Pay</button>
  </form>
</Elements>
```

To process the payment use [`stripe.confirmSepaDebitPayment()`](https://stripe.com/docs/js/payment_intents/confirm_sepa_debit_payment):

```javascript
const result = await stripe.confirmSepaDebitPayment(clientSecret, {
  payment_method: {
    sepa_debit: ibanElement,
    billing_details: {
      name,
      email
    }
  }
})
```

[code](https://github.com/joshnuss/svelte-stripe/tree/main/src/routes/examples/sepa)
[demo](/examples/sepa)

## iDEAL

Enable iDEAL in your Stripe Dashboard and create a payment intent in euros. Use [Payment Element](/docs/payment-element) to show iDEAL to eligible customers and supply a return URL for the bank redirect.
