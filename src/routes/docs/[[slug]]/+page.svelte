<script lang="ts">
  import { afterNavigate, goto } from '$app/navigation'
  import { resolve } from '$app/paths'
  import type { PathnameWithSearchOrHash } from '$app/types'
  import { mount, unmount } from 'svelte'
  import CopyButton from './CopyButton.svelte'
  import List from '@lucide/svelte/icons/list'
  import ArrowRight from '@lucide/svelte/icons/arrow-right'
  import { guides } from '../../../docs/navigation.js'
  import type { PageData } from './$types.js'

  let { data }: { data: PageData } = $props()
  const index = $derived(guides.findIndex((g) => g.path === data.path))
  let current = $state('')
  const headings = $derived(data.headings.flatMap((heading) => [heading, ...heading.releases]))
  const activeIndex = $derived(
    Math.max(
      0,
      data.headings.findIndex(
        (heading) => heading.id === current || heading.releases.some(({ id }) => id === current)
      )
    )
  )
  const expanded = $derived(data.headings[activeIndex])
  const legacy: Record<string, PathnameWithSearchOrHash> = {
    sponsors: '#sponsors',
    'creating-a-payment-intent': 'docs#create-a-payment-intent',
    'accepting-payments': 'docs/payment-methods',
    'payment-element': 'docs/payment-element',
    'link-authentication': 'docs/payment-element#link-authentication',
    'credit-cards': 'docs/payment-methods#credit-cards',
    'googlepay--applepay': 'docs/payment-methods#wallet-buttons',
    sepa: 'docs/payment-methods#sepa',
    ideal: 'docs/payment-methods#ideal',
    webhooks: 'docs/webhooks',
    styling: 'docs/styling',
    examples: 'docs/examples'
  }

  /** Highlight the visible section, preferring the linked heading at the bottom of the page. */
  function track() {
    let active = headings[0]?.id
    for (const { id } of headings) {
      const heading = document.getElementById(id)
      if (heading && heading.getBoundingClientRect().top <= 150) active = id
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      // Several anchors can share the same scroll position at the end of a short page.
      const target = document.getElementById(location.hash.slice(1))
      if (target && target.getBoundingClientRect().top >= 90) active = target.id
      else if (window.scrollY > 0) active = headings[headings.length - 1]?.id
    }
    current = active
  }

  afterNavigate(() => {
    const hash = location.hash.slice(1)
    if (data.path === 'docs' && Object.hasOwn(legacy, hash))
      goto(resolve(legacy[hash]), { replaceState: true })
    track()
  })

  $effect(() => {
    data.html
    const buttons = Array.from(document.querySelectorAll('.snippet'), (target) =>
      mount(CopyButton, { target, props: { code: target.querySelector('code')! } })
    )
    return () => buttons.forEach((button) => unmount(button))
  })
</script>

<svelte:head>
  <title>{data.title} · svelte-stripe</title>
  <meta
    name="description"
    content="{data.title} for svelte-stripe, a library of Stripe payment components for Svelte and SvelteKit."
  />
</svelte:head>
<svelte:window onscroll={track} onresize={track} onhashchange={track} />

<div class="reader">
  {#if data.headings.length}
    <nav class="outline" aria-label="On this page">
      <h2><List size={16} /> On this page</h2>
      <div class="sections" style:--active={activeIndex}>
        {#each data.headings as heading (heading.id)}
          <a
            href="#{heading.id}"
            class={{ major: heading.releases.length > 0 }}
            aria-current={(current || expanded.id) === heading.id ? 'location' : undefined}
            onclick={(event) => {
              // Let Tab reach the newly expanded releases after keyboard activation.
              if (heading.releases.length && event.detail === 0) {
                const link = event.currentTarget
                requestAnimationFrame(() => link.focus({ preventScroll: true }))
              }
            }}>{heading.title}</a
          >
          {#if heading === expanded}
            {#each heading.releases as release (release.id)}
              <a
                class="release"
                href="#{release.id}"
                aria-current={current === release.id ? 'location' : undefined}>{release.title}</a
              >
            {/each}
          {/if}
        {/each}
      </div>
      <select
        aria-label="On this page"
        value={current}
        onchange={(event) => goto(resolve(`${data.path}#${event.currentTarget.value}`))}
      >
        {#each data.headings as heading (heading.id)}
          {#if heading.releases.length}
            <optgroup label={heading.title}>
              <option value={heading.id}>{heading.title} overview</option>
              {#each heading.releases as release (release.id)}
                <option value={release.id}>{release.title}</option>
              {/each}
            </optgroup>
          {:else}
            <option value={heading.id}>{heading.title}</option>
          {/if}
        {/each}
      </select>
    </nav>
  {/if}
  <article>
    <div class="category">{index >= 0 ? 'Guides' : 'Reference'}</div>
    <h1>{data.title}</h1>
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- Prerendered from repository Markdown and Shiki only. -->
    {@html data.html}
    {#if index >= 0 && guides[index + 1]}
      <a class="next" href={resolve(guides[index + 1].path)}
        >Next: {guides[index + 1].title} <ArrowRight size={18} /></a
      >
    {/if}
    <footer>
      <a href="https://www.npmjs.com/package/svelte-stripe">npm</a> ·
      <a href="https://github.com/joshnuss/svelte-stripe/blob/main/LICENSE">License</a>
      · <a href="https://github.com/joshnuss/svelte-stripe">GitHub</a>
    </footer>
  </article>
</div>
