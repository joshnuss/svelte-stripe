import assert from 'node:assert/strict'
import { test } from 'node:test'
import MarkdownIt from 'markdown-it'
import { parseChangelog } from '../src/docs/changelog.ts'

test('Changesets releases nest under one heading per major without rewriting notes', () => {
  const markdown = new MarkdownIt()
  const tokens = parseChangelog(
    markdown,
    `## 3.0.1

### Patch Changes

- See [docs](/docs)

~~~
## 5.0.0
~~~

## 10.0.0

## 3.0.0`
  )
  const html = markdown.renderer.render(tokens, markdown.options, {})
  assert.deepEqual(html.match(/<h\d>.*<\/h\d>/g), [
    '<h2>10.x</h2>',
    '<h3>10.0.0</h3>',
    '<h2>3.x</h2>',
    '<h3>3.0.1</h3>',
    '<h4>Patch Changes</h4>',
    '<h3>3.0.0</h3>'
  ])
  assert.ok(html.includes('<a href="/docs">docs</a>'))
  assert.ok(html.includes('<pre><code>## 5.0.0'))
})
