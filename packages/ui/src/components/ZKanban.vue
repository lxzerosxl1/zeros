<script setup lang="ts" generic="T extends Record<string, any>">
import { onBeforeUnmount, ref } from 'vue'

/**
 * Tablero Kanban con arrastrar y soltar (mouse y táctil, sin dependencias).
 *
 *   <ZKanban v-model="columnas" @move="onMove">
 *     <template #item="{ item }"><MiTarjeta :tarea="item" /></template>
 *   </ZKanban>
 *
 * - `columns` (v-model): `{ id, title, items: T[] }[]`. Se reordena en el lugar.
 * - Las tarjetas se arrastran entre columnas; las columnas se reordenan
 *   arrastrando desde su encabezado (o un elemento con `data-z-kanban-handle`).
 * - En pantallas táctiles el arrastre empieza manteniendo pulsada la tarjeta.
 * - Los botones, enlaces y campos dentro de una tarjeta no inician arrastre.
 * - Slots: `header`, `item`, `footer` (por columna) y `append` (tras la última columna).
 */
export interface ZKanbanColumn<I = any> {
  id: string | number
  title: string
  items: I[]
}

const columns = defineModel<ZKanbanColumn<T>[]>({ required: true })
const props = withDefaults(defineProps<{
  itemKey?: string
  /** Ancho de cada columna en px. */
  columnWidth?: number
  /** Permitir reordenar columnas. */
  sortableColumns?: boolean
}>(), { itemKey: 'id', columnWidth: 300, sortableColumns: true })

const emit = defineEmits<{
  move: [e: { item: T; from: ZKanbanColumn<T>; to: ZKanbanColumn<T>; index: number }]
  'move-column': [e: { column: ZKanbanColumn<T>; index: number }]
}>()

const board = ref<HTMLElement>()
const dragging = ref<{ type: 'item' | 'column'; key: unknown } | null>(null)

const INTERACTIVE = 'button, a, input, textarea, select, [contenteditable="true"], .v-field, [data-z-kanban-ignore]'
let pending: { e: PointerEvent; el: HTMLElement; type: 'item' | 'column'; col: number; idx: number; timer?: number } | null = null
let ghost: HTMLElement | null = null
let offset = { x: 0, y: 0 }
let fromCol: ZKanbanColumn<T> | null = null
let lastX = 0
let scrollRaf = 0

function onDown(e: PointerEvent, type: 'item' | 'column', col: number, idx: number) {
  if (e.button !== 0 || (e.target as HTMLElement).closest(INTERACTIVE)) return
  const el = e.currentTarget as HTMLElement
  pending = { e, el, type, col, idx }
  // En táctil, mantener pulsado 250 ms; así el desplazamiento normal sigue funcionando
  if (e.pointerType === 'touch') pending.timer = window.setTimeout(() => pending && start(pending.e), 250)
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  window.addEventListener('pointercancel', onUp)
  window.addEventListener('touchmove', blockTouch, { passive: false })
}

function start(e: PointerEvent) {
  if (!pending) return
  const { el, type, col, idx } = pending
  const rect = el.getBoundingClientRect()
  offset = { x: e.clientX - rect.left, y: e.clientY - rect.top }
  ghost = el.cloneNode(true) as HTMLElement
  ghost.classList.add('z-kanban__ghost')
  Object.assign(ghost.style, { width: `${rect.width}px`, height: `${rect.height}px`, left: `${rect.left}px`, top: `${rect.top}px` })
  // Dentro de la app para que herede las variables del tema
  ;(board.value!.closest('.v-application') ?? document.body).appendChild(ghost)
  const column = columns.value[col]!
  fromCol = column
  dragging.value = type === 'item'
    ? { type, key: column.items[idx]![props.itemKey] }
    : { type, key: column.id }
  document.body.classList.add('z-kanban-dragging')
  if (pending.timer) clearTimeout(pending.timer)
  pending = null
}

function blockTouch(e: TouchEvent) {
  if (dragging.value) e.preventDefault()
}

function onMove(e: PointerEvent) {
  if (pending && !dragging.value) {
    const dx = e.clientX - pending.e.clientX
    const dy = e.clientY - pending.e.clientY
    if (Math.hypot(dx, dy) < 6) return
    if (pending.e.pointerType === 'touch') return cancelPending() // se movió antes de tiempo: es un scroll
    start(pending.e)
  }
  if (!dragging.value || !ghost) return
  e.preventDefault()
  ghost.style.left = `${e.clientX - offset.x}px`
  ghost.style.top = `${e.clientY - offset.y}px`
  lastX = e.clientX
  autoScroll()
  if (dragging.value.type === 'item') moveItem(e.clientX, e.clientY)
  else moveColumn(e.clientX)
}

function columnEls() {
  return Array.from(board.value!.querySelectorAll<HTMLElement>(':scope > .z-kanban__column'))
}

function moveItem(x: number, y: number) {
  const els = columnEls()
  let ci = els.findIndex(c => { const r = c.getBoundingClientRect(); return x >= r.left && x <= r.right })
  if (ci < 0) return
  const target = columns.value[ci]!
  const cards = Array.from(els[ci]!.querySelectorAll<HTMLElement>('.z-kanban__item'))
  const key = dragging.value!.key
  // Posición de destino: antes de la primera tarjeta cuyo centro está por debajo del puntero
  let index = 0
  cards.forEach((c, i) => {
    if (target.items[i]?.[props.itemKey] === key) return
    const r = c.getBoundingClientRect()
    if (y > r.top + r.height / 2) index = i + 1
  })
  const srcCol = columns.value.find(c => c.items.some(it => it[props.itemKey] === key))!
  const srcIdx = srcCol.items.findIndex(it => it[props.itemKey] === key)
  if (srcCol === target && srcIdx < index) index -= 1
  if (srcCol === target && srcIdx === index) return
  const [item] = srcCol.items.splice(srcIdx, 1)
  target.items.splice(index, 0, item!)
}

function moveColumn(x: number) {
  const els = columnEls()
  const key = dragging.value!.key
  const src = columns.value.findIndex(c => c.id === key)
  let index = 0
  els.forEach((c, i) => {
    if (i === src) return
    const r = c.getBoundingClientRect()
    if (x > r.left + r.width / 2) index = i < src ? i + 1 : i
  })
  if (index === src) return
  const [col] = columns.value.splice(src, 1)
  columns.value.splice(index, 0, col!)
}

// Desplaza el tablero cuando el puntero se acerca a los bordes
function autoScroll() {
  cancelAnimationFrame(scrollRaf)
  const b = board.value
  if (!b || !dragging.value) return
  const r = b.getBoundingClientRect()
  const speed = lastX < r.left + 60 ? -12 : lastX > r.right - 60 ? 12 : 0
  if (!speed) return
  b.scrollLeft += speed
  scrollRaf = requestAnimationFrame(autoScroll)
}

function cancelPending() {
  if (pending?.timer) clearTimeout(pending.timer)
  pending = null
  cleanup()
}

function onUp() {
  if (pending) return cancelPending()
  const d = dragging.value
  if (d) {
    if (d.type === 'item') {
      const to = columns.value.find(c => c.items.some(it => it[props.itemKey] === d.key))!
      const index = to.items.findIndex(it => it[props.itemKey] === d.key)
      emit('move', { item: to.items[index]!, from: fromCol!, to, index })
    }
    else {
      const index = columns.value.findIndex(c => c.id === d.key)
      emit('move-column', { column: columns.value[index]!, index })
    }
    // Evita que el "click" posterior al soltar abra la tarjeta
    window.addEventListener('click', swallow, { capture: true, once: true })
    setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 0)
  }
  cleanup()
}
function swallow(e: Event) {
  e.stopPropagation()
  e.preventDefault()
}

function cleanup() {
  ghost?.remove()
  ghost = null
  dragging.value = null
  fromCol = null
  cancelAnimationFrame(scrollRaf)
  document.body.classList.remove('z-kanban-dragging')
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerup', onUp)
  window.removeEventListener('pointercancel', onUp)
  window.removeEventListener('touchmove', blockTouch)
}
onBeforeUnmount(cleanup)

const isDragged = (type: 'item' | 'column', key: unknown) => dragging.value?.type === type && dragging.value.key === key
</script>

<template>
  <div ref="board" class="z-kanban" :style="{ '--z-kanban-col': `${columnWidth}px` }">
    <section
      v-for="(column, ci) in columns"
      :key="column.id"
      class="z-kanban__column"
      :class="{ 'is-dragging': isDragged('column', column.id) }"
    >
      <header
        class="z-kanban__header"
        :class="{ 'is-handle': sortableColumns }"
        @pointerdown="sortableColumns && onDown($event, 'column', ci, 0)"
      >
        <slot name="header" :column="column">
          <h4 class="text-h5">{{ column.title }}</h4>
        </slot>
      </header>
      <div class="z-kanban__items">
        <div
          v-for="(item, ii) in column.items"
          :key="item[itemKey]"
          class="z-kanban__item"
          :class="{ 'is-dragging': isDragged('item', item[itemKey]) }"
          @pointerdown="onDown($event, 'item', ci, ii)"
        >
          <slot name="item" :item="item" :column="column" />
        </div>
      </div>
      <slot name="footer" :column="column" />
    </section>
    <slot name="append" />
  </div>
</template>
