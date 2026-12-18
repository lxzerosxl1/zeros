# Zeros

Framework personal de componentes UI sobre **Vue 3 + Vuetify (MIT)** con tema y componentes propios.

## Estructura
```
packages/ui/          -> @zeros/ui (el framework)
  src/theme/tokens.ts   colores, opacidades, radios (identidad visual)
  src/theme/vuetify.ts  defaults globales de Vuetify
  src/components/       componentes Z* (envoltorios propios)
  src/styles/main.scss  ajustes globales de estilo
apps/playground/      -> app de demostración / documentación
```

## Comandos
```bash
pnpm install   # instalar dependencias
pnpm dev       # abrir el playground en http://localhost:5173
pnpm build     # compilar
```

## Uso en otro proyecto
```ts
import { createZeros } from '@zeros/ui'
app.use(createZeros())
```

## Íconos
Usa nombres de Lucide en kebab-case: `<VIcon icon="map-pin" />`, `prepend-inner-icon="search"`.
Catálogo: https://lucide.dev/icons

## Licencias
- Vuetify: MIT © Vuetify LLC — https://github.com/vuetifyjs/vuetify/blob/master/LICENSE.md
- Lucide (@lucide/vue): ISC — https://lucide.dev/license
- Inter (@fontsource/inter): OFL 1.1
- Shiki: MIT
