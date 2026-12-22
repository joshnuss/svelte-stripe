import { error } from '@sveltejs/kit'
import MarkdownIt from 'markdown-it'
import { createHighlighter } from 'shiki'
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
  const headings = []
  const tokens = markdown.parse(source, {})
  for (const [index, token] of tokens.entries()) {
    if (token.type !== 'heading_open' || token.tag !== 'h2') continue
    const title = tokens[index + 1].content
    const id = title
      .toLowerCase()
      .replace(/[^a-z0-9. -]/g, '')
      .replaceAll(' ', '-')
    token.attrSet('id', id)
    headings.push({ title, id })
  }
  return { path, title, headings, html: markdown.renderer.render(tokens, markdown.options, {}) }
}
