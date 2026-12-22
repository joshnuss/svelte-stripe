<script>
  import { onMount } from 'svelte'

  // Public GitHub Sponsors snapshot for the first render and offline builds.
  let sponsors = $state([
    { login: 'StephenGunn', name: 'Stephen Gunn' },
    { login: 'kiwicopple', name: 'Copple' },
    { login: 'Hejtmus', name: 'Filip Holčík' },
    { login: 'thnxdev', name: 'thanks.dev' },
    { login: 'syntaxfm', name: 'Syntax' }
  ])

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
    {#each sponsors as { login, name } (login)}
      <a href="https://github.com/{login}" title="@{login}">
        <img
          src="https://github.com/{login}.png?size=176"
          width="88"
          height="88"
          alt=""
          loading="lazy"
        />
        {name}
      </a>
    {/each}
    <a
      class="invite"
      href="https://github.com/sponsors/joshnuss"
      aria-label="And you: become a sponsor"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        aria-hidden="true"
      >
        <path
          id="sponsor-heart"
          pathLength="100"
          d="M12 21 3.5 12.5a5.7 5.7 0 0 1 8-8l.5.5.5-.5a5.7 5.7 0 0 1 8 8Z"
        />
        <use href="#sponsor-heart" />
        <use href="#sponsor-heart" class="glint" />
      </svg>
      And you
    </a>
  </div>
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
    font-size: clamp(32px, 5vw, 52px);
    line-height: 1.2;
    letter-spacing: -0.04em;
    font-weight: 660;
  }
  span,
  .faces .invite {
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
    gap: 4px;
  }
  .faces a {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    width: 118px;
    padding: 14px 4px;
    border-radius: 16px;
    color: var(--ink);
    font-size: 14px;
    font-weight: 550;
    line-height: 1.4;
    overflow-wrap: anywhere;
    text-wrap: balance;
    text-decoration: none;
  }
  .faces img,
  .faces svg {
    width: min(19vw, 88px);
    height: auto;
    border: 1px solid var(--line);
    border-radius: 50%;
  }
  .faces svg {
    padding: min(5vw, 24px);
    background: var(--soft);
  }
  .faces a:is(:hover, :focus-visible) {
    color: var(--accent);
    background: var(--soft);
  }
  .invite use {
    stroke: #bd79ff;
    stroke-linecap: round;
    stroke-dasharray: 26 74;
    filter: drop-shadow(0 0 1.5px #ae52ff);
    opacity: 0;
  }
  .invite .glint {
    stroke: #fff1ff;
    stroke-dasharray: 6 94;
    filter: none;
  }
  @media (prefers-reduced-motion: no-preference) {
    .invite use {
      animation: sweep 6s linear 2s infinite;
    }
    .invite .glint {
      animation-delay: 1.79s;
    }
  }
  @keyframes sweep {
    0% {
      stroke-dashoffset: 11;
    }
    3%,
    17% {
      opacity: 1;
    }
    20%,
    100% {
      stroke-dashoffset: -89;
      opacity: 0;
    }
  }
  @media (max-width: 830px) {
    .faces {
      max-width: 362px;
      margin: auto;
    }
    .faces a {
      width: calc((100% - 8px) / 3);
      padding: 10px 2px;
      font-size: clamp(13px, 3.6vw, 14px);
    }
  }
</style>
