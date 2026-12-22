<script lang="ts">
  import GitHubIcon from '../GitHubIcon.svelte'
  import './docs.css'
  import { onMount } from 'svelte'
  import { page } from '$app/state'
  import { resolve } from '$app/paths'
  import { afterNavigate } from '$app/navigation'
  import Menu from '@lucide/svelte/icons/menu'
  import X from '@lucide/svelte/icons/x'
  import ThemeToggle from '../ThemeToggle.svelte'
  import Rocket from '@lucide/svelte/icons/rocket'
  import CreditCard from '@lucide/svelte/icons/credit-card'
  import Wallet from '@lucide/svelte/icons/wallet'
  import PanelsTopLeft from '@lucide/svelte/icons/panels-top-left'
  import Palette from '@lucide/svelte/icons/palette'
  import Webhook from '@lucide/svelte/icons/webhook'
  import Blocks from '@lucide/svelte/icons/blocks'
  import CodeXml from '@lucide/svelte/icons/code-xml'
  import History from '@lucide/svelte/icons/history'
  import FileText from '@lucide/svelte/icons/file-text'
  import { guides, reference } from '../../docs/navigation.js'
  import { version } from '../../../package.json'

  let { children } = $props()
  let menu: HTMLDialogElement
  const groups = [
    {
      label: 'Guides',
      items: guides,
      icons: [Rocket, CreditCard, Wallet, PanelsTopLeft, Palette, Webhook]
    },
    { label: 'Reference', items: reference, icons: [Blocks, CodeXml, History] }
  ].map(({ label, items, icons }) => ({
    label,
    items: items.map((item, i) => ({ ...item, Icon: icons[i] }))
  }))
  const path = $derived(page.url.pathname.slice(1))
  afterNavigate(() => menu.close())

  onMount(() => {
    /**
     * Close the drawer only for backdrop clicks, not clicks on its padding.
     * @param {MouseEvent} event Click dispatched to the dialog.
     */
    function dismiss(event: MouseEvent) {
      if (event.target === menu && event.clientX >= menu.getBoundingClientRect().right) {
        menu.close()
      }
    }
    menu.addEventListener('click', dismiss)
    return () => menu.removeEventListener('click', dismiss)
  })
</script>

{#snippet sidebar()}
  <nav class="sidebar" aria-label="Documentation">
    {#each groups as group (group.label)}
      <h2>{group.label}</h2>
      {#each group.items as item (item.path)}
        <a
          href={resolve(item.path)}
          aria-current={path === item.path ? 'page' : undefined}
          onclick={() => menu.close()}
        >
          <item.Icon size={17} />{item.title}
        </a>
      {/each}
    {/each}
    <a href={resolve('llms.txt')} data-sveltekit-reload><FileText size={17} />llms.txt</a>
    <div class="sponsor">
      Sponsored by <a href="https://stripe.com"
        ><img src="/logos/stripe.svg" alt="Stripe" width="55" /></a
      >
    </div>
  </nav>
{/snippet}

<div class="docs">
  <header>
    <div class="bar">
      <a class="brand" href={resolve('/')}>
        <img src="/favicon.svg" alt="" /><span>svelte<span>stripe</span></span>
      </a>
      <a class="version" href={resolve('docs/changelog')}>v{version}</a>
      <nav class="tabs" aria-label="Sections">
        <a href={resolve('docs')} class={{ active: guides.some((g) => g.path === path) }}>Guides</a>
        <a href={resolve('docs/components')} class={{ active: path === 'docs/components' }}
          >Components</a
        >
        <a href={resolve('docs/examples')} class={{ active: path.startsWith('docs/examples') }}
          >Examples</a
        >
      </nav>
      <div class="actions">
        <ThemeToggle />
        <a class="github" href="https://github.com/joshnuss/svelte-stripe"><GitHubIcon />GitHub</a>
        <button class="menu" onclick={() => menu.showModal()} aria-haspopup="dialog"
          ><Menu size={19} /> Menu</button
        >
      </div>
    </div>
  </header>

  <dialog bind:this={menu} aria-label="Navigation">
    <button class="menu" onclick={() => menu.close()}><X size={18} /> Close</button>
    {@render sidebar()}
  </dialog>

  <div class="shell">
    <aside>{@render sidebar()}</aside>
    <main>{@render children()}</main>
  </div>
</div>
