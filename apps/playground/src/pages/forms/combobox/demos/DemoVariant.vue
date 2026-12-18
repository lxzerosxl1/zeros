<script setup lang="ts">
import { ref } from 'vue'

const items = ['Programación', 'Diseño', 'Marketing', 'Ventas', 'Finanzas']
const values = ref({ solo: 'Diseño', outlined: 'Diseño', underlined: 'Diseño', filled: 'Diseño', plain: 'Diseño' })
</script>

<template>
  <VRow>
    <VCol cols="12"><ZCombobox v-model="values.solo" :items="items" variant="solo" label="Solo" /></VCol>
    <VCol cols="12"><ZCombobox v-model="values.outlined" :items="items" variant="outlined" label="Outlined" /></VCol>
    <VCol cols="12"><ZCombobox v-model="values.underlined" :items="items" variant="underlined" label="Underlined" /></VCol>
    <VCol cols="12"><ZCombobox v-model="values.filled" :items="items" variant="filled" label="Filled" /></VCol>
    <VCol cols="12"><ZCombobox v-model="values.plain" :items="items" variant="plain" label="Plain" /></VCol>
  </VRow>
</template>
