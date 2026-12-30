import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// base relatif: hasil build bisa ditaruh di subfolder mana pun (mis. GitHub Pages).
export default defineConfig({ base: './', plugins: [tailwindcss()] })
