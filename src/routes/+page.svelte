<script lang="ts">
  import { goto } from '$app/navigation'
  import { resolve } from '$app/paths'
  import { onMount } from 'svelte'
  import Ask from './Ask.svelte'
  import CardArt from './CardArt.svelte'
  import CheckoutOptions from './CheckoutOptions.svelte'
  import HeroDots from './HeroDots.svelte'
  import InstallCommand from './InstallCommand.svelte'
  import Sponsors from './Sponsors.svelte'

  const methods = [
    ['apple_pay', 'Apple Pay', 'https://www.apple.com/apple-pay/'],
    ['google_pay', 'Google Pay', 'https://pay.google.com/about/'],
    ['link', 'Link by Stripe', 'https://link.com/'],
    ['visa', 'Visa', 'https://www.visa.com/'],
    ['master', 'Mastercard', 'https://www.mastercard.com/'],
    ['american_express', 'American Express', 'https://www.americanexpress.com/'],
    ['paypal', 'PayPal', 'https://www.paypal.com/']
  ]
  let tooltip = $state('')

  // Old documentation bookmarks have a fragment that never reaches the server.
  const followBookmark = () => {
    const { hash } = location
    if (hash && !document.getElementById(hash.slice(1))) {
      void goto(resolve(`docs#${hash.slice(1)}`), { replaceState: true })
    }
  }
  onMount(followBookmark)
</script>

<svelte:window
  onhashchange={followBookmark}
  onkeydown={(event) => {
    if (event.key === 'Escape') tooltip = ''
  }}
/>
<svelte:head>
  <title>Svelte Stripe | Stripe payments for Svelte</title>
  <meta
    name="description"
    content="Build a checkout in Svelte or SvelteKit with Stripe components for cards, wallets and more."
  />
</svelte:head>

<main class="landing">
  <div class="wash">
    <section class="hero">
      <div>
        <h1>Stripe payments<br />for <span>Svelte.</span></h1>
        <p>Build a checkout in Svelte or SvelteKit with components for cards, wallets and more.</p>
        <InstallCommand />
      </div>
      <div class="art">
        <HeroDots />
        <div class="editor">
          <div class="bar"><i></i>Checkout.svelte<CardArt /></div>
          <pre><b>&lt;script&gt;</b>
  <em>import</em> * <em>as</em> Stripe <em>from</em> <span>'svelte-stripe'</span>
<b>&lt;/script&gt;</b>

<b>&lt;Stripe.Elements</b> {'{stripe} {clientSecret}'}<b>&gt;</b>
  <b>&lt;Stripe.PaymentElement /&gt;</b>
<b>&lt;/Stripe.Elements&gt;</b></pre>
        </div>
      </div>
    </section>
    <a class="more" href="#methods"
      >See why developers love Svelte Stripe
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"
        ><path
          d="M10 2v15m-6-6 6 6 6-6"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
        /></svg
      >
    </a>
  </div>
  <section id="methods">
    <div>
      <h2>Cards and wallets</h2>
      <p>Supports a wide variety of global and regional payment methods.</p>
    </div>
    <div class="marks">
      {#each methods as [icon, name, href] (icon)}
        <a
          {href}
          target="_blank"
          rel="noopener noreferrer"
          onpointerenter={() => (tooltip = icon)}
          onpointerleave={() => (tooltip = '')}
          onfocus={() => (tooltip = icon)}
          onblur={() => {
            if (tooltip === icon) tooltip = ''
          }}
        >
          <img src="/logos/payments/{icon}.svg" alt={name} />
          {#if tooltip === icon}
            <span aria-hidden="true">{name}</span>
          {/if}
        </a>
      {/each}
    </div>
  </section>
  <CheckoutOptions />
  <Sponsors />
  <Ask />
</main>

<style>
  .landing {
    --muted: light-dark(#5d576e, #c7c1d7);
    overflow: clip;
    color: var(--ink);
    line-height: 1.65;
    letter-spacing: -0.012em;
  }
  section {
    width: min(1120px, 89%);
    margin: auto;
  }
  .wash {
    background: radial-gradient(ellipse at 81% 61%, light-dark(#e3d9ff, #392860), transparent 49%),
      linear-gradient(var(--surface), var(--soft));
    border-bottom: 1px solid var(--line);
  }
  .hero {
    display: grid;
    grid-template-columns: 53% 47%;
    align-items: center;
    padding: 68px 0 78px;
  }
  h1,
  h2 {
    margin: 0;
    padding: 0;
    color: inherit;
  }
  h1 {
    font-size: min(5.35vw, 67px);
    font-weight: 690;
    letter-spacing: -0.045em;
    line-height: 1.16;
  }
  h1 span {
    color: light-dark(#7c4dff, #b499ff);
  }
  p {
    color: var(--muted);
    text-wrap: pretty;
  }
  .hero p {
    font-size: clamp(18px, 1.55vw, 22px);
    max-width: 23em;
    margin: 25px 0 31px;
    letter-spacing: -0.015em;
  }
  .art {
    position: relative;
    isolation: isolate;
    height: 415px;
    display: flex;
    align-items: center;
  }
  .editor {
    width: 95%;
    background: #231b36;
    color: #f5f2ff;
    border-radius: 18px;
    box-shadow:
      0 25px 55px -16px #35148b55,
      0 0 0 7px light-dark(#ffffff50, #ffffff18);
    margin-bottom: 30px;
    letter-spacing: normal;
  }
  .bar {
    border-bottom: 1px solid #ffffff21;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 54px;
    padding: 0 6%;
    font: 14px monospace;
  }
  .bar i {
    background: #9a75ff;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    box-shadow:
      17px 0 #bca3ff,
      34px 0 #dfd4ff;
    margin-right: 52px;
  }
  pre {
    margin: 0;
    padding: 6% 6% 12%;
    font: clamp(12px, 1.15vw, 16px) / 1.8 monospace;
    overflow: auto;
  }
  pre b {
    color: #c7adff;
    font-weight: 400;
  }
  pre em {
    color: #ffc2e5;
    font-style: normal;
  }
  pre span {
    color: #a1ecdf;
  }
  .more {
    display: flex;
    align-items: center;
    gap: 8px;
    width: fit-content;
    max-width: 90%;
    margin: auto;
    padding: 0 0 28px;
    color: var(--muted);
    text-decoration: none;
    font-size: clamp(13px, 3.6vw, 16px);
  }
  .more:hover {
    color: var(--accent);
  }
  @media (prefers-reduced-motion: no-preference) {
    .more svg {
      animation: bounce 1.4s ease-in-out 3;
    }
  }
  @keyframes bounce {
    50% {
      transform: translateY(6px);
    }
  }
  #methods {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding: 44px 0;
    border-bottom: 1px solid var(--line);
  }
  h2 {
    font-size: 23px;
    letter-spacing: -0.04em;
    font-weight: 660;
    line-height: 1.23;
  }
  #methods p {
    font-size: 14px;
    margin: 6px 0 0;
  }
  .marks {
    display: flex;
    justify-content: center;
    gap: min(1.5vw, 18px);
  }
  .marks a {
    position: relative;
    width: min(6.4vw, 78px);
    border-radius: 8% / 13%;
    text-decoration: none;
  }
  .marks a:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  .marks span {
    position: absolute;
    bottom: calc(100% + 9px);
    left: 50%;
    transform: translateX(-50%);
    padding: 6px 10px;
    border-radius: 8px;
    color: var(--surface);
    background: var(--ink);
    font:
      500 13px/1.4 Inter,
      sans-serif;
    white-space: nowrap;
  }
  .marks span::after {
    content: '';
    position: absolute;
    inset: 100% 0 -9px;
  }
  .marks img {
    display: block;
    width: 100%;
    background: light-dark(white, #d1d1d1);
    border: 1px solid light-dark(#bdbdbd, #999);
    border-radius: 8% / 13%;
    filter: var(--badge-filter, grayscale(1));
    box-shadow: 0 2px 3px #231b3610;
  }
  :global([data-theme='dark']) .landing {
    --badge-filter: grayscale(1) invert(1) brightness(0.9);
  }
  @media (prefers-color-scheme: dark) {
    :global(html:not([data-theme])) .landing {
      --badge-filter: grayscale(1) invert(1) brightness(0.9);
    }
  }
  @media (max-width: 940px) {
    .hero {
      grid-template-columns: 100%;
      max-width: 540px;
      padding: 55px 0 90px;
      gap: 34px;
    }
    .art {
      width: 100%;
      height: auto;
      aspect-ratio: 1.26;
    }
    .editor {
      width: 100%;
      margin-bottom: 5%;
    }
    pre {
      font-size: clamp(9px, 2.67vw, 16px);
    }
    h1 {
      font-size: min(10.5vw, 61px);
    }
    #methods {
      flex-direction: column;
      gap: 44px;
      text-align: center;
    }
    .marks a {
      width: min(11vw, 74px);
    }
  }
  @media (max-width: 580px) {
    .hero {
      padding: 42px 0 70px;
      gap: 28px;
    }
    .hero p {
      margin: 19px 0 24px;
    }
    .bar {
      height: 36px;
      font-size: 11px;
    }
    .bar i {
      width: 7px;
      height: 7px;
      box-shadow:
        12px 0 #bca3ff,
        24px 0 #dfd4ff;
      margin-right: 29px;
    }
    .editor {
      border-radius: 12px;
    }
    .marks {
      width: min(100%, 358px);
      flex-wrap: wrap;
      gap: 18px;
    }
    .marks a {
      width: calc((100% - 54px) / 4);
    }
    .marks a:nth-child(n + 5) span {
      top: calc(100% + 9px);
      bottom: auto;
    }
    .marks a:nth-child(n + 5) span::after {
      inset: -9px 0 100%;
    }
    #methods p {
      max-width: 32ch;
      margin: 8px auto 0;
    }
  }
</style>
