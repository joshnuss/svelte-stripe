<section id="benefits" aria-labelledby="benefits-title">
  <h2 id="benefits-title">Why Svelte Stripe?</h2>
  <ol>
    <li>
      <h3>Skip the boilerplate</h3>
      <p>
        Add <code>&lt;PaymentElement /&gt;</code> to your form. Svelte Stripe handles mounting, updates,
        and cleanup for you.
      </p>
    </li>
    <li>
      <h3>Keep your layout</h3>
      <p>
        Put wallets above your form or a shipping address beside the cart. Arrange Stripe components
        alongside your own.
      </p>
    </li>
    <li>
      <h3>Stay close to Stripe</h3>
      <p>
        Get TypeScript hints for Stripe options and events. Use <code>bind:element</code> to call
        methods like <code>focus()</code> directly.
      </p>
    </li>
  </ol>
</section>

<style>
  section {
    width: min(1120px, 89%);
    margin: auto;
    padding: clamp(48px, 6vw, 80px) 0;
    border-bottom: 1px solid var(--line);
  }
  h2,
  h3 {
    margin: 0;
    padding: 0;
    font-weight: 660;
    letter-spacing: -0.04em;
    line-height: 1.23;
  }
  h2 {
    font-size: clamp(min(9vw, 34px), 3.7vw, 54px);
  }
  ol {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: clamp(28px, 4vw, 60px);
    list-style: none;
    margin: 44px 0 0;
    padding: 0;
  }
  li::before {
    content: counter(list-item, decimal-leading-zero);
    display: block;
    color: var(--accent);
    font: 600 18px/1.4 monospace;
  }
  h3 {
    font-size: clamp(21px, 2.4vw, 23px);
    margin: 14px 0 10px;
  }
  p {
    color: var(--muted);
    margin: 0;
    text-wrap: pretty;
  }
  code {
    color: var(--accent);
    font-size: 0.9em;
    line-height: 1;
  }
  @media (max-width: 800px) {
    ol {
      grid-template-columns: 1fr;
      margin-top: 32px;
    }
    li {
      position: relative;
      padding-left: 2.25rem;
    }
    li::before {
      position: absolute;
      left: 0;
    }
    h3 {
      margin-top: 0;
    }
  }
</style>
