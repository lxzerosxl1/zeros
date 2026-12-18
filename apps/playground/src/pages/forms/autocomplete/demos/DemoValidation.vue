<script setup lang="ts">
import { ref } from 'vue'

const items = ['Ventas', 'Compras', 'Inventario', 'Contabilidad']
const values = ref(['Ventas'])
const rules = [(v: string[]) => !!v.length || 'Selecciona al menos una opción.']
</script>

<template>
  <ZAutocomplete
    v-model="values"
    :items="items"
    :rules="rules"
    label="Módulos"
    placeholder="Selecciona módulos"
    multiple
  />
</template>
