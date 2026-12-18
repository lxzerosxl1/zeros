<script setup lang="ts">
import { ref } from 'vue'

const range = ref('')
</script>

<template>
  <ZDateTimePicker
    v-model="range"
    label="Range"
    placeholder="Selecciona un rango"
    :config="{ mode: 'range' }"
  />
</template>
