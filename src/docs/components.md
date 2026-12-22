Import these components from `svelte-stripe`. Pass Stripe options directly as props and use callbacks such as `onchange` to listen for events.

## Checkout

- [Elements](/docs#add-the-payment-form) provides Stripe context to the fields inside it. Use `bind:elements` to access the group.
- [PaymentElement](/docs/payment-element) displays available payment methods in one form.
- [ExpressCheckout](/docs/payment-methods#wallet-buttons) shows eligible wallet buttons.
- [EmbeddedCheckout](/docs/embedded-checkout) mounts an entire Checkout Session without an Elements wrapper.

## Customer details

- [LinkAuthenticationElement](/docs/payment-element#link-authentication) collects an email for Link.
- [Address](/examples/payment-element) collects a billing or shipping address.

## Card fields

- [Card](https://docs.stripe.com/js/elements_object/create_element?type=card) collects all card details in one field.
- [CardNumber](/docs/payment-methods#credit-cards) collects the card number.
- [CardExpiry](/docs/payment-methods#credit-cards) collects the expiration date.
- [CardCvc](/docs/payment-methods#credit-cards) collects the security code.

## Other payment methods

- [Iban](/docs/payment-methods#sepa) collects an account number for SEPA Direct Debit.
- [PaymentMethodMessaging](/examples/payment-method-messaging) shows installment options before checkout.
