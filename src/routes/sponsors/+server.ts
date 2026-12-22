import { env } from '$env/dynamic/private'
import { json } from '@sveltejs/kit'

const query = `query {
  user(login: "joshnuss") {
    sponsorshipsAsMaintainer(first: 100, activeOnly: false, includePrivate: false) {
      nodes { sponsorEntity { ... on User { login } ... on Organization { login } } }
    }
  }
}`

export async function GET() {
  const headers = { 'cache-control': 'public, max-age=3600, s-maxage=86400' }
  if (!env.GITHUB_SPONSORS_TOKEN) return new Response(null, { status: 204, headers })

  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.GITHUB_SPONSORS_TOKEN}`,
        'content-type': 'application/json'
      },
      body: JSON.stringify({ query }),
      signal: AbortSignal.timeout(3000)
    })
    const result = await response.json()
    if (!response.ok || result.errors) throw new Error('GitHub rejected the sponsor query')
    const sponsors = new Set<string>()
    for (const node of result.data.user.sponsorshipsAsMaintainer.nodes) {
      const login = node.sponsorEntity?.login
      if (login && login.toLowerCase() !== 'stripe') sponsors.add(login)
    }
    return json([...sponsors], { headers })
  } catch {
    console.warn('GitHub Sponsors unavailable. Showing the last public sponsor snapshot.')
    return new Response(null, { status: 503 })
  }
}
