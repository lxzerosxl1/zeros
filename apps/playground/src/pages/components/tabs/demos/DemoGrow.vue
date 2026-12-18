<script setup lang="ts">
import { ref } from 'vue'

const tab = ref('starters')
const tabs = [
  { value: 'starters', title: 'Entradas', text: 'Entradas: ceviche clásico, causa limeña y tequeños con guacamole.' },
  { value: 'mains', title: 'Platos de fondo', text: 'Platos de fondo: lomo saltado, ají de gallina y arroz con mariscos.' },
  { value: 'desserts', title: 'Postres', text: 'Postres: suspiro limeño, picarones con miel y arroz con leche.' },
  { value: 'drinks', title: 'Bebidas', text: 'Bebidas: chicha morada, limonada frozen y jugos de fruta natural.' },
]
</script>

<template>
  <VTabs v-model="tab" grow>
    <VTab v-for="t in tabs" :key="t.value" :value="t.value">{{ t.title }}</VTab>
  </VTabs>
  <VWindow v-model="tab" class="mt-5">
    <VWindowItem v-for="t in tabs" :key="t.value" :value="t.value">{{ t.text }}</VWindowItem>
  </VWindow>
</template>
