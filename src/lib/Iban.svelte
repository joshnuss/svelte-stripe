<script lang="ts">
  import type {
    StripeIbanElementOptions as Options,
    StripeIbanElement as Element,
    StripeIbanElementChangeEvent as ChangeEvent
  } from '@stripe/stripe-js'
  import { getContext, onMount } from 'svelte'
  import type { ElementsContext } from './d.ts'

  interface Events {
    onchange?: (event: ChangeEvent) => any
    onready?: (event: { elementType: 'iban' }) => any
    onfocus?: (event: { elementType: 'iban' }) => any
    onblur?: (event: { elementType: 'iban' }) => any
    onescape?: (event: { elementType: 'iban' }) => any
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
    element = elements.create('iban', options)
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

  /** Remove focus without clearing the IBAN. */
  export function blur() {
    element?.blur()
  }

  /** Clear the IBAN so the customer can enter a different account. */
  export function clear() {
    element?.clear()
  }

  /** Remove the Stripe Element permanently. Unmounting the component does this automatically. */
  export function destroy() {
    element?.destroy()
  }

  /** Move focus to the IBAN field. */
  export function focus() {
    element?.focus()
  }
</script>

<div bind:this={wrapper}></div>
