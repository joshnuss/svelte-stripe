<script lang="ts">
  import { resolve } from '$app/paths'
  import GitHubIcon from './GitHubIcon.svelte'
  import ThemeToggle from './ThemeToggle.svelte'
</script>

<header>
  <a href={resolve('/')} class="logo"
    ><img src="/favicon.svg" alt="" /><span>svelte<span>stripe</span></span></a
  >
  <nav>
    <a href={resolve('docs')}>Docs</a><a href={resolve('docs/examples')}>Examples</a>
    <ThemeToggle />
    <a href="https://github.com/joshnuss/svelte-stripe" aria-label="GitHub"
      ><GitHubIcon /><span>GitHub</span></a
    >
  </nav>
</header>

<style>
  header,
  nav,
  a {
    display: flex;
    align-items: center;
  }
  header {
    width: min(1120px, 89%);
    margin: auto;
    justify-content: space-between;
    height: 78px;
  }
  nav {
    gap: 32px;
    font-weight: 600;
    font-size: 15px;
  }
  a {
    color: var(--ink);
    text-decoration: none;
    gap: 8px;
  }
  a:hover,
  .logo span span {
    color: var(--accent);
  }
  .logo {
    font-size: 22px;
    font-weight: 750;
    letter-spacing: -1px;
  }
  .logo img {
    width: 36px;
  }
  nav a:last-child {
    border-left: 1px solid var(--line);
    padding-left: 26px;
  }
  @media (max-width: 580px) {
    header {
      height: 66px;
      width: 92%;
    }
    .logo {
      font-size: 18px;
      gap: 4px;
    }
    .logo img {
      width: 28px;
    }
    nav {
      font-size: 14px;
      gap: 12px;
    }
    nav a:last-child {
      border: none;
      padding: 0;
    }
    nav span {
      display: none;
    }
  }
  @media (max-width: 400px) {
    .logo img {
      display: none;
    }
    nav {
      gap: 8px;
      font-size: 13px;
    }
    .logo {
      font-size: 16px;
    }
  }
</style>
