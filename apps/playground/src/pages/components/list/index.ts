import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', '`VList` puede contener avatares, contenido, acciones y mucho más.'],
  ['Rounded', 'Rounded', 'Usa la prop `rounded` en `VListItem` para redondear los elementos.'],
  ['Density', 'Density', 'La prop `density` ajusta el espaciado: `default`, `comfortable` y `compact`.'],
  ['Nav', 'Nav', 'Con la prop `nav` los elementos ocupan menos ancho y tienen borde redondeado; ideal para menús de navegación.'],
  ['ActionItemGroup', 'Action and item group', 'Una lista `three-line` con acciones. Con `v-model:selected` controlas qué elementos están marcados.'],
  ['SubGroup', 'Sub Group', 'Con `VListGroup` puedes crear grupos y subgrupos desplegables de hasta 2 niveles.'],
  ['TwoLines', 'Two lines and subheader', 'Las listas pueden tener subtítulos de sección, separadores y 1 o más líneas. El subtítulo se corta con puntos suspensivos si es muy largo.'],
  ['ThreeLine', 'Three Line', 'Con `lines="three"` el subtítulo se muestra en hasta 2 líneas y luego se corta.'],
  ['UserList', 'User List', 'Combina avatares, badges de estado y botones para listar usuarios.'],
  ['ProgressList', 'Progress List', 'Una lista con barras de progreso para mostrar avances o habilidades.'],
  ['Shaped', 'Shaped', 'Con `rounded="shaped"` los elementos tienen bordes redondeados solo de un lado.'],
]

export const demos = buildDemos(comps, raws, meta)
