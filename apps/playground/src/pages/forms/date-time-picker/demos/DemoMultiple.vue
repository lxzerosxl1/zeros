<script setup lang="ts">
import { ref } from 'vue'

const dates = ref('')
</script>

<template>
  <ZDateTimePicker
    v-model="dates"
    label="Multiple Dates"
    placeholder="Selecciona varias fechas"
    :config="{ mode: 'multiple', dateFormat: 'Y-m-d' }"
  />
</template>
