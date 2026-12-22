<script>
  import { onMount } from 'svelte'

  /** @type {HTMLCanvasElement} */
  let canvas

  onMount(() => {
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    let frame = 0
    let visible = false
    let pointerX = 0
    let pointerY = 0
    let active = false
    let strength = 0

    const draw = (now = performance.now()) => {
      cancelAnimationFrame(frame)
      if (!visible) return
      const { width, height } = canvas.getBoundingClientRect()
      const animate = motion.matches
      const time = animate ? now / 1000 : 0
      strength = animate ? strength + (Number(active) - strength) * 0.09 : 0
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = '#9a75ff'
      ctx.beginPath()
      for (let y = 9; y < height; y += 19) {
        const left = 9 + 3 * Math.sin(time + y / 80)
        for (let x = left; x < width; x += 19) {
          const top = y + 4 * Math.sin(time * 1.2 + x / 90)
          const dx = pointerX - x
          const dy = pointerY - top
          const pull = strength * Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 135)
          const px = x + dx * pull * 0.22
          const py = top + dy * pull * 0.22
          const radius = 1.25 + pull * 0.9
          ctx.moveTo(px + radius, py)
          ctx.arc(px, py, radius, 0, Math.PI * 2)
        }
      }
      ctx.globalAlpha = 0.5
      ctx.fill()
      if (animate) frame = requestAnimationFrame(draw)
    }
    const resize = new ResizeObserver(([entry]) => {
      const scale = Math.min(devicePixelRatio, 2)
      canvas.width = entry.contentRect.width * scale
      canvas.height = entry.contentRect.height * scale
      ctx.scale(scale, scale)
      draw()
    })
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      draw()
    })
    const refresh = () => draw()
    const leave = () => (active = false)
    /** @param {PointerEvent} event Pointer position relative to the dot canvas. */
    const move = (event) => {
      if (!visible || !motion.matches || event.pointerType === 'touch') return
      const bounds = canvas.getBoundingClientRect()
      pointerX = event.clientX - bounds.left
      pointerY = event.clientY - bounds.top
      active = true
    }
    resize.observe(canvas)
    visibility.observe(canvas)
    motion.addEventListener('change', refresh)
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', leave)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility.disconnect()
      motion.removeEventListener('change', refresh)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', leave)
    }
  })
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
  canvas {
    position: absolute;
    top: -18%;
    left: -30%;
    width: 160%;
    height: 136%;
    mask-image: radial-gradient(ellipse, black 24%, transparent 72%);
    z-index: -1;
    pointer-events: none;
  }
</style>
