import { homepage, version } from '../../../package.json'
import { pages } from '../../docs/pages.server.js'

export const prerender = true

export function GET() {
  const sections = pages.map(({ title, path, markdown }) => {
    // Leave fenced examples intact, including relative URLs used by the app.
    const body = markdown.replace(/^```[^\n]*\n[\s\S]*?^```$|\]\(\//gm, (match) =>
      match === '](/' ? `](${homepage}/` : match
    )
    return `# ${title}\n\nSource: ${new URL(path, homepage)}\n\n${body.trim()}`
  })
  return new Response(`# svelte-stripe v${version}\n\n${sections.join('\n\n')}\n`)
}
