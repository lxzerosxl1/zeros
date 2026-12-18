<script setup lang="ts">
import { ref } from 'vue'

const total = 5
const open = ref<number[]>([])

const all = () => (open.value = Array.from({ length: total }, (_, i) => i))
const none = () => (open.value = [])
</script>

<template>
  <div class="d-flex ga-4 mb-4">
    <VBtn @click="all">Todos</VBtn>
    <VBtn color="error" @click="none">Ninguno</VBtn>
  </div>
  <div class="text-body-1 mb-4">Abiertos: {{ open.length ? open.map(i => i + 1).join(', ') : 'ninguno' }}</div>

  <VExpansionPanels v-model="open" multiple>
    <VExpansionPanel v-for="i in total" :key="i" :value="i - 1" :title="`Encabezado ${i}`">
      <template #text>
        Contenido del panel {{ i }}. Su índice ({{ i - 1 }}) aparece en el v-model cuando está abierto.
      </template>
    </VExpansionPanel>
  </VExpansionPanels>
</template>
