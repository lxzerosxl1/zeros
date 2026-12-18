import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'
import { libInjectCss } from 'vite-plugin-lib-inject-css'
import pkg from './package.json' with { type: 'json' }

/**
 * Compila @zeros/ui como librería (dist/): JavaScript ESM + CSS por entrada.
 * Las dependencias NO se empaquetan: el proyecto que instala Zeros las descarga y las optimiza.
 */
const deps = [...Object.keys(pkg.dependencies), ...Object.keys(pkg.peerDependencies)]
const external = (id: string) => deps.some(d => id === d || id.startsWith(`${d}/`))

/**
 * El orden de las capas CSS debe declararse ANTES que cualquier estilo de Vuetify.
 * Se emite layers.css tal cual (sin minificar) y se importa en la primera línea de index.js.
 */
function layersFirst(): Plugin {
  return {
    name: 'zeros-layers-first',
    apply: 'build',
    generateBundle(_, bundle) {
      this.emitFile({ type: 'asset', fileName: 'layers.css', source: readFileSync(new URL('./src/styles/layers.css', import.meta.url), 'utf8') })
      const index = bundle['index.js']
      if (index?.type === 'chunk') index.code = `import './layers.css';\n${index.code}`
    },
  }
}

const entry = (name: string) => fileURLToPath(new URL(`./src/${name}.ts`, import.meta.url))

export default defineConfig({
  plugins: [
    vue(),
    vuetify({ autoImport: true }), // convierte <VBtn> en imports explícitos de 'vuetify/components'
    libInjectCss(), // cada entrada importa su propio CSS automáticamente
    layersFirst(),
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: false, // dist/types lo genera vue-tsc antes
    sourcemap: true,
    lib: {
      entry: {
        index: entry('index'),
        editor: entry('editor'),
        swiper: entry('swiper'),
        calendar: entry('calendar'),
        map: entry('map'),
        'chart-types': entry('chart-types'),
      },
      formats: ['es'],
    },
    rolldownOptions: { external },
  },
})
