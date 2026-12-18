<script setup lang="ts">
import { ref } from 'vue'

const dateTime = ref('')
</script>

<template>
  <ZDateTimePicker
    v-model="dateTime"
    label="Date & Time"
    placeholder="Selecciona fecha y hora"
    :config="{ enableTime: true, dateFormat: 'Y-m-d H:i' }"
  />
</template>
