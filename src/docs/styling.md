Match your payment form to your site with Stripe’s [Appearance API](https://docs.stripe.com/elements/appearance-api).

## Themes and colors

Pass `appearance` to the parent `Elements` component. Stripe applies it to the supported fields inside the form.

```svelte
<Elements
  {stripe}
  {clientSecret}
  appearance={{
    theme: 'flat',
    labels: 'floating',
    variables: { colorPrimary: '#6034d4' },
    rules: { '.Input': { border: '1px solid #5d576e' } }
  }}
>
  <PaymentElement />
</Elements>
```

## Card fields

Individual card fields use the [style option](https://docs.stripe.com/js/appendix/style) instead. Apply layout and spacing to your own wrapper outside the iframe.

```svelte
<CardNumber style={{ base: { fontSize: '16px', color: '#231b36' } }} />
```
