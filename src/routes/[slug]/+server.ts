import { error, redirect } from '@sveltejs/kit'
import { guides, reference } from '../../docs/navigation.js'
import type { RequestHandler } from './$types.js'

// Keep links from the original docs preview working after the move to /docs.
export const GET: RequestHandler = ({ url }) => {
  const page = [...guides, ...reference].find(({ path }) => path === `docs${url.pathname}`)
  if (!page) error(404, 'Page not found')
  redirect(307, `/${page.path}${url.search}`)
}
