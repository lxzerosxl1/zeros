<script setup lang="ts">
import { ref } from 'vue'

const now = new Date()
const month = String(now.getMonth() + 1).padStart(2, '0')
const year = now.getFullYear()
const date = ref('')
</script>

<template>
  <ZDateTimePicker
    v-model="date"
    label="Disabled Range"
    placeholder="Del 20 al 25 no está disponible"
    :config="{ dateFormat: 'Y-m-d', disable: [{ from: `${year}-${month}-20`, to: `${year}-${month}-25` }] }"
  />
</template>
