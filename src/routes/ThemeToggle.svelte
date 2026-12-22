<script lang="ts">
  import { onMount } from 'svelte'

  let dark = $state(false)
  onMount(() => {
    const system = matchMedia('(prefers-color-scheme: dark)')
    const sync = () => {
      const choice = document.documentElement.dataset.theme
      dark = choice ? choice === 'dark' : system.matches
    }
    sync()
    system.addEventListener('change', sync)
    return () => system.removeEventListener('change', sync)
  })

  const toggle = () => {
    dark = !dark
    const choice = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = choice
    try {
      localStorage.setItem('svelte-stripe-theme', choice)
    } catch {
      // The current tab can still switch themes without storage access.
    }
  }
</script>

<button aria-label="Dark mode" aria-pressed={dark} onclick={toggle}>
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    stroke="currentColor"
    fill="none"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    {#if dark}
      <circle cx="12" cy="12" r="4" /><path
        d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
      />
    {:else}
      <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
    {/if}
  </svg>
</button>

<style>
  button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    margin-inline: -18px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: none;
    color: var(--ink);
  }
  button:hover {
    background: var(--soft);
    color: var(--accent);
  }
  @media (max-width: 580px) {
    button {
      margin-inline: -6px;
    }
  }
</style>
