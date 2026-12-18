<script setup lang="ts">
import { computed, ref } from 'vue'
import { useDisplay } from 'vuetify'
import { ZCalendar, type ZCalendarEvent, type ZCalendarView } from '@zeros/ui/calendar'
import { type CalendarEvent, type CalendarName, calendarColor, calendars, events, nextEventId, rel, toLocal } from '@/data/calendar'
import EventDrawer from './EventDrawer.vue'
import CalendarSidebar from './CalendarSidebar.vue'

const { mdAndUp } = useDisplay()
const sideOpen = ref(false)
const cal = ref<InstanceType<typeof ZCalendar>>()
const view = ref<ZCalendarView>('month')

// ---- Filtros ----
const selected = ref<CalendarName[]>(calendars.map(c => c.name))

// Fechas de todo el día: el fin que guardamos es inclusivo; FullCalendar lo quiere exclusivo
const shift = (date: string, days: number) => {
  const d = new Date(`${date}T00:00`)
  d.setDate(d.getDate() + days)
  return toLocal(d, false)
}
const calEvents = computed<ZCalendarEvent[]>(() => events
  .filter(e => selected.value.includes(e.calendar))
  .map(e => ({
    id: e.id,
    title: e.title,
    start: e.allDay ? e.start : e.start.replace(' ', 'T'),
    end: e.allDay ? shift(e.end || e.start, 1) : e.end.replace(' ', 'T'),
    allDay: e.allDay,
    color: calendarColor(e.calendar),
  })))

// ---- Crear / editar ----
const drawer = ref(false)
const editing = ref<CalendarEvent | null>(null)
const isNew = ref(true)
const snackbar = ref({ show: false, text: '' })

function blank(start: string, end: string, allDay: boolean): CalendarEvent {
  return { id: nextEventId(), title: '', calendar: 'Trabajo', start, end, allDay, url: '', guests: [], location: '', description: '' }
}
function addEvent() {
  editing.value = blank(rel(0), rel(0), true)
  isNew.value = true
  drawer.value = true
  sideOpen.value = false
}
function onSelect(s: { start: Date; end: Date; allDay: boolean }) {
  const end = s.allDay ? new Date(s.end.getTime() - 864e5) : s.end
  editing.value = blank(toLocal(s.start, !s.allDay), toLocal(end, !s.allDay), s.allDay)
  isNew.value = true
  drawer.value = true
}
function onEventClick(id: string) {
  editing.value = events.find(e => e.id === id) ?? null
  isNew.value = false
  drawer.value = !!editing.value
}
function onChange(c: { id: string; start: Date; end: Date | null; allDay: boolean }) {
  const e = events.find(x => x.id === c.id)
  if (!e) return
  e.allDay = c.allDay
  e.start = toLocal(c.start, !c.allDay)
  const end = c.end ?? (c.allDay ? new Date(c.start.getTime() + 864e5) : new Date(c.start.getTime() + 36e5))
  e.end = c.allDay ? toLocal(new Date(end.getTime() - 864e5), false) : toLocal(end, true)
  snackbar.value = { show: true, text: `"${e.title}" se movió` }
}
function save(e: CalendarEvent) {
  const i = events.findIndex(x => x.id === e.id)
  if (i >= 0) events[i] = e
  else events.push(e)
  if (!selected.value.includes(e.calendar)) selected.value.push(e.calendar)
  snackbar.value = { show: true, text: i >= 0 ? 'Evento actualizado' : 'Evento agregado' }
}
function remove(id: string) {
  const i = events.findIndex(x => x.id === id)
  if (i >= 0) events.splice(i, 1)
  snackbar.value = { show: true, text: 'Evento eliminado' }
}
function jump(d: Date) {
  cal.value?.gotoDate(d)
  sideOpen.value = false
}
</script>

<template>
  <VCard class="z-calendar-app">
    <!-- Panel izquierdo; en móvil va dentro de un drawer -->
    <CalendarSidebar v-if="mdAndUp" v-model:selected="selected" class="z-calendar-app__side" @add="addEvent" @jump="jump" />

    <div class="z-calendar-app__main">
      <ZCalendar ref="cal" v-model:view="view" :events="calEvents" @select="onSelect" @event-click="onEventClick" @event-change="onChange">
        <template v-if="!mdAndUp" #toolbar-start>
          <VBtn icon variant="text" color="default" size="small" aria-label="Abrir panel del calendario" @click="sideOpen = true"><VIcon icon="menu" /></VBtn>
        </template>
      </ZCalendar>
    </div>
  </VCard>

  <!-- Fuera de la tarjeta: VCard crea un contexto de apilamiento y la barra superior quedaría encima -->
  <VNavigationDrawer v-if="!mdAndUp" v-model="sideOpen" temporary width="300">
    <CalendarSidebar v-model:selected="selected" @add="addEvent" @jump="jump" />
  </VNavigationDrawer>
  <EventDrawer v-model="drawer" :event="editing" :is-new="isNew" @save="save" @remove="remove" />
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
