import { error } from '@sveltejs/kit'
import MarkdownIt from 'markdown-it'
import { createHighlighter } from 'shiki'
import { parseChangelog } from '../../../docs/changelog.js'
import { pages } from '../../../docs/pages.server.js'
import type { PageServerLoad } from './$types.js'

export const prerender = true

export const entries = () => pages.map(({ slug }) => ({ slug }))
const highlighter = createHighlighter({
  themes: ['github-dark-default'],
  langs: ['bash', 'svelte', 'typescript', 'javascript']
})

export const load: PageServerLoad = async ({ params }) => {
  const page = pages.find((item) => item.slug === (params.slug ?? ''))
  if (!page) error(404, 'Page not found')
  const { path, title, markdown: source } = page
  const shiki = await highlighter
  const markdown = new MarkdownIt()
  markdown.renderer.rules.fence = (tokens, index) => {
    const { info, content } = tokens[index]
    const lang = shiki.getLoadedLanguages().includes(info) ? info : 'text'
    const code = shiki.codeToHtml(content.trimEnd(), { lang, theme: 'github-dark-default' })
    return `<div class="snippet ${lang}">${code}</div>`
  }
  type Heading = { title: string; id: string }
  const headings: (Heading & { releases: Heading[] })[] = []
  const isChangelog = page.slug === 'changelog'
  const tokens = isChangelog ? parseChangelog(markdown, source) : markdown.parse(source, {})
  for (const [index, token] of tokens.entries()) {
    if (token.type !== 'heading_open') continue
    const release = isChangelog && token.tag === 'h3'
    if (token.tag !== 'h2' && !release) continue
    const title = tokens[index + 1].content
    const id = title
      .toLowerCase()
      .replace(/[^a-z0-9. -]/g, '')
      .replaceAll(' ', '-')
    token.attrSet('id', id)
    if (release) headings[headings.length - 1].releases.push({ title, id })
    else headings.push({ title, id, releases: [] })
  }
  return { path, title, headings, html: markdown.renderer.render(tokens, markdown.options, {}) }
}
