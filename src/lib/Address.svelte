<script lang="ts">
  import type {
    StripeAddressElement as Element,
    StripeAddressElementOptions as Options,
    StripeAddressElementChangeEvent as ChangeEvent,
    StripeError
  } from '@stripe/stripe-js'
  import { getContext, onMount } from 'svelte'
  import type { ElementsContext } from './d.ts'

  type Events = {
    onchange?: (event: ChangeEvent) => any
    onready?: (event: { elementType: 'address' }) => any
    onfocus?: (event: { elementType: 'address' }) => any
    onblur?: (event: { elementType: 'address' }) => any
    onescape?: (event: { elementType: 'address' }) => any
    onloaderror?: (event: { elementType: 'address'; error: StripeError }) => any
    onloaderstart?: (event: { elementType: 'address' }) => any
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
    onloaderror = () => {},
    onloaderstart = () => {},
    ...options
  }: Props = $props()

  let wrapper = $state<HTMLElement>()

  const { elements }: ElementsContext = getContext('stripe')

  onMount(() => {
    element = elements.create('address', options)

    element.on('change', onchange)
    element.on('ready', onready)
    element.on('focus', onfocus)
    element.on('blur', onblur)
    element.on('escape', onescape)
    element.on('loaderror', onloaderror)
    element.on('loaderstart', onloaderstart)

    element.mount(wrapper!)

    return () => element?.destroy()
  })

  $effect(() => {
    const { fields, validation } = options
    if (fields || validation) element?.update({ fields, validation })
  })

  /** Remove focus without clearing the address. */
  export function blur() {
    element?.blur()
  }

  /** Clear all address fields. */
  export function clear() {
    element?.clear()
  }

  /** Remove the Stripe Element permanently. Unmounting the component does this automatically. */
  export function destroy() {
    element?.destroy()
  }

  /** Move focus into the address form. */
  export function focus() {
    element?.focus()
  }
</script>

<div bind:this={wrapper}></div>
