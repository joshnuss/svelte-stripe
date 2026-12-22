<script lang="ts">
  import '../app.css'
  import SiteHeader from './SiteHeader.svelte'
  let { children } = $props()
</script>

<SiteHeader />
{@render children()}
