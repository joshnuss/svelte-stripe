import type { MarkdownIt } from 'markdown-it'

export function parseChangelog(markdown: MarkdownIt, source: string) {
  const tokens = markdown.parse(source, {})
  // Changesets prepends releases, so keep its order within each major.
  const groups = new Map<number, typeof tokens>()
  const intro: typeof tokens = []
  let section = intro
  for (const [index, token] of tokens.entries()) {
    if (token.type === 'heading_open' && token.tag === 'h2') {
      const version = tokens[index + 1].content.match(/^(\d+)\.\d+\.\d+\S*$/)
      if (version) {
        const major = Number(version[1])
        if (!groups.has(major)) groups.set(major, markdown.parse(`## ${major}.x`, {}))
        section = groups.get(major)!
      }
    }
    if (section !== intro && (token.type === 'heading_open' || token.type === 'heading_close')) {
      token.tag = `h${Math.min(6, Number(token.tag.slice(1)) + 1)}`
    }
    section.push(token)
  }
  return intro.concat(...[...groups].sort(([a], [b]) => b - a).map(([, group]) => group))
}
