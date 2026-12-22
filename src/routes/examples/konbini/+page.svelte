<script lang="ts">
  import { onMount } from 'svelte'
  import { loadStripe } from '@stripe/stripe-js'
  import { PUBLIC_STRIPE_KEY_JP } from '$app/env/public'
  import type { Stripe } from '@stripe/stripe-js'

  let stripe = $state<Stripe | null>()
  let error = $state<string | null>()
  let processing = $state(false)
  let email = $state<string>('')
  let name = $state<string>('')
  let phone = $state<string>('')

  onMount(async () => {
    stripe = await loadStripe(PUBLIC_STRIPE_KEY_JP)
  })

  /**
   * Ask the server to create a Konbini PaymentIntent.
   * @returns {Promise<string>} Client secret for confirming the payment.
   */
  async function createPaymentIntent() {
    // create payment intent
    const response = await fetch('/examples/konbini/payment-intent', {
      method: 'POST',
      headers: { 'content-type': 'application/json' }
    })

    const { clientSecret } = await response.json()

    return clientSecret
  }

  /**
   * Confirm the Konbini order so the customer can pay at a convenience store.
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
    const result = await stripe.confirmKonbiniPayment(clientSecret, {
      payment_method: {
        billing_details: {
          name,
          email
        }
      },
      payment_method_options: {
        konbini: {
          confirmation_number: phone?.replace(/\D/g, '')
        }
      }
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

<h1>Konbini Example</h1>

<nav>
  <a href="https://github.com/joshnuss/svelte-stripe/tree/main/src/routes/examples/konbini"
    >View code</a
  >
</nav>

{#if error}
  <p class="error">Payment failed. Please try again.</p>
{/if}

<form onsubmit={submit}>
  <input
    name="name"
    bind:value={name}
    placeholder="Name"
    type="text"
    required
    disabled={processing}
  />
  <input
    name="email"
    bind:value={email}
    placeholder="E-mail"
    type="email"
    required
    disabled={processing}
  />
  <input
    name="phone"
    bind:value={phone}
    placeholder="Phone"
    type="tel"
    required
    disabled={processing}
  />

  <button disabled={processing}>
    {#if processing}
      Processing...
    {:else}
      Pay with Konbini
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

  input,
  :global(.input) {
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
