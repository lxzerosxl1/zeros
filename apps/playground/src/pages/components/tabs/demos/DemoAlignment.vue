<script setup lang="ts">
import { ref } from 'vue'

const tabs = ['Inicio', 'Servicios', 'Cuenta']
const aligns = ['start', 'center', 'end'] as const
const selected = ref({ start: 0, center: 0, end: 0 })
</script>

<template>
  <div class="d-flex flex-column ga-4">
    <VTabs v-for="a in aligns" :key="a" v-model="selected[a]" :align-tabs="a">
      <VTab v-for="(t, i) in tabs" :key="t" :value="i">{{ t }}</VTab>
    </VTabs>
  </div>
</template>
