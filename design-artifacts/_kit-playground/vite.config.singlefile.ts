// Build de un ÚNICO HTML autocontenido (propuesta-app.html) para compartir.
// Usa hash routing para abrirse por file:// sin servidor.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'path'

export default defineConfig({
  base: './',
  plugins: [
    TanStackRouterVite({ routesDirectory: './src/routes', generatedRouteTree: './src/routes/routeTree.gen.ts' }),
    tailwindcss(),
    react(),
    viteSingleFile(),
  ],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  define: {
    'import.meta.env.VITE_STANDALONE': JSON.stringify('true'),
    'import.meta.env.VITE_SINGLEFILE': JSON.stringify('true'),
  },
})
