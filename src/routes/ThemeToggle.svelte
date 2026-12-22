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
    <path
      d={dark
        ? 'M16 12C16 10 14 8 12 8C10 8 8 10 8 12C8 14 10 16 12 16C14 16 16 14 16 12Z'
        : 'M21 13C14 15 9 10 11 3C6 3 3 7 3 12C3 17 7 21 12 21C17 21 21 18 21 13Z'}
    />
    <path
      class="rays"
      d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
    />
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
  .rays {
    transform-origin: center;
  }
  button[aria-pressed='false'] .rays {
    opacity: 0;
    transform: rotate(-24deg) scale(0.55);
  }
  @media (prefers-reduced-motion: no-preference) {
    path {
      transition:
        d 220ms ease-in-out,
        transform 220ms ease-out,
        opacity 160ms ease-out;
    }
  }
  @media (max-width: 580px) {
    button {
      margin-inline: -6px;
    }
  }
</style>
