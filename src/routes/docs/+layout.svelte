<script lang="ts">
  import '../../prism-theme.css'
  let { children } = $props()
  let expanded = $state(false)
</script>

<div id="container">
  <aside class="toc">
    <button aria-expanded={expanded} aria-controls="contents" onclick={() => (expanded = !expanded)}
      >On this page {expanded ? '−' : '+'}</button
    >
    <nav id="contents" class:expanded aria-label="Documentation">
      <ul>
        <li>
          <a href="/docs#installation">Installation</a>
        </li>
        <li>
          <a href="/docs#docs">Docs</a>

          <ul>
            <li>
              <a href="/docs#set-up-stripe">Set up Stripe</a>
            </li>
            <li>
              <a href="/docs#creating-a-payment-intent">Creating a payment intent</a>
            </li>
            <li>
              <a href="/docs#accepting-payments">Accepting payments</a>

              <ul>
                <li>
                  <a href="/docs#payment-element">Payment element</a>
                </li>
                <li>
                  <a href="/docs#link-authentication">Link authentication</a>
                </li>
                <li>
                  <a href="/docs#credit-cards">Credit cards</a>
                </li>
                <li>
                  <a href="/docs#googlepay--applepay">GooglePay &amp; ApplePay</a>
                </li>
                <li>
                  <a href="/docs#sepa">SEPA</a>
                </li>
                <li>
                  <a href="/docs#ideal">iDEAL</a>
                </li>
              </ul>
            </li>
            <li>
              <a href="/docs#webhooks">Webhooks</a>
            </li>
          </ul>
        </li>
        <li>
          <a href="/docs#styling">Styling</a>
        </li>
        <li>
          <a href="/docs#examples">Examples</a>
        </li>
        <li>
          <a href="/docs#sponsors">Sponsors</a>
        </li>
      </ul>
    </nav>
  </aside>

  <main>
    {@render children()}
  </main>
</div>
