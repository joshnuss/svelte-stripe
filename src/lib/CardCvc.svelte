<script lang="ts">
  import type {
    StripeCardCvcElementOptions as Options,
    StripeCardCvcElement as Element,
    StripeCardCvcElementChangeEvent as ChangeEvent
  } from '@stripe/stripe-js'
  import type { ElementsContext } from './d.ts'
  import { getContext, onMount } from 'svelte'

  type Events = {
    onchange?: (event: ChangeEvent) => any
    onready?: (event: { elementType: 'cardCvc' }) => any
    onfocus?: (event: { elementType: 'cardCvc' }) => any
    onblur?: (event: { elementType: 'cardCvc' }) => any
    onescape?: (event: { elementType: 'cardCvc' }) => any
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
    ...options
  }: Props = $props()

  let wrapper = $state<HTMLElement>()

  const { elements }: ElementsContext = getContext('stripe')

  onMount(() => {
    element = elements.create('cardCvc', options)

    element.on('change', onchange)
    element.on('ready', onready)
    element.on('focus', onfocus)
    element.on('blur', onblur)
    element.on('escape', onescape)

    element.mount(wrapper!)

    return () => element?.destroy()
  })

  $effect(() => {
    element?.update(options)
  })

  /** Remove focus without clearing the security code. */
  export function blur() {
    element?.blur()
  }

  /** Clear only the security code, leaving the card number and expiry intact. */
  export function clear() {
    element?.clear()
  }

  /** Remove the Stripe Element permanently. Unmounting the component does this automatically. */
  export function destroy() {
    element?.destroy()
  }

  /** Move focus to the security code field. */
  export function focus() {
    element?.focus()
  }
</script>

<div bind:this={wrapper}></div>
