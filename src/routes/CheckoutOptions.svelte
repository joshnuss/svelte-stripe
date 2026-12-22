<script lang="ts">
  const options = [
    {
      name: 'Payment Element',
      slug: 'payment-element',
      description:
        'Keep your own layout and let Stripe show eligible payment methods in a single form.'
    },
    {
      name: 'Express Checkout',
      slug: 'express-checkout',
      description:
        'Add Apple Pay and Google Pay above your form. Customers see the wallets available on their device.'
    },
    {
      name: 'Embedded Checkout',
      slug: 'embedded-checkout',
      description:
        'Put a complete Stripe checkout inside your page. Create a Checkout Session on your server to get started.'
    }
  ]
  let selected = $state(options[0])
</script>

<section>
  <div class="title">
    <h2>Choose your checkout</h2>
    <a href="/docs#examples">All examples ↗</a>
  </div>
  <div class="choices">
    <div>
      {#each options as option}
        {@const active = selected.slug === option.slug}
        <article>
          <h3>
            <button
              aria-expanded={active}
              aria-disabled={active}
              aria-controls="preview-{option.slug}"
              onclick={() => (selected = option)}
              >{option.name}<span aria-hidden="true">{active ? '−' : '+'}</span></button
            >
          </h3>
          <div id="preview-{option.slug}" hidden={!active}>
            <p>{option.description}</p>
            <div class="links">
              <a href="/examples/{option.slug}">Try demo ↗</a><a
                href="https://github.com/joshnuss/svelte-stripe/tree/main/src/routes/examples/{option.slug}"
                >View source ↗</a
              >
            </div>
          </div>
        </article>
      {/each}
    </div>
    <div class="preview" aria-live="polite">
      <div class="sheet">
        <strong>Sample order<span>$24.00</span></strong>
        {#if selected.slug === 'express-checkout'}
          <div class="wallet">Apple Pay</div>
          <div class="wallet">Google Pay</div>
        {:else}
          {#if selected.slug === 'embedded-checkout'}
            <div>Email address</div>
            <div>Card details</div>
            <div>Billing address</div>
          {:else}
            <div>4242 4242 4242 4242</div>
            <div>12 / 30 &nbsp; &nbsp; •••</div>
          {/if}
          <div class="pay">Pay $24.00</div>
        {/if}
      </div>
    </div>
  </div>
</section>

<style>
  section {
    width: min(1120px, 89%);
    margin: auto;
    padding: 74px 0 95px;
  }
  .title,
  button,
  strong {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  h2,
  h3 {
    color: inherit;
    margin: 0;
    padding: 0;
  }
  h2 {
    font-size: clamp(34px, 3.7vw, 54px);
    letter-spacing: -0.04em;
    font-weight: 660;
    line-height: 1.23;
  }
  a {
    color: var(--accent);
    font-weight: 600;
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }
  .choices {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 7%;
    margin-top: 44px;
  }
  button {
    background: none;
    color: inherit;
    border: none;
    font: inherit;
    text-align: left;
    width: 100%;
    font-weight: 600;
    letter-spacing: -0.035em;
    font-size: 22px;
    padding: 20px 0;
  }
  button:hover,
  button[aria-expanded='true'] {
    color: var(--accent);
  }
  article {
    border-top: 1px solid var(--line);
  }
  article:last-child {
    border-bottom: 1px solid var(--line);
  }
  p {
    color: var(--muted);
    max-width: 28em;
    margin: 0;
  }
  .links {
    display: flex;
    gap: 24px;
    margin: 16px 0 25px;
    font-size: 15px;
  }
  .preview {
    display: grid;
    place-items: center;
    background: var(--soft);
    border-radius: 22px;
    padding: 36px 20px;
  }
  .sheet {
    width: min(340px, 100%);
    border: 1px solid var(--line);
    border-radius: 16px;
    background: var(--surface);
    padding: 24px;
    box-shadow: 0 10px 30px #231b3610;
    font-size: 14px;
  }
  strong {
    font-size: 18px;
    margin-bottom: 18px;
  }
  .sheet div {
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 10px 12px;
    margin-top: 8px;
    color: var(--muted);
  }
  .sheet .pay,
  .sheet .wallet {
    text-align: center;
    background: #7c4dff;
    color: white;
    font-weight: 600;
    border: 0;
  }
  .sheet .wallet {
    background: #231b36;
  }
  @media (max-width: 940px) {
    .choices {
      grid-template-columns: 1fr;
      gap: 25px;
      margin-top: 24px;
    }
    .title {
      align-items: start;
      flex-direction: column;
      gap: 15px;
    }
    section {
      padding: 50px 0;
    }
  }
  @media (max-width: 580px) {
    button {
      font-size: 20px;
    }
  }
</style>
