<script>
  import { onMount } from 'svelte'

  let twinkling = $state(false)
  let timer = 0
  const schedule = (delay = 4000 + Math.random() * 2000) => {
    twinkling = false
    timer = window.setTimeout(() => (twinkling = true), delay)
  }
  onMount(() => {
    schedule(1000 + Math.random() * 1000)
    return () => clearTimeout(timer)
  })
</script>

<svg class={['spark', { twinkling }]} viewBox="0 0 80 80" fill="currentColor" aria-hidden="true"
  ><path d="M30 0Q32 29 60 32Q32 34 30 64Q28 34 0 32Q28 29 30 0" /><path
    onanimationend={() => schedule()}
    d="M65 42Q66 56 80 57Q66 58 65 73Q64 58 50 57Q64 56 65 42"
  /></svg
>
<svg class="card" viewBox="0 0 320 196" aria-label="Illustrated violet test card"
  ><defs
    ><linearGradient id="violet" x2=".97" y2=".9"
      ><stop stop-color="#b49aff" /><stop offset=".5" stop-color="#7c4dff" /><stop
        offset="1"
        stop-color="#4b1ac0"
      /></linearGradient
    ></defs
  ><rect width="320" height="196" fill="url(#violet)" /><g
    fill="none"
    stroke="white"
    stroke-width=".9"
    opacity=".45"
    >{#each Array.from(Array(32).keys()) as i (i)}<path
        d={`M${45 + i * 6} -20 C${275 + i * 5} 40 ${80 + i * 5} 85 ${268 + i * 5} 221`}
      />{/each}</g
  ><rect x="26" y="43" rx="6" width="40" height="30" fill="#f6eaff" /><path
    d="M26 53h12v10H26m40-10H54v10h12M38 53V43m16 10V43M38 63v10m16-10v10"
    fill="none"
    stroke="#a790de"
  /><path
    d="M79 53q4 5 0 10m5-14q7 9 0 18m5-21q10 12 0 24"
    stroke="white"
    stroke-width="2"
    fill="none"
    stroke-linecap="round"
  /><g fill="white"
    ><text x="25" y="151" font-family="monospace" font-size="21" letter-spacing="2">•••• 4242</text
    ><circle cx="252" cy="146" r="19" opacity=".65" /><circle
      cx="275"
      cy="146"
      r="19"
      opacity=".9"
    /></g
  ></svg
>

<style>
  .card {
    position: absolute;
    bottom: -11%;
    right: -3%;
    width: 49%;
    transform: rotate(-10deg);
    border-radius: 6% / 10%;
    box-shadow: 0 24px 36px -10px #4316ad66;
    overflow: hidden;
  }
  .spark {
    position: absolute;
    right: -5%;
    top: 0;
    width: 14%;
    color: #9a75ff;
    overflow: visible;
  }
  @media (prefers-reduced-motion: no-preference) {
    .twinkling path {
      transform-box: fill-box;
      transform-origin: center;
      animation: twinkle 1.1s ease-in-out;
    }
    .spark path:last-child {
      animation-delay: 240ms;
    }
  }
  @keyframes twinkle {
    45% {
      transform: scale(1.13);
      filter: brightness(1.22);
    }
  }
  @media (max-width: 940px) {
    .card {
      right: 1%;
      bottom: -9%;
    }
    .spark {
      position: static;
      margin-left: auto;
      width: auto;
      height: 70%;
      color: #bca3ff;
    }
  }
  @media (max-width: 580px) {
    .card {
      width: 39%;
      bottom: -5%;
    }
  }
</style>
