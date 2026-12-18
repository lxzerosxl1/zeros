<script setup lang="ts">
import { ref } from 'vue'

// El campo muestra "December 15, 2026" y el v-model guarda "2026-12-15"
const date = ref('')
</script>

<template>
  <ZDateTimePicker
    v-model="date"
    label="Human Friendly"
    placeholder="Selecciona una fecha"
    :config="{ altInput: true, altFormat: 'F j, Y', dateFormat: 'Y-m-d' }"
  />
</template>
