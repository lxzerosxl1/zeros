import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'En su forma más simple los paneles muestran una lista de elementos desplegables. Con la prop `multiple` varios pueden quedar abiertos a la vez.'],
  ['Accordion', 'Accordion', 'Con `variant="accordion"` el panel activo no se separa de los demás.'],
  ['Inset', 'Inset', 'Con `variant="inset"` el panel activo se vuelve más angosto.'],
  ['Popout', 'Popout', 'Con `variant="popout"` el panel activo se agranda y los demás se encogen.'],
  ['CustomIcon', 'Custom Icon', 'Personaliza el ícono con las props `expand-icon` / `collapse-icon` o con el slot `actions`.'],
  ['Model', 'Model', 'Controla los paneles desde fuera con `v-model`. Con `multiple`, el modelo es un arreglo con los índices abiertos.'],
  ['CustomizedAccordion', 'Customized Accordion', 'Agrega la clase `z-panels-bordered` para un acordeón con borde y cabecera gris, ideal para preguntas frecuentes.'],
]

export const demos = buildDemos(comps, raws, meta)
