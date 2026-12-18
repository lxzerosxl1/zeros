import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'Una alerta muestra un mensaje breve e importante; puede llevar título, ícono y botón de cierre.'],
  ['Colors', 'Colors', 'La prop `color` cambia el color de fondo de la alerta.'],
  ['Icons', 'Icons', 'La prop `icon` agrega un ícono al inicio de la alerta. Si defines `type`, este ícono reemplaza al del tipo; con `:icon="false"` lo quitas.'],
  ['Border', 'Border', 'La prop `border` agrega un borde a uno de los 4 lados. Combínala con `color`, `type` e `icon` para crear acentos propios.'],
  ['ColoredBorder', 'Colored Border', 'Usa un fondo neutro con `border` y `border-color` para que el acento de color esté solo en el borde.'],
  ['Density', 'Density', 'La prop `density` reduce la altura de la alerta: `default`, `comfortable` (por defecto en Zeros) y `compact`.'],
  ['Type', 'Type', 'La prop `type` aplica 4 estilos predefinidos con su ícono y color: `success`, `info`, `warning` y `error`.'],
  ['Closable', 'Closable', 'La prop `closable` agrega un botón de cierre al final; al pulsarlo, el valor pasa a false y la alerta se oculta.'],
  ['VModel', 'v-model support', 'Enlaza la alerta con `v-model` para ocultarla o volver a mostrarla desde tu código.'],
  ['Outlined', 'Outlined', 'Con `variant="outlined"` la alerta usa el color en el texto y el borde, con fondo transparente.'],
  ['Tonal', 'Tonal', 'Con `variant="tonal"` la alerta usa un fondo suave del mismo color que el texto.'],
  ['Elevation', 'Elevation', 'Usa la prop `elevation` para darle sombra a la alerta (0 a 24).'],
  ['Prominent', 'Prominent', 'La prop `prominent` destaca más la alerta aumentando el tamaño del ícono.'],
]

export const demos = buildDemos(comps, raws, meta)
