import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
  GITHUB_SPONSORS_TOKEN: { schema: (input) => input },
  PUBLIC_STRIPE_KEY: { public: true, static: true },
  SECRET_STRIPE_KEY: {},
  PUBLIC_STRIPE_KEY_JP: { public: true, static: true },
  SECRET_STRIPE_KEY_JP: {},
  DOMAIN: { static: true },
  STRIPE_WEBHOOK_SECRET: { schema: (input) => input }
})
