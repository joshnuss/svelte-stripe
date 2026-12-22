<script lang="ts">
  import ThemeToggle from './ThemeToggle.svelte'
</script>

<header>
  <a href="/" class="logo"
    ><svg viewBox="0 0 40 40" aria-hidden="true"
      ><g transform="rotate(-14 20 20)"
        ><rect x="2" y="7" width="36" height="26" rx="7" fill="#7c4dff" /><path
          d="M2 15h36"
          stroke="#cbbaff"
          stroke-width="5"
        /><path d="M9 25h9" stroke="white" stroke-width="3" stroke-linecap="round" /></g
      ></svg
    ><span>svelte<span>stripe</span></span></a
  >
  <nav>
    <a href="/docs">Docs</a><a href="/docs#examples">Examples</a>
    <ThemeToggle />
    <a href="https://github.com/joshnuss/svelte-stripe" aria-label="GitHub"
      ><svg width="21" viewBox="0 0 24 24" fill="currentColor"
        ><path
          d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.71-1.3-3.71-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.69.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.91.1-.71.38-1.2.7-1.48-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.19 1.13-2.96-.11-.28-.49-1.4.11-2.92 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.51 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.52.22 2.64.11 2.92.7.77 1.13 1.76 1.13 2.96 0 4.23-2.57 5.16-5.02 5.43.4.34.75 1.01.75 2.04v3.04c0 .29.2.64.76.53A11 11 0 0 0 12 1"
        /></svg
      ><span>GitHub</span></a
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
  .logo svg {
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
    .logo svg {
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
    .logo svg {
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
