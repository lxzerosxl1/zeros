<script setup lang="ts">
import { ref } from 'vue'

const value = ref('Programación')
const items = ['Programación', 'Diseño', 'Marketing', 'Ventas', 'Finanzas']
</script>

<template>
  <ZCombobox v-model="value" :items="items" label="Área de interés" placeholder="Elige o escribe una nueva" />
</template>
