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
    'How do I set up Svelte Stripe in SvelteKit?',
    'Which Svelte Stripe checkout flow should I use?',
    'How do I add Apple Pay and Google Pay with Svelte Stripe?',
    'How do I test a failed payment with Svelte Stripe?'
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
    <h2 id="ask">Ask about <span>Svelte Stripe</span></h2>
    <form
      onsubmit={(event) => {
        event.preventDefault()
        ask()
      }}
    >
      <input
        aria-label="Question about Svelte Stripe"
        placeholder="Ask a question…"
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
          <i style:mask-image="url(/logos/assistants/{assistant.icon}.svg)"></i>Ask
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
        {#each assistants as option}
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
      {#each questions as suggestion}
        <button onclick={() => ask(suggestion)}
          >{suggestion}<span aria-hidden="true">↗</span></button
        >
      {/each}
    </div>
  </div>
</section>

<style>
  section {
    background: linear-gradient(var(--surface), var(--soft));
    border-top: 1px solid var(--line);
    padding: clamp(48px, 6vw, 80px) 0;
  }
  section > div {
    width: min(680px, 89%);
    margin: auto;
    text-align: center;
  }
  h2 {
    margin: 0 0 24px;
    padding: 0;
    font-size: clamp(30px, 3.7vw, 54px);
    letter-spacing: -0.04em;
    line-height: 1.2;
    font-weight: 660;
  }
  span,
  .suggestions button:hover {
    color: var(--accent);
  }
  h2 span {
    white-space: nowrap;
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
    margin-top: 24px;
  }
  .suggestions button {
    width: 100%;
    justify-content: space-between;
    gap: 16px;
    text-align: left;
    font-weight: 500;
    border-top: 1px solid var(--line);
    padding: 16px 0;
  }
  .suggestions button:last-child {
    border-bottom: 1px solid var(--line);
  }
  @media (max-width: 400px) {
    .split button {
      padding: 0 9px 0 12px;
      gap: 5px;
    }
    input {
      padding-inline: 6px;
    }
  }
</style>
