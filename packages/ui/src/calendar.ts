/**
 * Calendario de Zeros, en un punto de entrada aparte:
 *   import { ZCalendar } from '@zeros/ui/calendar'
 * Así FullCalendar solo se descarga en las páginas que usan el calendario.
 */
export { default as ZCalendar } from './components/ZCalendar.vue'
export type { ZCalendarEvent, ZCalendarView } from './components/ZCalendar.vue'
