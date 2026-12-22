<script>
  /** @type {{ flow: string }} */
  let { flow } = $props()
</script>

{#snippet cardNumber()}
  <div class="field">
    1234 1234 1234 1234
    <span class="brands">
      {#each ['visa', 'master', 'american_express'] as brand (brand)}
        <img src="/logos/payments/{brand}.svg" alt="" />
      {/each}
    </span>
  </div>
{/snippet}

<div class="sheet">
  <strong>T-shirt<span>$24.00</span></strong>
  {#if flow === 'express-checkout'}
    <div class="wallet">
      <svg role="img" aria-label="Apple Pay" viewBox="19 27 127 55">
        <use href="/logos/payments/apple_pay.svg#logo" />
      </svg>
    </div>
    <div class="wallet">
      <svg role="img" aria-label="Google Pay" viewBox="4 6 30 12">
        <use href="/logos/payments/google_pay.svg#logo" />
      </svg>
    </div>
  {:else}
    {#if flow === 'embedded-checkout'}
      <div>Contact information</div>
      <div class="field">Email</div>
      <div>Card information</div>
      <div class="group">
        {@render cardNumber()}
        <div class="pair">
          <div class="field">MM / YY</div>
          <div class="field">CVC</div>
        </div>
      </div>
      <div>Billing address</div>
      <div class="group">
        <div class="field">United States <span>⌄</span></div>
        <div class="field">Address line 1</div>
        <div class="pair">
          <div class="field">City</div>
          <div class="field">ZIP code</div>
        </div>
      </div>
    {:else}
      <div class="pair methods">
        <div class="field">
          <svg width="18" height="16" viewBox="0 0 18 16" fill="currentColor" aria-hidden="true">
            <rect y="2" width="18" height="12" rx="2" /><path
              stroke="var(--surface)"
              stroke-width="2"
              d="M0 6h18"
            />
          </svg>
          Card
        </div>
        <div class="field">
          <svg width="18" height="16" viewBox="0 0 18 16" fill="currentColor" aria-hidden="true">
            <path d="M9 0 0 5v1h18V5zM2 7h2v6H2zm6 0h2v6H8zm6 0h2v6h-2zM0 14h18v2H0z" />
          </svg>
          Bank
        </div>
      </div>
      <div>Card number</div>
      {@render cardNumber()}
      <div class="pair">
        <div>
          Expiration date
          <div class="field">MM / YY</div>
        </div>
        <div>
          Security code
          <div class="field">CVC</div>
        </div>
      </div>
      <div class="pair">
        <div>
          Country
          <div class="field">United States <span>⌄</span></div>
        </div>
        <div>
          ZIP code
          <div class="field">12345</div>
        </div>
      </div>
    {/if}
    <div class="pay">Pay $24.00</div>
  {/if}
</div>

<style>
  .sheet {
    --border: light-dark(#d8d6df, #60606c);
    width: min(360px, 100%);
    border: 1px solid light-dark(var(--line), #45454e);
    border-radius: 16px;
    background: light-dark(white, #303037);
    padding: clamp(14px, 4vw, 22px);
    box-shadow: 0 10px 30px light-dark(#231b3610, #0003);
    font-size: 13px;
    font-weight: 500;
    line-height: 1.4;
  }
  @media (prefers-reduced-motion: no-preference) {
    .sheet {
      animation: enter 300ms ease-out;
    }
  }
  @keyframes enter {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
  }
  strong,
  .field {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  strong {
    font-size: 18px;
    margin-bottom: 16px;
  }
  .pair {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .field {
    padding: 8px 10px;
    background: light-dark(white, #27272e);
    border: 1px solid var(--border);
    border-radius: 6px;
    color: var(--muted);
    font-weight: 400;
    margin: 4px 0 10px;
  }
  .methods .field {
    justify-content: start;
    gap: 8px;
    font-weight: 550;
  }
  .methods .field:first-child {
    color: var(--ink);
  }
  .brands {
    display: flex;
    gap: 3px;
  }
  img {
    width: 23px;
    background: light-dark(white, #d1d1d1);
    filter: var(--badge-filter, none);
    border-radius: 2px;
  }
  .group {
    margin: 4px 0 10px;
    background: var(--border);
    border: 1px solid var(--border);
    border-radius: 7px;
    overflow: hidden;
    display: grid;
  }
  .group,
  .group .pair {
    gap: 1px;
  }
  .group .field {
    margin: 0;
    border: none;
    border-radius: 0;
  }
  .pay,
  .wallet {
    display: grid;
    place-items: center;
    height: 44px;
    margin-top: 10px;
    border-radius: 7px;
    background: var(--accent);
    color: var(--surface);
    font-size: 15px;
    font-weight: 600;
  }
  .wallet {
    background: light-dark(black, white);
    color: light-dark(white, black);
  }
  .wallet svg {
    height: 24px;
  }
  @media (hover: hover) {
    .field:hover {
      border-color: color-mix(in srgb, var(--border), var(--accent) 45%);
      background: light-dark(#f8f6ff, #34323f);
      color: var(--ink);
    }
    .pay:hover,
    .wallet:hover {
      opacity: 0.9;
    }
  }
  @media (prefers-reduced-motion: no-preference) {
    .field {
      transition:
        background-color 140ms,
        border-color 140ms,
        color 140ms;
    }
    .pay,
    .wallet {
      transition: opacity 140ms;
    }
  }
  @media (max-width: 360px) {
    .sheet {
      font-size: 12px;
    }
    .field {
      padding-inline: 6px;
    }
  }
</style>
