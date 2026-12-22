<script>
  import { onMount } from 'svelte'

  // Public GitHub Sponsors snapshot for the first render and offline builds.
  let sponsors = $state(['StephenGunn', 'kiwicopple', 'Hejtmus', 'thnxdev', 'syntaxfm'])

  onMount(async () => {
    try {
      const response = await fetch('/sponsors')
      if (response.status === 200) sponsors = await response.json()
    } catch {
      // Keep the snapshot when the refresh fails.
    }
  })
</script>

<section aria-labelledby="sponsors">
  <h2 id="sponsors">Because of <span>you</span></h2>
  <p>Svelte Stripe is free and open source.<br />Thank you to our sponsors, past and present.</p>
  <a class="stripe" href="https://stripe.com"
    ><img src="/logos/stripe.svg" width="200" alt="Stripe" /></a
  >
  <div class="faces">
    {#each sponsors as login}
      <a href="https://github.com/{login}" title="@{login}">
        <img
          src="https://github.com/{login}.png?size=128"
          width="64"
          height="64"
          alt="@{login}"
          loading="lazy"
        />
      </a>
    {/each}
  </div>
  <a class="sponsor" href="https://github.com/sponsors/joshnuss">Become a sponsor ↗</a>
</section>

<style>
  section {
    width: min(1120px, 89%);
    margin: auto;
    border-top: 1px solid var(--line);
    padding: clamp(48px, 6vw, 80px) 0;
    text-align: center;
  }
  h2 {
    margin: 0;
    padding: 0;
    font-size: clamp(32px, 5vw, 44px);
    line-height: 1.2;
    letter-spacing: -0.04em;
    font-weight: 660;
  }
  span,
  .sponsor {
    color: var(--accent);
  }
  p {
    color: var(--muted);
    max-width: 44ch;
    margin: 14px auto 0;
    text-wrap: balance;
  }
  .stripe {
    display: block;
    width: fit-content;
    margin: 18px auto;
  }
  .faces {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: min(3vw, 16px);
    margin-bottom: 24px;
  }
  .faces img {
    display: block;
    width: min(15vw, 64px);
    height: auto;
    border: 1px solid var(--line);
    border-radius: 50%;
  }
  .sponsor {
    font-weight: 600;
    text-decoration: none;
  }
  .sponsor:hover {
    text-decoration: underline;
  }
</style>
