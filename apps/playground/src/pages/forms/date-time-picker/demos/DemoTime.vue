<script setup lang="ts">
import { ref } from 'vue'

const time = ref('')
</script>

<template>
  <ZDateTimePicker
    v-model="time"
    label="Time picker"
    placeholder="Selecciona una hora"
    :config="{ enableTime: true, noCalendar: true, dateFormat: 'H:i' }"
  />
</template>
