import { homepage, version } from '../../../package.json'
import { guides, reference } from '../../docs/navigation.js'

export const prerender = true

function links(items: typeof guides | typeof reference) {
  return items.map(({ title, path }) => `- [${title}](${new URL(path, homepage)})`).join('\n')
}

export function GET() {
  return new Response(`# svelte-stripe v${version}

> Svelte components for Stripe payments in Svelte and SvelteKit apps.

## Guides

${links(guides)}

## Reference

${links(reference)}
- [Full documentation in Markdown](${homepage}/llms-full.txt)
`)
}
