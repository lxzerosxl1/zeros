<script setup lang="ts">
import { ref } from 'vue'

const date = ref('')
</script>

<template>
  <ZDateTimePicker
    v-model="date"
    label="Inline"
    placeholder="Selecciona una fecha"
    :config="{ inline: true }"
  />
</template>
