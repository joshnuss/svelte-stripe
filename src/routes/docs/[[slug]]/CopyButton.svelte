<script lang="ts">
  import { onDestroy } from 'svelte'
  import Copy from '@lucide/svelte/icons/copy'
  import Check from '@lucide/svelte/icons/check'

  let { code }: { code: HTMLElement } = $props()
  let status = $state('')
  let touching = $state(false)
  let reset: ReturnType<typeof setTimeout>

  /** Copy the snippet or leave it selected for manual copying when the browser blocks access. */
  async function copy() {
    try {
      await navigator.clipboard.writeText(code.textContent!)
      status = 'Copied'
    } catch {
      // Embedded browsers can block the Clipboard API but still allow copying a selection.
      const selection = window.getSelection()!
      selection.selectAllChildren(code)
      status = 'Code selected. Press Ctrl+C or ⌘C to copy.'
      if (document.execCommand?.('copy')) {
        selection.removeAllRanges()
        status = 'Copied'
      }
    }
    clearTimeout(reset)
    reset = setTimeout(() => (status = ''), status === 'Copied' ? 1800 : 5000)
  }

  onDestroy(() => clearTimeout(reset))
</script>

<button
  aria-label="Copy code"
  class={{ copied: status === 'Copied', touching }}
  ontouchstart={() => (touching = true)}
  ontouchend={() => (touching = false)}
  ontouchcancel={() => (touching = false)}
  onclick={copy}
>
  {#if status === 'Copied'}
    <Check size={19} color="#a1ecdf" />
  {:else}
    <Copy size={17} />
  {/if}
</button>
<span role="status" class={{ manual: status && status !== 'Copied' }}>{status}</span>

<style>
  button {
    position: absolute;
    top: 4px;
    right: 4px;
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border: 0;
    border-radius: 50%;
    -webkit-tap-highlight-color: transparent;
    background: transparent;
    color: #c7c1d7;
    outline-offset: -4px;
  }
  button:active,
  button.touching {
    background: #bfaaff30;
  }
  button:hover,
  button:focus-visible {
    color: white;
    outline-color: #bfaaff;
  }
  .manual {
    order: -1;
    padding: 14px 56px 14px 14px;
    color: #f5f2ff;
    border-bottom: 1px solid #423557;
    font-size: 13px;
  }
  span:not(.manual) {
    position: absolute;
    clip-path: inset(50%);
    width: 1px;
    height: 1px;
    overflow: hidden;
  }
  @media (prefers-reduced-motion: no-preference) {
    .copied :global(svg) {
      animation: confirm 240ms ease-out;
    }
  }
  @keyframes confirm {
    0% {
      transform: scale(0.6);
      opacity: 0;
    }
    65% {
      transform: scale(1.18);
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }
</style>
