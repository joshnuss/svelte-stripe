<script lang="ts">
  import type {
    StripePaymentElementOptions as Options,
    StripePaymentElement as Element,
    StripePaymentElementChangeEvent as ChangeEvent,
    StripeError,
    StripePaymentElementAvailablePaymentMethodsChangeEvent as AvailabilityEvent,
    StripePaymentElementFieldChangeEvent as FieldChangeEvent,
    StripePaymentElementCardDetailsChangeEvent as DetailsChangeEvent,
    StripePaymentElementSavedPaymentMethodUpdateEvent as UpdateEvent,
    StripePaymentElementSavedPaymentMethodRemoveEvent as RemoveEvent
  } from '@stripe/stripe-js'
  import { getContext, onMount } from 'svelte'
  import type { ElementsContext } from './d.ts'

  type Events = {
    onchange?: (event: ChangeEvent) => any
    onready?: (event: { elementType: 'payment' }) => any
    onfocus?: (event: { elementType: 'payment' }) => any
    onblur?: (event: { elementType: 'payment' }) => any
    onescape?: (event: { elementType: 'payment' }) => any
    onloaderror?: (event: { elementType: 'payment'; error: StripeError }) => any
    onloaderstart?: (event: { elementType: 'payment' }) => any
    oncarddetailschange?: (event: DetailsChangeEvent) => any
    onavailablepaymentmethodschange?: (event: AvailabilityEvent) => any
    /** Requires Stripe beta access. */
    onfieldchange?: (event: FieldChangeEvent) => any
    onsavedpaymentmethodupdate?: (event: UpdateEvent) => any
    onsavedpaymentmethodremove?: (event: RemoveEvent) => any
  }

  type Bindables = {
    element?: Element
  }

  type Props = Options &
    Events &
    Bindables & {
      defaultValues?: {
        paymentMethods?: {
          ideal?: { bank?: string }
          payto?: { usePayId?: boolean }
        }
      }
    }

  let {
    element = $bindable(),
    onchange = () => {},
    onready = () => {},
    onfocus = () => {},
    onblur = () => {},
    onescape = () => {},
    onloaderror = () => {},
    onloaderstart = () => {},
    oncarddetailschange = () => {},
    onavailablepaymentmethodschange,
    onfieldchange,
    onsavedpaymentmethodupdate = () => {},
    onsavedpaymentmethodremove = () => {},
    ...options
  }: Props = $props()

  let wrapper = $state<HTMLElement>()

  const { elements }: ElementsContext = getContext('stripe')

  onMount(() => {
    element = elements.create('payment', options)

    element.on('change', onchange)
    element.on('ready', onready)
    element.on('focus', onfocus)
    element.on('blur', onblur)
    element.on('escape', onescape)
    element.on('loaderror', onloaderror)
    element.on('loaderstart', onloaderstart)
    element.on('carddetailschange', oncarddetailschange)
    if (onavailablepaymentmethodschange) {
      element.on('availablepaymentmethodschange', onavailablepaymentmethodschange)
    }
    if (onfieldchange) element.on('fieldchange', onfieldchange)
    element.on('savedpaymentmethodupdate', onsavedpaymentmethodupdate)
    element.on('savedpaymentmethodremove', onsavedpaymentmethodremove)

    element.mount(wrapper!)

    return () => element?.destroy()
  })

  $effect(() => {
    const { wallets, ...updates } = options
    if (typeof updates.layout === 'object') {
      const { defaultCollapsed, paymentMethodLogoPosition, ...layout } = updates.layout
      updates.layout = layout
    }
    element?.update(updates)
  })

  /** Remove focus without clearing payment details. */
  export function blur() {
    element?.blur()
  }

  /** Clear payment details entered in this Element. */
  export function clear() {
    element?.clear()
  }

  /** Remove the Stripe Element permanently. Unmounting the component does this automatically. */
  export function destroy() {
    element?.destroy()
  }

  /** Move focus into the payment form. */
  export function focus() {
    element?.focus()
  }

  /** Collapse the payment form without destroying the Element. */
  export function collapse() {
    element?.collapse()
  }
</script>

<div bind:this={wrapper}></div>
