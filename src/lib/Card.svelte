<script lang="ts">
  import type {
    StripeCardElementOptions as Options,
    StripeCardElement as Element,
    StripeCardElementChangeEvent as ChangeEvent,
    StripeError
  } from '@stripe/stripe-js'
  import type { ElementsContext, NetworksChangeEvent } from './d.js'
  import { getContext, onMount } from 'svelte'

  type Events = {
    onchange?: (event: ChangeEvent) => any
    onready?: (event: { elementType: 'card' }) => any
    onfocus?: (event: { elementType: 'card' }) => any
    onblur?: (event: { elementType: 'card' }) => any
    onescape?: (event: { elementType: 'card' }) => any
    onnetworkschange?: (event: NetworksChangeEvent<'card'>) => any
    onloaderror?: (event: { elementType: 'card'; error: StripeError }) => any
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
    element = elements.create('card', options)

    element.on('change', onchange)
    element.on('ready', onready)
    element.on('focus', onfocus)
    element.on('blur', onblur)
    element.on('escape', onescape)
    element.on('networkschange', (event) => onnetworkschange(event as NetworksChangeEvent<'card'>))
    element.on('loaderror', onloaderror)

    element.mount(wrapper!)

    return () => element?.destroy()
  })

  $effect(() => {
    element?.update(options)
  })

  /** Remove focus without clearing the card details. */
  export function blur() {
    element?.blur()
  }

  /** Clear all card fields in this Element. */
  export function clear() {
    element?.clear()
  }

  /** Remove the Stripe Element permanently. Unmounting the component does this automatically. */
  export function destroy() {
    element?.destroy()
  }

  /** Move focus into the card form. */
  export function focus() {
    element?.focus()
  }
</script>

<div bind:this={wrapper}></div>
