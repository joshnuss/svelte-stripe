import { GITHUB_SPONSORS_TOKEN } from '$app/env/private'
import { json } from '@sveltejs/kit'

const query = `query {
  user(login: "joshnuss") {
    sponsorshipsAsMaintainer(first: 100, activeOnly: false, includePrivate: false) {
      nodes { sponsorEntity { ... on User { login name } ... on Organization { login name } } }
    }
  }
}`

export async function GET() {
  const headers = { 'cache-control': 'public, max-age=3600, s-maxage=86400' }

  if (!GITHUB_SPONSORS_TOKEN) return new Response(null, { status: 204, headers })

  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${GITHUB_SPONSORS_TOKEN}`,
        'content-type': 'application/json'
      },
      body: JSON.stringify({ query }),
      signal: AbortSignal.timeout(3000)
    })
    const result = await response.json()
    if (!response.ok || result.errors) throw new Error('GitHub rejected the sponsor query')
    const sponsors = new Map()
    for (const node of result.data.user.sponsorshipsAsMaintainer.nodes) {
      if (!node.sponsorEntity) continue
      const { login, name } = node.sponsorEntity
      if (login.toLowerCase() !== 'stripe') sponsors.set(login, { login, name: name || login })
    }
    return json([...sponsors.values()], { headers })
  } catch {
    console.warn('GitHub Sponsors unavailable. Showing the last public sponsor snapshot.')
    return new Response(null, { status: 503 })
  }
}
