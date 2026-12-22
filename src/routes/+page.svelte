<script lang="ts">
  import { goto } from '$app/navigation'
  import { onMount } from 'svelte'
  import Ask from './Ask.svelte'
  import CardArt from './CardArt.svelte'
  import CheckoutOptions from './CheckoutOptions.svelte'
  import InstallCommand from './InstallCommand.svelte'

  // Old documentation bookmarks have a fragment that never reaches the server.
  const followBookmark = () => {
    const { hash } = location
    if (hash && !document.getElementById(hash.slice(1))) {
      void goto(`/docs${hash}`, { replaceState: true })
    }
  }
  onMount(followBookmark)
</script>

<svelte:window onhashchange={followBookmark} />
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
        <div class="editor">
          <div class="bar"><i></i>Checkout.svelte</div>
          <pre><b>&lt;script&gt;</b>
  <em>import</em> * <em>as</em> Stripe <em>from</em> <span>'svelte-stripe'</span>
<b>&lt;/script&gt;</b>

<b>&lt;Stripe.Elements</b> {'{stripe} {clientSecret}'}<b>&gt;</b>
  <b>&lt;Stripe.PaymentElement /&gt;</b>
<b>&lt;/Stripe.Elements&gt;</b></pre>
        </div>
        <CardArt />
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
      <img src="/logos/payments/apple_pay.svg" alt="Apple Pay" />
      <img src="/logos/payments/google_pay.svg" alt="Google Pay" />
      <img src="/logos/payments/paypal.svg" alt="PayPal" />
      <img src="/logos/payments/visa.svg" alt="Visa" />
      <img src="/logos/payments/master.svg" alt="Mastercard" />
      <img src="/logos/payments/american_express.svg" alt="American Express" />
    </div>
  </section>
  <CheckoutOptions />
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
  .art:before {
    content: '';
    position: absolute;
    inset: -18% -30%;
    background: radial-gradient(#9a75ff70 1px, transparent 1.4px) 0 0/19px 19px;
    mask-image: radial-gradient(ellipse, black 20%, transparent 72%);
    z-index: -1;
    pointer-events: none;
  }
  .editor {
    width: 95%;
    background: #231b36;
    color: #f5f2ff;
    border-radius: 18px;
    box-shadow:
      0 25px 55px -16px #35148b55,
      0 0 0 7px light-dark(#ffffff50, #ffffff18);
    overflow: hidden;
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
    .art:before {
      animation: drift 6s ease-in-out infinite alternate;
    }
    .more svg {
      animation: bounce 1.4s ease-in-out 3;
    }
  }
  @keyframes drift {
    to {
      transform: translate(6px, -9px);
      opacity: 0.65;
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
    padding: 36px 0;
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
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: clamp(12px, 2vw, 32px);
  }
  .marks img {
    width: min(6.4vw, 78px);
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
      text-align: center;
    }
    .marks img {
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
      grid-template-columns: repeat(3, 1fr);
      gap: 14px 24px;
    }
    .marks img {
      width: min(21vw, 76px);
    }
    #methods p {
      max-width: 32ch;
      margin: 8px auto 0;
    }
  }
</style>
