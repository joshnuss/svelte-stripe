<script lang="ts">
  import type {
    Stripe,
    StripeEmbeddedCheckoutOptions as Options,
    StripeEmbeddedCheckout as Checkout
  } from '@stripe/stripe-js'
  import { register } from './util.js'
  import { onMount } from 'svelte'

  type Props = {
    stripe: Stripe
    checkout?: Checkout
  }

  let { stripe, checkout = $bindable(), ...options }: Options & Props = $props()

  let wrapper = $state<HTMLElement>()

  onMount(() => {
    register(stripe)

    let disposed = false
    stripe.createEmbeddedCheckoutPage(options).then((result) => {
      if (disposed) return result.destroy()
      checkout = result
      checkout.mount(wrapper!)
    })

    return () => {
      disposed = true
      checkout?.destroy()
    }
  })
</script>

<div bind:this={wrapper}></div>
