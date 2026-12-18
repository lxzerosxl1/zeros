import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

export default defineConfig({
  plugins: [
    vue(),
    vuetify({ autoImport: true }), // importa solo los componentes de Vuetify que se usan
  ],
  resolve: {
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
      // El playground usa el CÓDIGO FUENTE de Zeros (recarga instantánea al editar el framework).
      // Los proyectos que instalan el paquete usan la versión compilada (dist/).
      { find: /^@zeros\/ui$/, replacement: fileURLToPath(new URL('../../packages/ui/src/index.ts', import.meta.url)) },
      { find: /^@zeros\/ui\/(.*)$/, replacement: fileURLToPath(new URL('../../packages/ui/src/$1.ts', import.meta.url)) },
    ],
  },
  server: { port: 5173, open: true },
})
