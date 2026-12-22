import type { StripeElements, Stripe } from '@stripe/stripe-js'

export interface ElementsContext {
  elements: StripeElements
  stripe: Stripe
}

// Stripe.js declares only elementType, but the documented event also carries the network list.
export type NetworksChangeEvent<T extends 'card' | 'cardNumber'> = { elementType: T } & (
  | { loading: true; networks: null }
  | { loading: false; networks: string[] }
)
