<script lang="ts">
  import '../app.css'
  import { page } from '$app/state'
  import SiteHeader from './SiteHeader.svelte'
  let { children } = $props()
</script>

{#if !page.route.id?.startsWith('/docs/')}
  <SiteHeader />
{/if}
{@render children()}
