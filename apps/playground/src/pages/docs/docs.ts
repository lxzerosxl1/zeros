/** Contenido de la documentación de Zeros. Cada sección: id (ancla), título, texto y ejemplos de código opcionales. */
export interface DocSection {
  id: string
  title: string
  icon: string
  intro: string
  points?: string[]
  code?: { lang: string; code: string }[]
  table?: { head: string[]; rows: string[][] }
}

export const sections: DocSection[] = [
  {
    id: 'introduccion', title: 'Introducción', icon: 'book-open',
    intro: 'Zeros es un framework propio de componentes UI para paneles administrativos y apps internas, construido sobre Vue 3 y Vuetify 4. Trae un tema, componentes con prefijo Z, íconos Lucide, gráficos, menú lateral y control de acceso, listos para usar.',
    points: [
      'Todo el código es propio; las dependencias tienen licencias permisivas (MIT o Apache-2.0).',
      'Textos y ejemplos en español.',
      'Los componentes Z aceptan todas las props, eventos y slots del componente de Vuetify en el que se basan.',
    ],
  },
  {
    id: 'instalacion', title: 'Instalación', icon: 'download',
    intro: 'Zeros se publica como paquete privado en GitHub Packages (@lxzerosxl1/zeros-ui) y se instala con el alias @zeros/ui. Lo más simple es crear el proyecto desde el starter, que ya lo trae configurado.',
    code: [
      { lang: 'bash', code: '# .npmrc del proyecto (token con permiso read:packages en GITHUB_TOKEN)\n@lxzerosxl1:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}\n\n# instalar\npnpm add @zeros/ui@npm:@lxzerosxl1/zeros-ui vue vue-router vuetify\npnpm add -D vite @vitejs/plugin-vue vite-plugin-vuetify sass-embedded\n\n# actualizar a la última versión\npnpm update @zeros/ui' },
      { lang: 'ts', code: "// main.ts (los estilos se cargan solos)\nimport { createApp } from 'vue'\nimport { createZeros } from '@zeros/ui'\nimport App from './App.vue'\n\ncreateApp(App).use(createZeros()).mount('#app')" },
    ],
  },
  {
    id: 'estructura', title: 'Estructura del proyecto', icon: 'folder-tree',
    intro: 'Dónde está cada cosa:',
    table: {
      head: ['Carpeta', 'Contenido'],
      rows: [
        ['packages/ui/src/components', 'Componentes Z (ZCard, ZDialog, ZChart, ZLayout…)'],
        ['packages/ui/src/theme', 'Colores, opacidades, radios y configuración de Vuetify'],
        ['packages/ui/src/styles/main.scss', 'Estilos del framework (en la capa vuetify-overrides)'],
        ['packages/ui/src/icons', 'Set de íconos Lucide para Vuetify'],
        ['apps/playground/src/pages', 'Páginas de ejemplo'],
        ['apps/playground/src/navigation', 'Menú lateral (datos)'],
        ['apps/playground/src/data', 'Datos inventados de las demos'],
      ],
    },
  },
  {
    id: 'tema', title: 'Tema y colores', icon: 'palette',
    intro: 'Toda la identidad visual sale de theme/tokens.ts. Cambia un color ahí y se actualiza en todo el framework, incluidos los gráficos.',
    code: [
      { lang: 'ts', code: "// packages/ui/src/theme/tokens.ts\nexport const colors = {\n  primary: '#3D7BFD',\n  success: '#22B573',\n  warning: '#F5A524',\n  error: '#EF4E4E',\n  // …\n}" },
      { lang: 'vue', code: '<!-- Botón para cambiar entre tema claro y oscuro -->\n<ZThemeSwitcher />' },
    ],
  },
  {
    id: 'componentes', title: 'Componentes', icon: 'blocks',
    intro: 'Se registran solos con createZeros(). Los más usados:',
    table: {
      head: ['Componente', 'Para qué sirve'],
      rows: [
        ['ZLayout', 'Estructura del panel: menú lateral, barra superior y contenido'],
        ['ZCard · ZCardActions · ZMoreMenu', 'Tarjetas con título, acciones y menú de tres puntos'],
        ['ZTextField · ZSelect · ZAutocomplete · ZCombobox · ZTextarea', 'Campos de formulario con el estilo de Zeros'],
        ['ZCheckbox · ZRadioGroup · ZSwitch · ZCustomRadios · ZCustomCheckboxes', 'Opciones, incluidas tarjetas seleccionables'],
        ['ZDateTimePicker', 'Fecha, hora y rangos (flatpickr) en español'],
        ['ZDialog', 'Diálogos con título, subtítulo, tamaños y encabezado centrado'],
        ['ZStepper', 'Asistentes por pasos'],
        ['ZChart', 'Gráficos (ECharts) con los colores del tema'],
        ['ZStat*', 'Tarjetas de estadísticas'],
        ['ZKanban · ZDropzone · ZTour · ZRating', 'Tablero, subida de archivos, tour guiado y calificación'],
        ['ZCodeBlock', 'Código resaltado con botón de copiar'],
      ],
    },
  },
  {
    id: 'iconos', title: 'Íconos', icon: 'face-grinning',
    intro: 'Zeros usa Lucide. Escribe el nombre en kebab-case en cualquier prop de ícono. Puedes buscarlos todos en UI Elements → Icons.',
    code: [{ lang: 'vue', code: '<VIcon icon="truck" />\n<VBtn prepend-icon="plus">Agregar</VBtn>\n<ZTextField prepend-inner-icon="search" />' }],
  },
  {
    id: 'formularios', title: 'Formularios y validación', icon: 'list-checks',
    intro: 'Los validadores devuelven true o un mensaje en español y se usan en la prop rules.',
    code: [{ lang: 'vue', code: "<script setup lang=\"ts\">\nimport { requiredValidator, emailValidator } from '@zeros/ui'\n</script>\n\n<ZTextField v-model=\"correo\" label=\"Correo\" :rules=\"[requiredValidator, emailValidator]\" />" }],
    points: ['Disponibles: requiredValidator, emailValidator, minLengthValidator, maxLengthValidator, passwordValidator, confirmedValidator, betweenValidator, integerValidator, regexValidator, alphaValidator.'],
  },
  {
    id: 'graficos', title: 'Gráficos', icon: 'chart-column',
    intro: 'ZChart recibe una opción normal de ECharts y le aplica el tema. Los tipos básicos (línea, barras, torta, radar) vienen incluidos; los demás se cargan aparte para no engordar la app.',
    code: [{ lang: 'vue', code: "<script setup lang=\"ts\">\nimport { useChartColors, type EChartsOption } from '@zeros/ui'\nimport '@zeros/ui/chart-types' // dispersión, velas, mapa de calor, polar\n\nconst c = useChartColors()\nconst option = computed<EChartsOption>(() => ({\n  xAxis: { type: 'category', data: ['Lun', 'Mar', 'Mié'] },\n  yAxis: { type: 'value' },\n  series: [{ type: 'bar', data: [120, 200, 150], color: c.value.primary }],\n}))\n</script>\n\n<ZChart :option=\"option\" :height=\"300\" />" }],
  },
  {
    id: 'entradas', title: 'Entradas separadas', icon: 'package',
    intro: 'Las piezas pesadas tienen su propio punto de entrada; solo se descargan en las páginas que las importan.',
    table: {
      head: ['Importación', 'Incluye'],
      rows: [
        ["@zeros/ui/editor", 'ZEditor (editor de texto enriquecido, TipTap)'],
        ["@zeros/ui/swiper", 'ZSwiper y ZSwiperSlide (carruseles)'],
        ["@zeros/ui/calendar", 'ZCalendar (FullCalendar)'],
        ["@zeros/ui/map", 'ZMap (Leaflet)'],
        ["@zeros/ui/chart-types", 'Tipos de gráfico adicionales para ZChart'],
      ],
    },
  },
  {
    id: 'menu', title: 'Menú lateral', icon: 'panel-left',
    intro: 'El menú se define con datos. Admite encabezados, grupos de hasta tres niveles, insignias, enlaces externos, ítems deshabilitados y permisos.',
    code: [{ lang: 'ts', code: "export const navItems: ZNavItem[] = [\n  { heading: 'Apps' },\n  { title: 'Email', icon: 'mail', to: '/apps/email', badge: '3' },\n  {\n    title: 'Usuarios', icon: 'users',\n    children: [\n      { title: 'Lista', to: '/apps/user/list' },\n      { title: 'Detalle', to: '/apps/user/view/1', match: '/apps/user/view' },\n    ],\n  },\n  { title: 'Deshabilitado', icon: 'eye-off', disabled: true },\n  { title: 'Sitio externo', icon: 'globe', href: 'https://ejemplo.com' },\n]" }],
  },
  {
    id: 'acceso', title: 'Control de acceso', icon: 'shield',
    intro: 'createAbility define qué puede hacer cada rol. Con eso se ocultan tarjetas, se filtra el menú y se protegen rutas. Pruébalo en Others → Access Control.',
    code: [{ lang: 'ts', code: "const ability = createAbility({\n  roles: {\n    admin: [{ action: 'manage', subject: 'all' }],\n    user: [{ action: 'read', subject: 'Common' }],\n  },\n  initial: 'user',\n})\n\n// Menú filtrado\nconst menu = computed(() => filterNavItems(navItems, ability.can))\n\n// Rutas protegidas\nrouter.beforeEach(to => {\n  const rule = to.meta.ability\n  if (rule && !ability.can(rule)) return '/pages/misc/not-authorized'\n})" }],
  },
  {
    id: 'layouts', title: 'Layouts', icon: 'layout-template',
    intro: 'Cada ruta elige su layout con meta.layout:',
    table: {
      head: ['meta.layout', 'Resultado'],
      rows: [
        ['(sin valor)', 'Panel con menú lateral y barra superior (ZLayout)'],
        ["'blank'", 'Página limpia, sin menú: login, registro, 404…'],
        ["'front'", 'Sitio público con su propia barra y pie: landing, precios…'],
      ],
    },
  },
]
