import changelog from '../../CHANGELOG.md?raw'
import paymentForm from '../routes/examples/payment-element/+page.svelte?raw'
import { guides, reference } from './navigation.js'

const docs = import.meta.glob<string>('./*.md', {
  query: '?raw',
  import: 'default',
  eager: true
})

export const pages = [...guides, ...reference].map(({ path, title }) => {
  const slug = path.slice('/docs/'.length)
  const source =
    slug === 'changelog'
      ? changelog.replace(/^# Changelog\s*/, '')
      : docs[`./${slug || 'getting-started'}.md`]
  if (!source) throw new Error(`Missing Markdown for ${path}`)

  const markdown = source.replace(/^<!-- snippet: (.+) -->$/gm, (_, name) => {
    const fields = paymentForm.match(
      /^( *)<!-- payment-fields -->\r?\n([\s\S]*?)\r?\n\1<!-- end payment-fields -->/m
    )
    if (name !== 'payment-fields' || !fields) throw new Error(`Missing snippet: ${name}`)
    return fields[2].replace(new RegExp(`^${fields[1]}`, 'gm'), '')
  })
  if (/\b(?:(?:sk|rk|pk)_(?:live|test)|whsec)_[a-zA-Z0-9]{16,}/.test(markdown)) {
    throw new Error(`Possible Stripe key in ${path}`)
  }
  return { path, title, slug, markdown }
})
