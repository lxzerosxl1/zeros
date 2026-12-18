# @lxzerosxl1/zeros-ui

Zeros: framework de componentes UI para paneles administrativos y apps internas,
construido sobre **Vue 3 + Vuetify 4**, con íconos **Lucide** y gráficos **ECharts**.

Paquete privado, publicado en GitHub Packages.

## Instalar en un proyecto

1. Crea un archivo `.npmrc` en la raíz del proyecto:

   ```
   @lxzerosxl1:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
   ```

   `GITHUB_TOKEN` es una variable de entorno con un token de GitHub con permiso `read:packages`.

2. Instala Zeros con el alias `@zeros/ui` y sus dependencias base:

   ```bash
   pnpm add @zeros/ui@npm:@lxzerosxl1/zeros-ui vue vue-router vuetify
   pnpm add -D vite @vitejs/plugin-vue vite-plugin-vuetify sass-embedded typescript vue-tsc
   ```

3. En `vite.config.ts` activa los plugins de Vue y Vuetify:

   ```ts
   import vue from '@vitejs/plugin-vue'
   import vuetify from 'vite-plugin-vuetify'
   export default defineConfig({ plugins: [vue(), vuetify({ autoImport: true })] })
   ```

4. En `main.ts`:

   ```ts
   import { createZeros } from '@zeros/ui'
   createApp(App).use(createZeros()).use(router).mount('#app')
   ```

Los estilos se cargan solos. Lo más fácil es empezar desde el **starter**, que ya trae todo esto.

## Entradas

| Importación | Incluye |
|---|---|
| `@zeros/ui` | Tema, componentes Z, layout, menú, Theme Customizer, control de acceso, validadores |
| `@zeros/ui/editor` | ZEditor (TipTap) |
| `@zeros/ui/swiper` | ZSwiper, ZSwiperSlide |
| `@zeros/ui/calendar` | ZCalendar (FullCalendar) |
| `@zeros/ui/map` | ZMap (Leaflet) |
| `@zeros/ui/chart-types` | Tipos de gráfico extra para ZChart |

## Actualizar

```bash
pnpm update @zeros/ui
```
