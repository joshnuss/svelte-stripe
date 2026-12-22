<script lang="ts">
  import { onMount } from 'svelte'
  import { loadStripe } from '@stripe/stripe-js'
  import { PUBLIC_STRIPE_KEY } from '$app/env/public'
  import Address from './Address.svelte'
  import type { Stripe } from '@stripe/stripe-js'

  let stripe = $state<Stripe | null>()
  let error = $state<string | null>()
  let processing = $state(false)
  let email = $state('jsmith@example.com')
  let name = $state('John Smith')
  let billingAddress = $state({
    line1: '123 Main',
    line2: 'Apt 100',
    state: 'CA',
    city: 'Los Angeles',
    country: 'US',
    postal_code: '1000'
  })
  let shippingAddress = $state({
    line1: '123 Main',
    line2: 'Apt 100',
    state: 'CA',
    city: 'Los Angeles',
    country: 'US',
    postal_code: '1000'
  })

  onMount(async () => {
    stripe = await loadStripe(PUBLIC_STRIPE_KEY)

    // check if ?error=true query string is set
    const searchParams = new URLSearchParams(window.location.search)

    error = searchParams.get('error')
  })

  /**
   * Ask the server to create an Afterpay or Clearpay PaymentIntent.
   * @returns {Promise<string>} Client secret for confirming the payment.
   */
  async function createPaymentIntent() {
    // create payment intent
    const response = await fetch('/examples/afterpay-clearpay/payment-intent', {
      method: 'POST',
      headers: { 'content-type': 'application/json' }
    })

    const { clientSecret } = await response.json()

    return clientSecret
  }

  /**
   * Send billing and shipping details to Stripe before redirecting for approval.
   * @param {SubmitEvent} event Checkout form submission.
   */
  async function submit(event: SubmitEvent) {
    event.preventDefault()

    // avoid processing duplicates
    if (processing || !stripe) return

    processing = true

    // create payment intent server side
    const clientSecret = await createPaymentIntent()

    // confirm payment with stripe
    const result = await stripe.confirmAfterpayClearpayPayment(clientSecret, {
      payment_method: {
        billing_details: {
          name,
          email,
          address: billingAddress
        }
      },
      shipping: {
        name,
        address: shippingAddress
      },
      return_url: `${window.location.origin}/examples/afterpay-clearpay/return`
    })

    // log results, for debugging
    console.log({ result })

    if (result.error) {
      // payment failed, notify user
      error = result.error.message
      processing = false
    }
  }
</script>

<h1>Afterpay/Clearpay Example</h1>

<nav>
  <a
    href="https://github.com/joshnuss/svelte-stripe/tree/main/src/routes/examples/afterpay-clearpay"
    >View code</a
  >
</nav>

{#if error}
  <p class="error">Payment failed. Please try again.</p>
{/if}

<form onsubmit={submit}>
  <Address legend="Billing" bind:address={billingAddress}>
    <label for="name"> Name </label>
    <input id="name" bind:value={name} required />
    <label for="email"> Email </label>
    <input type="email" id="email" bind:value={email} required />
  </Address>

  <Address legend="Shipping" bind:address={shippingAddress} />

  <button disabled={processing}>
    {#if processing}
      Processing...
    {:else}
      Pay with Afterpay/Clearpay
    {/if}
  </button>
</form>

<style>
  .error {
    color: tomato;
    margin: 2rem 0 0;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 2rem 0;
  }

  form :global(input),
  :global(.input),
  form :global(select) {
    border: solid 1px var(--gray-color);
    padding: 1rem;
    border-radius: 5px;
    background: white;
  }

  button {
    padding: 1rem;
    border-radius: 5px;
    border: solid 1px #ccc;
    color: white;
    background: var(--link-color);
    font-size: 1.2rem;
    margin: 1rem 0;
  }
</style>
