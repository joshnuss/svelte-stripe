<script lang="ts">
  import { tick } from 'svelte'
  import { resolve } from '$app/paths'
  import CheckoutPreview from './CheckoutPreview.svelte'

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
  ] as const
  let selected = $state<(typeof options)[number]['slug']>(options[0].slug)
  const choices = $derived(
    options.map((option) => ({ ...option, active: selected === option.slug }))
  )
</script>

<section>
  <div class="title">
    <h2>Choose your flow</h2>
    <a href={resolve('docs/examples')}>All examples ↗</a>
  </div>
  <div class="choices">
    {#each choices as option (option.slug)}
      <article>
        <div class="details">
          <h3>
            <button
              aria-expanded={option.active}
              aria-disabled={option.active}
              aria-controls="preview-{option.slug}"
              onclick={async (event) => {
                if (option.active) return
                const article = event.currentTarget.closest('article')
                selected = option.slug
                await tick()
                if (article && article.getBoundingClientRect().top < 0) article.scrollIntoView()
              }}>{option.name}<span aria-hidden="true">{option.active ? '−' : '+'}</span></button
            >
          </h3>
          <div id="preview-{option.slug}" hidden={!option.active}>
            <p>{option.description}</p>
            <div class="links">
              <a href={resolve(`/examples/${option.slug}`)}>Try demo ↗</a><a
                href="https://github.com/joshnuss/svelte-stripe/tree/main/src/routes/examples/{option.slug}"
                >View source ↗</a
              >
            </div>
          </div>
        </div>
        {#if option.active}
          <div class="preview" aria-live="polite">
            <CheckoutPreview flow={option.slug} />
          </div>
        {/if}
      </article>
    {/each}
  </div>
</section>

<style>
  section {
    width: min(1120px, 89%);
    margin: auto;
    padding: 74px 0 95px;
  }
  .title,
  button {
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
    grid-template-rows: repeat(3, auto) 1fr;
    column-gap: 7%;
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
    display: contents;
  }
  .details {
    border-top: 1px solid var(--line);
  }
  article:last-child .details {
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
    background: light-dark(var(--soft), #202026);
    border-radius: 22px;
    padding: 24px clamp(12px, 4vw, 24px);
  }
  @media (min-width: 941px) {
    .title a {
      font-size: 18px;
    }
    .preview {
      grid-area: 1 / 2 / -1;
      min-height: 500px;
    }
  }
  @media (max-width: 940px) {
    .choices {
      display: block;
      margin-top: 24px;
    }
    article {
      display: block;
    }
    article:last-child .details {
      border-bottom: none;
    }
    .preview {
      margin-bottom: 24px;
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
