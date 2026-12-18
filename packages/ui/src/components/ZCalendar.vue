<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import listPlugin from '@fullcalendar/list'
import interactionPlugin from '@fullcalendar/interaction'
import esLocale from '@fullcalendar/core/locales/es'
import type { CalendarOptions, DateSelectArg, EventApi, EventClickArg, EventDropArg, EventInput } from '@fullcalendar/core'
import type { EventResizeDoneArg } from '@fullcalendar/interaction'

/**
 * Calendario de eventos (basado en FullCalendar, licencia MIT) con la barra y estilos de Zeros.
 *   <ZCalendar :events="eventos" @select="crear" @event-click="editar" @event-change="mover" />
 *
 * - `events`: `{ id, title, start, end?, allDay?, color? }[]`. `color` es un color del
 *   tema (primary, error, warning, success, info, secondary).
 * - `v-model:view`: 'month' | 'week' | 'day' | 'list'.
 * - Se puede crear un evento haciendo clic o arrastrando sobre días/horas (`select`),
 *   y mover o alargar eventos arrastrándolos (`event-change`).
 * - `options` acepta cualquier opción de FullCalendar.
 * - Slot `toolbar-start`: contenido antes de las flechas (p. ej. abrir un panel en móvil).
 * - Expone `gotoDate(fecha)`, `today()` y `refetch()`.
 */
export type ZCalendarView = 'month' | 'week' | 'day' | 'list'
export interface ZCalendarEvent extends EventInput {
  id: string
  title: string
  color?: string
}

const props = withDefaults(defineProps<{
  events: ZCalendarEvent[]
  options?: CalendarOptions
  /** Permitir crear y mover eventos. */
  editable?: boolean
}>(), { options: () => ({}), editable: true })
const view = defineModel<ZCalendarView>('view', { default: 'month' })
const emit = defineEmits<{
  select: [e: { start: Date; end: Date; allDay: boolean }]
  'event-click': [id: string]
  'event-change': [e: { id: string; start: Date; end: Date | null; allDay: boolean }]
  'dates-set': [e: { start: Date; end: Date; title: string }]
}>()

const views: Record<ZCalendarView, string> = { month: 'dayGridMonth', week: 'timeGridWeek', day: 'timeGridDay', list: 'listMonth' }
const viewLabels: Record<ZCalendarView, string> = { month: 'Mes', week: 'Semana', day: 'Día', list: 'Lista' }

const cal = ref<InstanceType<typeof FullCalendar>>()
const title = ref('')
const api = () => cal.value?.getApi()

const changed = (e: EventDropArg | EventResizeDoneArg) => toChange(e.event)
const toChange = (ev: EventApi) => emit('event-change', { id: ev.id, start: ev.start!, end: ev.end, allDay: ev.allDay })

const calendarOptions = computed<CalendarOptions>(() => ({
  plugins: [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin],
  locale: esLocale,
  initialView: views[view.value],
  headerToolbar: false,
  // Semana y día: alto fijo con scroll interno (desde las 8:00); mes y lista crecen con el contenido
  height: view.value === 'week' || view.value === 'day' ? 720 : 'auto',
  dayMaxEvents: 2,
  scrollTime: '08:00:00',
  navLinks: true,
  editable: props.editable,
  selectable: props.editable,
  eventResizableFromStart: true,
  nowIndicator: true,
  eventTimeFormat: { hour: 'numeric', minute: '2-digit', hour12: false },
  slotLabelFormat: { hour: 'numeric', minute: '2-digit', hour12: false },
  // `color` es una propiedad propia de FullCalendar: se pasa aparte para usar los colores del tema
  events: props.events.map(({ color, ...e }) => ({ ...e, extendedProps: { ...e.extendedProps, zColor: color ?? 'primary' } })),
  eventClassNames: arg => [`z-cal-event--${arg.event.extendedProps.zColor as string}`],
  select: (s: DateSelectArg) => {
    emit('select', { start: s.start, end: s.end, allDay: s.allDay })
    api()?.unselect()
  },
  eventClick: (e: EventClickArg) => {
    e.jsEvent.preventDefault()
    emit('event-click', e.event.id)
  },
  eventDrop: changed,
  eventResize: changed,
  datesSet: (d) => {
    // FullCalendar en español escribe el mes en minúscula: solo se capitaliza la primera letra
    title.value = d.view.title.charAt(0).toUpperCase() + d.view.title.slice(1)
    const v = (Object.keys(views) as ZCalendarView[]).find(k => views[k] === d.view.type)
    if (v && v !== view.value) view.value = v
    emit('dates-set', { start: d.start, end: d.end, title: title.value })
  },
  ...props.options,
}))

watch(view, v => {
  if (api()?.view.type !== views[v]) api()?.changeView(views[v])
  // Al pasar a semana/día cambia el alto; se vuelve a llevar el scroll a las 8:00
  if (v === 'week' || v === 'day') setTimeout(() => api()?.scrollToTime('08:00:00'))
})

defineExpose({
  gotoDate: (d: Date | string) => api()?.gotoDate(d),
  today: () => api()?.today(),
  refetch: () => api()?.refetchEvents(),
})
</script>

<template>
  <div class="z-calendar">
    <div class="z-calendar__toolbar">
      <div class="d-flex align-center ga-2">
        <slot name="toolbar-start" />
        <VBtn icon variant="outlined" color="secondary" size="small" rounded="lg" aria-label="Anterior" @click="api()?.prev()"><VIcon icon="chevron-left" /></VBtn>
        <VBtn icon variant="outlined" color="secondary" size="small" rounded="lg" aria-label="Siguiente" @click="api()?.next()"><VIcon icon="chevron-right" /></VBtn>
        <h4 class="ms-2 z-calendar__title">{{ title }}</h4>
      </div>
      <VBtnToggle v-model="view" mandatory density="compact" variant="outlined" color="primary" divided class="z-calendar__views">
        <VBtn v-for="(label, v) in viewLabels" :key="v" :value="v" size="small">{{ label }}</VBtn>
      </VBtnToggle>
    </div>
    <FullCalendar ref="cal" :options="calendarOptions" />
  </div>
</template>
