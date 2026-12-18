import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', '`VDataTable` ordena y pagina solo: pásale `headers` e `items`.'],
  ['Dense', 'Dense', 'Con `density="compact"` las filas ocupan menos alto.'],
  ['CellSlot', 'Cell Slot', 'Personaliza una columna con el slot `item.<clave>` (avatar, montos, chips de estado…).'],
  ['RowSelection', 'Row Selection', 'Con `show-select` y `v-model` obtienes los IDs de las filas seleccionadas.'],
  ['FixedHeader', 'Fixed Header', 'Con `height` y `fixed-header` los encabezados quedan fijos al desplazarte.'],
  ['ExpandableRows', 'Expandable Rows', 'Agrega la columna `data-table-expand` y el slot `expanded-row` para mostrar más detalle.'],
  ['GroupingRows', 'Grouping Rows', 'Agrupa las filas con `group-by`; el slot `group-header` permite abrir y cerrar cada grupo.'],
  ['RowEditing', 'Row Editing via Dialog', 'Edita o elimina una fila desde un diálogo, con validación del formulario.'],
  ['ExternalPagination', 'External Pagination', 'Reemplaza el pie con el slot `bottom` y controla la página con `v-model:page`.'],
  ['KitchenSink', 'Kitchen Sink', 'Búsqueda, celdas personalizadas, grupo de avatares, estado del pago y botón para eliminar.'],
]

export const demos = buildDemos(comps, raws, meta)
