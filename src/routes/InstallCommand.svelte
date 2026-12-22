<script>
  import { onDestroy } from 'svelte'
  import { resolve } from '$app/paths'
  const command = 'pnpm add svelte-stripe'
  /** @type {HTMLElement} */
  let code
  let feedback = $state('')
  let reset = 0
  onDestroy(() => clearTimeout(reset))

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      feedback = 'Copied'
    } catch {
      const selection = window.getSelection()
      if (selection) selection.selectAllChildren(code)
      feedback = 'Selected. Copy manually.'
    }
    clearTimeout(reset)
    reset = window.setTimeout(() => (feedback = ''), 2000)
  }
</script>

<div class="actions">
  <a href={resolve('docs#installation')}>Get started</a>
  <div class="install">
    <button onclick={copy} aria-label="Copy {command}" class={{ copied: feedback === 'Copied' }}>
      <code bind:this={code}>{command}</code>
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <g>
          <rect x="7" y="7" width="11" height="11" rx="2" /><path
            d="M4 13H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v2"
          />
        </g>
        <path class="check" d="M3 10l5 5 9-10" stroke-width="2" />
      </svg>
    </button>
    <span role="status">{feedback}</span>
  </div>
</div>

<style>
  .actions,
  .install,
  a,
  code,
  button {
    display: flex;
    align-items: center;
  }
  .actions {
    gap: 14px;
    flex-wrap: wrap;
    font-weight: 500;
  }
  button,
  code {
    font: inherit;
    letter-spacing: inherit;
  }
  a,
  code {
    height: 54px;
    border-radius: 999px;
    justify-content: center;
    white-space: nowrap;
  }
  a {
    background: #7c4dff;
    color: white;
    padding: 0 26px;
    box-shadow: 0 5px 12px #6034d426;
    text-decoration: none;
  }
  a:hover {
    background: #6034d4;
  }
  .install {
    position: relative;
    color: light-dark(#5426c6, #dccfff);
  }
  code {
    padding: 0 21px;
    background: light-dark(#eae2ff, #382957);
    user-select: text;
  }
  button {
    width: 100%;
    gap: 4px;
    color: inherit;
    background: none;
    border: none;
    padding: 0;
    border-radius: 999px;
  }
  svg {
    flex: none;
    margin: 12px;
    border-radius: 50%;
    overflow: visible;
  }
  .check,
  .copied g {
    opacity: 0;
  }
  .copied .check {
    opacity: 1;
  }
  .copied svg {
    box-shadow: 0 0 0 12px light-dark(#ded2ff, #4d3877);
  }
  button:is(:hover, :focus-visible) code,
  .copied svg {
    background: light-dark(#ded2ff, #4d3877);
  }
  @media (prefers-reduced-motion: no-preference) {
    @media (hover: hover) {
      svg:hover g {
        scale: 1.1;
      }
    }
    code,
    svg {
      transition:
        background-color 160ms ease,
        box-shadow 160ms ease;
    }
    g,
    .check {
      transform-origin: center;
      transition:
        opacity 140ms ease,
        scale 160ms ease;
    }
  }
  span {
    position: absolute;
    right: 0;
    top: calc(100% + 4px);
    font: 500 13px system-ui;
    white-space: nowrap;
  }
  .copied + span {
    clip-path: inset(50%);
  }
  @media (min-width: 941px) and (max-width: 1120px) {
    .actions {
      font-size: 15px;
    }
    code {
      padding: 0 12px;
    }
    a {
      padding: 0 18px;
    }
  }
  @media (max-width: 580px) {
    .actions {
      display: grid;
      grid-template-columns: 1fr;
      padding-inline: 4%;
      font-size: clamp(14px, 4vw, 16px);
    }
    svg {
      position: absolute;
      right: 8px;
    }
    code {
      flex: 1;
      padding: 0 44px;
    }
    a,
    code {
      height: 48px;
    }
  }
</style>
