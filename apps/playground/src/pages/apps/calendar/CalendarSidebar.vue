<script setup lang="ts">
import { computed, ref } from 'vue'
import { type CalendarName, calendars } from '@/data/calendar'

/** Panel del calendario: agregar evento, mini calendario y filtros. */
const selected = defineModel<CalendarName[]>('selected', { required: true })
const emit = defineEmits<{ add: []; jump: [date: Date] }>()

const miniDate = ref<Date>(new Date())
const allSelected = computed({
  get: () => selected.value.length === calendars.length,
  set: v => (selected.value = v ? calendars.map(c => c.name) : []),
})
function pick(v: unknown) {
  miniDate.value = v as Date
  emit('jump', v as Date)
}
</script>

<template>
  <div>
    <div class="pa-5">
      <VBtn block prepend-icon="plus" @click="emit('add')">Agregar evento</VBtn>
    </div>
    <VDivider />
    <VDatePicker
      :model-value="miniDate"
      class="z-calendar-mini"
      hide-header
      show-adjacent-months
      width="100%"
      color="primary"
      bg-color="transparent"
      @update:model-value="pick"
    />
    <VDivider />
    <div class="pa-5">
      <h6 class="text-h6 mb-3">Filtrar eventos</h6>
      <ZCheckbox v-model="allSelected" label="Ver todos" hide-details density="compact" />
      <ZCheckbox
        v-for="c in calendars"
        :key="c.name"
        v-model="selected"
        :value="c.name"
        :label="c.name"
        :color="c.color"
        :base-color="c.color"
        hide-details
        density="compact"
      />
    </div>
  </div>
</template>
