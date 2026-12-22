<script lang="ts">
  import type {
    StripeCardNumberElementOptions as Options,
    StripeCardNumberElementChangeEvent as ChangeEvent,
    StripeCardNumberElement as Element,
    StripeError
  } from '@stripe/stripe-js'
  import type { ElementsContext, NetworksChangeEvent } from './d.js'
  import { getContext, onMount } from 'svelte'

  type Events = {
    onchange?: (event: ChangeEvent) => any
    onready?: (event: { elementType: 'cardNumber' }) => any
    onfocus?: (event: { elementType: 'cardNumber' }) => any
    onblur?: (event: { elementType: 'cardNumber' }) => any
    onescape?: (event: { elementType: 'cardNumber' }) => any
    onnetworkschange?: (event: NetworksChangeEvent<'cardNumber'>) => any
    onloaderror?: (event: { elementType: 'cardNumber'; error: StripeError }) => any
  }

  type Bindables = {
    element?: Element
  }

  type Props = Options & Events & Bindables

  let {
    element = $bindable(),
    onchange = () => {},
    onready = () => {},
    onfocus = () => {},
    onblur = () => {},
    onescape = () => {},
    onnetworkschange = () => {},
    onloaderror = () => {},
    ...options
  }: Props = $props()

  let wrapper = $state<HTMLElement>()

  const { elements }: ElementsContext = getContext('stripe')

  onMount(() => {
    element = elements.create('cardNumber', options)

    element.on('change', onchange)
    element.on('ready', onready)
    element.on('focus', onfocus)
    element.on('blur', onblur)
    element.on('escape', onescape)
    element.on('networkschange', (event) =>
      onnetworkschange(event as NetworksChangeEvent<'cardNumber'>)
    )
    element.on('loaderror', onloaderror)

    element.mount(wrapper!)

    return () => element?.destroy()
  })

  $effect(() => {
    element?.update(options)
  })

  /** Remove focus without clearing the card number. */
  export function blur() {
    element?.blur()
  }

  /** Clear the card number field. Use the other Elements to clear expiry and CVC. */
  export function clear() {
    element?.clear()
  }

  /** Remove the Stripe Element permanently. Unmounting the component does this automatically. */
  export function destroy() {
    element?.destroy()
  }

  /** Move focus to the card number field. */
  export function focus() {
    element?.focus()
  }
</script>

<div bind:this={wrapper}></div>
