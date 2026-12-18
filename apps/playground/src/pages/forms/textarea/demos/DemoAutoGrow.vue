<script setup lang="ts">
import { ref } from 'vue'

const text = ref('El maestro de obra revisó los planos temprano y, antes del mediodía, la cuadrilla ya había terminado de levantar el primer muro.')
</script>

<template>
  <ZTextarea
    v-model="text"
    label="Auto Grow"
    placeholder="Placeholder Text"
    auto-grow
  />
</template>
