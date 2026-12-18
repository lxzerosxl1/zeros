<script setup lang="ts">
import { ref } from 'vue'

const text = ref('¡Hola!')
</script>

<template>
  <ZTextarea
    v-model="text"
    counter
    label="Text"
    placeholder="Placeholder Text"
  />
</template>
