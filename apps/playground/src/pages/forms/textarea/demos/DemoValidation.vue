<script setup lang="ts">
import { ref } from 'vue'

const text = ref('¡Hola!')
const rules = [(v: string) => v.length <= 25 || 'Máximo 25 caracteres']
</script>

<template>
  <ZTextarea
    v-model="text"
    label="Validation"
    :rules="rules"
    rows="2"
    placeholder="Placeholder Text"
  />
</template>
