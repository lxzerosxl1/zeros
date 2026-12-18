<script setup lang="ts">
import { ref } from 'vue'

const tabs = [
  { title: 'Entradas', text: 'Empieza con algo ligero: ceviche, causa o una ensalada fresca de la casa.' },
  { title: 'Platos de fondo', text: 'Elige tu plato principal: lomo saltado, ají de gallina o arroz con mariscos.' },
  { title: 'Postres', text: 'Para cerrar: suspiro limeño, picarones o un helado artesanal.' },
  { title: 'Bebidas', text: 'Acompaña con chicha morada, limonada o un jugo de fruta natural.' },
]
const tab = ref(0)
</script>

<template>
  <VTabs v-model="tab" grow>
    <VTab v-for="(t, i) in tabs" :key="t.title" :value="i">{{ t.title }}</VTab>
  </VTabs>
  <VWindow v-model="tab" class="mt-5">
    <VWindowItem v-for="(t, i) in tabs" :key="t.title" :value="i">{{ t.text }}</VWindowItem>
  </VWindow>
  <div class="d-flex justify-center ga-4 mt-4">
    <VBtn variant="text" :disabled="tab === 0" @click="tab--">Anterior</VBtn>
    <VBtn variant="text" :disabled="tab === tabs.length - 1" @click="tab++">Siguiente</VBtn>
  </div>
</template>
