<script lang="ts">
  import type { Stripe } from '@stripe/stripe-js'
  import {
    Address,
    Card,
    CardNumber,
    Elements,
    EmbeddedCheckout,
    ExpressCheckout,
    LinkAuthenticationElement,
    PaymentElement
  } from '../src/lib/index.js'

  let { stripe, required }: { stripe: Stripe; required: boolean } = $props()
</script>

<Elements
  {stripe}
  mode="payment"
  amount={1200}
  currency="usd"
  allowedPaymentMethodTypes={['card']}
  disallowedCardBrands={['visa']}
  disallowedCardFundingTypes={['prepaid']}
  paymentMethodOptions={{
    card: { installments: { enabled: true }, require_cvc_recollection: true }
  }}
  onupdateend={(event) => event.error?.message}
>
  <Address
    mode="billing"
    fields={{ phone: required ? 'always' : 'auto' }}
    validation={{ phone: { required: required ? 'always' : 'never' } }}
  />
  <PaymentElement
    layout={{ type: 'accordion', paymentMethodLogoPosition: 'end' }}
    defaultValues={{ paymentMethods: { payto: { usePayId: true } } }}
    walletOptions={{ emailRequired: true }}
    onavailablepaymentmethodschange={(event) => event.paymentMethods?.card?.available}
    onfieldchange={(event) => event.fieldId}
  />
  <ExpressCheckout
    buttonTheme={{ klarna: 'outlined', applePay: 'black' }}
    buttonType={{ klarna: 'continue' }}
    onavailablepaymentmethodschange={(event) => event.paymentMethods?.klarna?.available}
  />
  <LinkAuthenticationElement onloaderror={(event) => event.error.message} />
  <Card onnetworkschange={(event) => event.networks?.length} />
  <CardNumber
    onnetworkschange={(event) => !event.loading && event.networks.length}
    onloaderror={(event) => event.error.message}
  />
</Elements>

<EmbeddedCheckout {stripe} fetchClientSecret={async () => 'session_secret'} />
