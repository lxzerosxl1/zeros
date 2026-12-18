<script setup lang="ts">
import { ref, watch } from 'vue'
import { requiredValidator, urlValidator } from '@zeros/ui'
import { type CalendarEvent, calendarColor, calendars, guests } from '@/data/calendar'

/** Panel lateral para crear o editar un evento. Trabaja sobre una copia. */
const open = defineModel<boolean>({ required: true })
const props = defineProps<{ event: CalendarEvent | null; isNew: boolean }>()
const emit = defineEmits<{ save: [event: CalendarEvent]; remove: [id: string] }>()

const draft = ref<CalendarEvent | null>(null)
const form = ref()
watch(() => [open.value, props.event], () => {
  if (open.value && props.event) {
    draft.value = JSON.parse(JSON.stringify(props.event))
    form.value?.resetValidation()
  }
}, { immediate: true })

// Al cambiar "Todo el día" se ajusta el formato de las fechas
watch(() => draft.value?.allDay, (all, before) => {
  const d = draft.value
  if (!d || before === undefined || all === before) return
  if (all) {
    d.start = d.start.slice(0, 10)
    d.end = d.end.slice(0, 10)
  }
  else {
    d.start = `${d.start.slice(0, 10)} 09:00`
    d.end = `${d.end.slice(0, 10)} 10:00`
  }
})

const endRule = (v: string) => !v || !draft.value || v >= draft.value.start || 'Debe ser posterior al inicio'

async function save() {
  const { valid } = await form.value.validate()
  if (!valid || !draft.value) return
  if (!draft.value.end) draft.value.end = draft.value.start
  emit('save', draft.value)
  open.value = false
}
</script>

<template>
  <VNavigationDrawer v-model="open" location="end" temporary width="400" class="z-event-drawer">
    <div class="d-flex align-center justify-space-between pa-5 pb-3">
      <h5 class="text-h5">{{ isNew ? 'Agregar evento' : 'Editar evento' }}</h5>
      <div class="d-flex">
        <VBtn v-if="!isNew" icon variant="text" color="default" size="small" aria-label="Eliminar evento" @click="emit('remove', draft!.id); open = false"><VIcon icon="trash" /></VBtn>
        <VBtn icon variant="text" color="default" size="small" aria-label="Cerrar" @click="open = false"><VIcon icon="x" /></VBtn>
      </div>
    </div>
    <VDivider />
    <VForm v-if="draft" ref="form" class="pa-5 d-flex flex-column ga-5" @submit.prevent="save">
      <ZTextField v-model="draft.title" label="Título" :rules="[requiredValidator]" autofocus />
      <ZSelect v-model="draft.calendar" :items="calendars.map(c => c.name)" label="Calendario">
        <template #selection="{ internalItem }">
          <VBadge dot inline :color="calendarColor(internalItem.title)" class="me-2" />{{ internalItem.title }}
        </template>
        <template #item="{ props: itemProps, internalItem }">
          <VListItem v-bind="itemProps">
            <template #prepend><VBadge dot inline :color="calendarColor(internalItem.title)" class="me-3" /></template>
          </VListItem>
        </template>
      </ZSelect>
      <ZDateTimePicker :key="`s${draft.allDay}`" v-model="draft.start" label="Inicio" :config="{ enableTime: !draft.allDay }" :rules="[requiredValidator]" />
      <ZDateTimePicker :key="`e${draft.allDay}`" v-model="draft.end" label="Fin" :config="{ enableTime: !draft.allDay }" :rules="[endRule]" />
      <ZSwitch v-model="draft.allDay" label="Todo el día" hide-details />
      <ZTextField v-model="draft.url" label="Enlace del evento" placeholder="https://…" type="url" :rules="[urlValidator]" />
      <ZAutocomplete v-model="draft.guests" :items="guests" item-title="name" item-value="id" label="Invitados" multiple chips closable-chips>
        <template #chip="{ props: chipProps, internalItem }">
          <VChip v-bind="chipProps" :prepend-avatar="internalItem.raw.image" :text="internalItem.raw.name" size="small" />
        </template>
        <template #item="{ props: itemProps, internalItem }">
          <VListItem v-bind="itemProps" :prepend-avatar="internalItem.raw.image" />
        </template>
      </ZAutocomplete>
      <ZTextField v-model="draft.location" label="Lugar" />
      <ZTextarea v-model="draft.description" label="Descripción" rows="3" />
      <div class="d-flex ga-3">
        <VBtn type="submit">{{ isNew ? 'Agregar' : 'Guardar' }}</VBtn>
        <VBtn variant="outlined" color="secondary" @click="open = false">Cancelar</VBtn>
      </div>
    </VForm>
  </VNavigationDrawer>
</template>
