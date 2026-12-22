<script>
  import { onMount } from 'svelte'

  const storageKey = 'svelte-stripe-assistant'
  const assistants = [
    { name: 'ChatGPT', icon: 'openai', url: 'https://chatgpt.com/' },
    { name: 'Claude', icon: 'claude', url: 'https://claude.ai/new' },
    { name: 'Gemini', icon: 'gemini', url: 'https://gemini.google.com/app' },
    { name: 'Grok', icon: 'grok', url: 'https://grok.com/' }
  ]
  const questions = [
    { short: 'How do I get started?', prompt: 'How do I set up Svelte Stripe?' },
    { short: 'Which flow should I use?', prompt: 'Which Svelte Stripe flow should I use?' },
    { short: 'How do I add Apple Pay?', prompt: 'How do I add Apple Pay with Svelte Stripe?' },
    { short: 'How do I test a payment?', prompt: 'How do I test a Stripe payment?' }
  ]
  let assistant = $state(assistants[0])
  let gemini = $derived(assistant.name === 'Gemini')
  let question = $state('')
  let message = $state('')

  onMount(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      assistant = assistants.find((a) => a.name === saved) || assistants[0]
    } catch {
      // Keep the default when storage is disabled.
    }
  })

  const remember = () => {
    message = ''
    try {
      localStorage.setItem(storageKey, assistant.name)
    } catch {
      // The selection still works for this visit.
    }
  }

  const ask = (text = question) => {
    question = text.trim()
    if (!question) return
    const url = new URL(assistant.url)
    if (gemini) {
      // Gemini ignores questions in the URL.
      copyForGemini()
    } else {
      url.searchParams.set('q', question)
    }
    window.open(url.href, '_blank', 'noopener,noreferrer')
  }

  const copyForGemini = async () => {
    try {
      await navigator.clipboard.writeText(question)
      message = 'Question copied. Paste it into Gemini.'
    } catch {
      message = 'Couldn’t copy automatically. Select your question and copy it into Gemini.'
    }
  }
</script>

<section aria-labelledby="ask">
  <div>
    <h2 id="ask">
      Ask about <span
        >Svelte Stripe<svg aria-hidden="true" viewBox="0 0 40 40" fill="currentColor">
          <path
            d="M16 4Q17 18 31 20Q17 22 16 36Q15 22 1 20Q15 18 16 4"
            fill="none"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
          <path d="M32 0Q33 7 40 8Q33 9 32 16Q31 9 24 8Q31 7 32 0" />
        </svg></span
      >
    </h2>
    <form
      onsubmit={(event) => {
        event.preventDefault()
        ask()
      }}
    >
      <input
        aria-label="Question about Svelte Stripe"
        placeholder="Ask anything…"
        bind:value={question}
        oninput={() => (message = '')}
        required
      />
      <div class="split">
        <button
          type="submit"
          title="Ask {assistant.name} in a new tab"
          aria-label="Ask {assistant.name} in a new tab"
        >
          <i style:mask-image="url(/logos/assistants/{assistant.icon}.svg)"></i><span class="wide"
            >Ask</span
          >
        </button>
        <button
          type="button"
          class="picker"
          popovertarget="providers"
          aria-label="Choose AI assistant"
        >
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"
            ><path
              d="m4 6 4 4 4-4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            /></svg
          >
        </button>
      </div>
      <div id="providers" popover="auto" role="group" aria-label="AI assistants">
        {#each assistants as option (option.name)}
          <button
            type="button"
            popovertarget="providers"
            popovertargetaction="hide"
            aria-pressed={assistant.name === option.name}
            onclick={() => {
              assistant = option
              remember()
            }}
          >
            <i style:mask-image="url(/logos/assistants/{option.icon}.svg)"></i>{option.name}
            {#if assistant.name === option.name}<span aria-hidden="true">✓</span>{/if}
          </button>
        {/each}
      </div>
    </form>
    {#if gemini}
      <p role="status">
        {message || 'Ask copies your question. Paste it into the new Gemini tab.'}
      </p>
    {/if}
    <div class="suggestions">
      {#each questions as { short, prompt } (prompt)}
        <button onclick={() => ask(prompt)}>
          <span class="wide">{prompt}</span><span class="compact">{short}</span>
        </button>
      {/each}
    </div>
  </div>
</section>

<style>
  section {
    display: flex;
    width: min(1120px, 89%);
    min-height: min(50vw, 630px);
    margin: 0 auto clamp(32px, 6vw, 80px);
    padding: clamp(56px, 8vw, 96px) 0;
    border: 1px solid var(--line);
    border-radius: clamp(18px, 3.5vw, 40px);
    background: radial-gradient(ellipse at 20% 100%, var(--soft), transparent 65%),
      radial-gradient(ellipse at 80% 0%, var(--soft), transparent 55%);
  }
  section > div {
    width: min(680px, 92%);
    margin: auto;
    text-align: center;
  }
  h2 {
    margin: 0 0 clamp(28px, 4vw, 40px);
    padding: 0;
    font-size: clamp(22px, 6.7vw, 40px);
    letter-spacing: -0.04em;
    line-height: 1.2;
    font-weight: 660;
  }
  h2 span,
  .suggestions button:hover {
    color: var(--accent);
  }
  h2 span {
    white-space: nowrap;
  }
  h2 svg {
    width: 0.95em;
    vertical-align: -0.08em;
    margin-left: 0.24em;
    color: light-dark(#9063ff, #c1a5ff);
  }
  form,
  .split,
  button {
    display: flex;
    align-items: center;
  }
  form {
    padding: 7px;
    border-radius: 32px;
    border: 1px solid var(--line);
    background: var(--surface);
    box-shadow: 0 6px 24px #45229912;
  }
  form:focus-within {
    border-color: var(--accent);
  }
  input::placeholder {
    color: var(--muted);
  }
  input,
  button {
    font: inherit;
    background: transparent;
    color: inherit;
    border: none;
  }
  input {
    flex: 1;
    min-width: 0;
    text-overflow: ellipsis;
    outline: none;
    padding: 6px 12px;
    font-size: 16px;
  }
  .split {
    background: var(--accent);
    color: var(--surface);
    border-radius: 24px;
  }
  .split button {
    height: 44px;
    padding: 0 14px 0 18px;
    gap: 8px;
    font-weight: 600;
    border-radius: 24px 0 0 24px;
  }
  i {
    width: 20px;
    height: 20px;
    background: currentColor;
    mask-size: contain;
  }
  .split .picker {
    anchor-name: --assistant;
    position: relative;
    padding: 0 14px 0 10px;
    border-radius: 0 24px 24px 0;
  }
  .picker:before {
    content: '';
    position: absolute;
    left: 0;
    height: 22px;
    border-left: 1px solid;
    opacity: 0.4;
  }
  #providers {
    width: 180px;
    padding: 6px;
    border: 1px solid var(--line);
    border-radius: 16px;
    background: var(--surface);
    color: var(--ink);
    box-shadow: 0 10px 30px #120c2926;
  }
  @supports (top: anchor(bottom)) {
    #providers {
      position-anchor: --assistant;
      inset: anchor(bottom) anchor(right) auto auto;
      margin: 12px 0;
      position-try: flip-block;
    }
  }
  #providers button {
    width: 100%;
    height: 44px;
    padding: 0 12px;
    gap: 10px;
    border-radius: 10px;
    font-size: 15px;
    font-weight: 550;
  }
  #providers button:hover,
  #providers button:focus-visible {
    background: var(--soft);
  }
  #providers button[aria-pressed='true'] {
    color: var(--accent);
  }
  #providers span {
    margin-left: auto;
  }
  .split button:focus-visible {
    outline: 2px solid var(--surface);
    outline-offset: -4px;
  }
  .split button:hover {
    background: #231b3626;
  }
  p {
    color: var(--muted);
    font-size: 14px;
    margin: 14px 0 28px;
    text-wrap: balance;
  }
  .suggestions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-top: clamp(28px, 4vw, 40px);
  }
  .suggestions button {
    color: var(--muted);
    text-wrap: balance;
    font-size: 14px;
    font-weight: 500;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 999px;
    padding: 9px 17px;
  }
  .suggestions button:hover {
    border-color: var(--accent);
  }
  .compact {
    display: none;
  }
  @media (max-width: 580px) {
    .wide {
      display: none;
    }
    .compact {
      display: inline;
    }
    .split button,
    .split .picker {
      width: 44px;
      justify-content: center;
      padding: 0;
    }
    input {
      padding-inline: 6px;
    }
  }
</style>
