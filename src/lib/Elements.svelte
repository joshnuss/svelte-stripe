<script lang="ts">
  import { setContext, onMount, type Snippet } from 'svelte'
  import { register } from './util.js'
  import type {
    Stripe,
    StripeElements,
    StripeElementsOptionsClientSecret,
    StripeElementsOptionsMode,
    StripeElementsUpdateEndEvent
  } from '@stripe/stripe-js'

  type Base = {
    stripe: Stripe
    children: Snippet
    /** Client-side checks only. Enforce payment restrictions on the server too. */
    disallowedCardBrands?: (
      | 'visa'
      | 'mastercard'
      | 'american_express'
      | 'discover_global_network'
    )[]
    disallowedCardFundingTypes?: ('credit' | 'debit' | 'prepaid')[]
  }

  // Documented deferred payment options missing from Stripe.js 10.5.1.
  type FutureUsage = { setup_future_usage?: 'none' | 'on_session' | 'off_session' }
  type Options =
    | StripeElementsOptionsClientSecret
    | (StripeElementsOptionsMode & {
        paymentMethodOptions?: {
          card?: { installments?: { enabled?: boolean } }
          us_bank_account?: {
            financial_connections?: { prefetch?: ('balances' | 'ownership' | 'transactions')[] }
          }
          satispay?: FutureUsage
          upi?: FutureUsage
          sequra?: { setup_future_usage?: 'none' }
          sunbit?: { setup_future_usage?: 'none' }
        }
      })

  type Events = {
    onupdateend?: (event: StripeElementsUpdateEndEvent) => any
  }

  type Bindables = {
    elements?: StripeElements
  }

  type Props = Base & Options & Events & Bindables

  let {
    stripe,
    elements = $bindable(),
    children,
    onupdateend = () => {},
    ...options
  }: Props = $props()

  onMount(() => {
    // Stripe provides separate overloads for deferred and client-secret integrations.
    elements = (stripe.elements as (options: Options) => StripeElements)(options)

    elements.on('update-end', onupdateend)

    register(stripe)
  })

  $effect(() => {
    const { clientSecret, disallowedCardBrands, disallowedCardFundingTypes, ...updates } = options
    elements?.update(updates)
  })

  setContext('stripe', {
    get stripe() {
      return stripe
    },
    get elements() {
      return elements
    }
  })
</script>

{#if elements && children}
  {@render children()}
{/if}
