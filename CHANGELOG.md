# Changelog

## 3.0.1

### Patch Changes

- 37afb4c: Build components and TypeScript declarations with Svelte 5.63 and the new Svelte packaging tools. Keep importing components from `svelte-stripe`.

## 3.0.0

### Breaking changes

- 5d1f083: Upgrade `@stripe/stripe-js` to `^10.5.1` and replace the removed `Ideal` component with `PaymentElement` in your checkout. `EmbeddedCheckout` now uses `createEmbeddedCheckoutPage`.

### Other changes

- Added payment method availability, card network and loading events, and typed update errors. `PaymentElement` also supports `onfieldchange` with Stripe beta access.
- Added support for Klarna button customization, card restrictions and payment method defaults. Address fields and validation now respond to prop changes.

## 2.0.0

### Breaking changes

- Upgrade to Svelte 5 and `@stripe/stripe-js` `>=5`. Svelte 3 and 4 are no longer supported.
- Import components from the package root. For example, replace `import Card from 'svelte-stripe/Card.svelte'` with `import { Card } from 'svelte-stripe'`.
- Replace `<Container/>` with `<Elements/>` and `<PaymentRequestButton/>` with `<ExpressCheckout/>`.
- Wait for Stripe to load before mounting `<Elements/>` or `<EmbeddedCheckout/>`. Both require a `stripe` instance at mount.
- Replace component events such as `on:change` with callback props such as `onchange`. The callback receives the Stripe event directly, so read `event.complete` instead of `event.detail.complete`.
- Group `theme`, `variables`, `rules` and `labels` under the `appearance` prop on `<Elements/>`.
- Pass options directly to `<PaymentElement/>`. Replace `<PaymentElement options={options} />` with `<PaymentElement {...options} />`.

### Other changes

- Added `bind:checkout` to `<EmbeddedCheckout/>` and `bind:element` to `<PaymentElement/>`.
- Removed the Sofort example after Stripe discontinued support.

## 1.4.0

- Added a list of dependent projects to the README. No library API changes.

## 1.3.0

- Added Svelte 5 support while retaining support for Svelte 3 and 4.

## 1.2.1

- Added support for `@stripe/stripe-js` 4 alongside version 3.
- Added an explicit `change` listener to `<LinkAuthenticationElement/>`.

## 1.2.0

### Breaking changes

- Moved `@stripe/stripe-js` from a direct dependency to a peer dependency. Install `@stripe/stripe-js@^3` in your app instead of relying on the library to provide version 2.

## 1.1.7

- Fixed the publish command and corrected the npm repository URL.

## 1.1.6

- Declared Svelte `^3 || ^4` as a peer dependency.

## 1.1.5

- Updated package exports and TypeScript declaration paths and upgraded `@stripe/stripe-js` to `^2.4.0`.

## 1.1.4

- Fixed `<EmbeddedCheckout/>` so it destroys the Stripe checkout instance when the component unmounts.

## 1.1.3

- Prevented `<Elements/>` from creating a second Stripe Elements instance after initialization.

## 1.1.2

- Restored the library entry point and TypeScript declarations missing from the 1.0.0 through 1.1.1 npm packages.

## 1.1.1

- Moved the Embedded Checkout example’s server logic to `+page.server.js`.

## 1.1.0

- Added `<EmbeddedCheckout/>` for mounting Stripe Checkout in your app.

## 1.0.0

### Breaking changes

- `<Address/>` no longer defaults to billing mode. Pass `mode="billing"` or `mode="shipping"` explicitly.
- `<Elements/>` now renders its children only after Stripe Elements initializes. Move any content that must render on the server outside `<Elements/>`.

### Other changes

- Added `<ExpressCheckout/>` and support for deferring PaymentIntent creation with `mode`, `currency` and `amount` on `<Elements/>`.
- Added `loaderror`, `loaderstart` and `networkschange` events and expanded `<PaymentRequestButton/>` event support.
- The published package lacked a root entry point. Use 1.1.2 or later for the packaging fix.

## 0.0.25

- Upgraded `@stripe/stripe-js` from `^1.46.0` to `^2.1.11`.

## 0.0.24

- Restored the library entry point and TypeScript declarations missing from the 0.0.23 npm package.

## 0.0.23

- Added `options` to `<PaymentElement/>`
- Added `<PaymentMethodMessaging/>` component

## 0.0.22

- Added `fonts` option to `<Elements/>`
- Allow changing appearance of `<Elements/>`
- Added support for re-mounting components
- Added `locale` option to `<Elements/>`

## 0.0.21

- Bumped `stripe-js` dep to `1.46`
- Migrated to SvelteKit `1.0`

## 0.0.20

- Added `<Address>` element. See: https://stripe.com/docs/js/elements_object/create_address_element

## 0.0.19

### Breaking changes

- Render `<PaymentElement/>` inside `<Elements/>`. Move `stripe`, `clientSecret`, appearance settings, `loader` and `bind:elements` to the parent, which now creates the Stripe Elements instance.

### Other changes

- Added `<LinkAuthenticationElement>`, see: https://stripe.com/docs/payments/link/accept-a-payment
- Added `@stripe/stripe-js` as a dependency.

## 0.0.18

- Deprecated `<Container/>`, replaced by `<Elements/>`
- Added the `loader` option to `<PaymentElement/>`.
- Added example for Konbini
- Added example for WeChat Pay
- Added example for Alipay

## 0.0.17

- Added jsdoc support
- Bump to SvelteKit next.299
- Added examples and docs for receiving webhooks

## 0.0.16

- Published the library entry point and generated TypeScript declarations instead of the full project source.

## 0.0.15

- Updated the npm publish script. No component changes.

## 0.0.14

- Added missing image alt text to the README and documentation. No component changes.

## 0.0.13

- Renamed `svelte-stripe-js` to `svelte-stripe`
