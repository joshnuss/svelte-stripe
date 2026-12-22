import vercel from '@sveltejs/adapter-vercel'
import { sveltekit } from '@sveltejs/kit/vite'
import basicSsl from '@vitejs/plugin-basic-ssl'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [sveltekit({ adapter: vercel({ runtime: 'nodejs26.x' }) }), basicSsl()]
})
