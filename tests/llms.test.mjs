import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('LLM exports cover the docs navigation and preserve the published examples', async (t) => {
  const vite = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true }
  })
  t.after(() => vite.close())

  const { guides, reference } = await vite.ssrLoadModule('/src/docs/navigation.ts')
  const [index, full] = await Promise.all(
    ['llms.txt', 'llms-full.txt'].map(async (file) => {
      const route = await vite.ssrLoadModule(`/src/routes/${file}/+server.ts`)
      const response = await route.GET()
      assert.equal(response.status, 200)
      assert.match(response.headers.get('content-type'), /^text\/plain/)
      return response.text()
    })
  )

  assert.ok(index.includes('https://sveltestripe.com/llms-full.txt'))
  for (const { title, path } of [...guides, ...reference]) {
    const url = `https://sveltestripe.com/${path}`
    assert.ok(index.includes(`[${title}](${url})`))
    assert.ok(full.includes(`# ${title}\n\nSource: ${url}\n`))
  }
  assert.doesNotMatch(full, /\]\(\/|<!-- snippet:|\$lib\/|<pre/)
  assert.ok(full.includes("fetch('/payment-intent'"))
  assert.ok(full.includes('```svelte\n<LinkAuthenticationElement />\n<PaymentElement />'))
})
