<script setup lang="ts">
import { ref } from 'vue'

const select = ref('Bolívar')
const items = ['Antioquia', 'Atlántico', 'Bolívar', 'Cundinamarca', 'Santander', 'Valle del Cauca']
</script>

<template>
  <ZAutocomplete
    v-model="select"
    label="Departamentos"
    density="compact"
    placeholder="Selecciona un departamento"
    :items="items"
  />
</template>
