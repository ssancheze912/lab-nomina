import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'path'

// Build del entregable estático: un único HTML autocontenido (CSS+JS inline) con hash routing.
// Salida: dist-singlefile/index.html → se copia a design-artifacts/propuesta-app.html
export default defineConfig({
  plugins: [
    TanStackRouterVite({ routesDirectory: './src/routes', generatedRouteTree: './src/routes/routeTree.gen.ts' }),
    tailwindcss(),
    react(),
    viteSingleFile(),
  ],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  build: {
    outDir: 'dist-singlefile',
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
    chunkSizeWarningLimit: 100000,
  },
})
