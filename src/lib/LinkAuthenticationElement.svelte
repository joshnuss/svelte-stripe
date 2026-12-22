<script lang="ts">
  import type {
    StripeLinkAuthenticationElement as Element,
    StripeLinkAuthenticationElementOptions as Options,
    StripeLinkAuthenticationElementChangeEvent as ChangeEvent,
    StripeError
  } from '@stripe/stripe-js'
  import { getContext, onMount } from 'svelte'
  import type { ElementsContext } from './d.ts'

  interface Events {
    onchange?: (event: ChangeEvent) => any
    onready?: (event: { elementType: 'linkAuthentication' }) => any
    onfocus?: (event: { elementType: 'linkAuthentication' }) => any
    onblur?: (event: { elementType: 'linkAuthentication' }) => any
    onescape?: (event: { elementType: 'linkAuthentication' }) => any
    onloaderror?: (event: { elementType: 'linkAuthentication'; error: StripeError }) => any
    onloaderstart?: (event: { elementType: 'linkAuthentication' }) => any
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
    element = elements.create('linkAuthentication', options)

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

  /** Remove focus without clearing the Link email address. */
  export function blur() {
    element?.blur()
  }

  /** Clear the email address entered for Link. */
  export function clear() {
    element?.clear()
  }

  /** Remove the Stripe Element permanently. Unmounting the component does this automatically. */
  export function destroy() {
    element?.destroy()
  }

  /** Move focus into the Link authentication form. */
  export function focus() {
    element?.focus()
  }
</script>

<div bind:this={wrapper}></div>
