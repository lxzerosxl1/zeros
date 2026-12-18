<script setup lang="ts">
import { ref } from 'vue'

const value = ref(0)
const material = ref(1)
const tickLabels = { 0: 'Arena', 1: 'Cemento', 2: 'Ladrillo', 3: 'Varilla' }
</script>

<template>
  <VRow>
    <VCol cols="12">
      <div class="text-caption">Mostrar marcas al deslizar</div>
      <ZSlider v-model="value" :step="10" show-ticks />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">Mostrar marcas siempre</div>
      <ZSlider v-model="value" :step="10" show-ticks="always" />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">Tamaño de las marcas</div>
      <ZSlider v-model="value" :step="10" show-ticks="always" tick-size="4" />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">Etiquetas en las marcas</div>
      <ZSlider
        v-model="material"
        :ticks="tickLabels"
        :max="3"
        step="1"
        show-ticks="always"
        tick-size="4"
      />
    </VCol>
  </VRow>
</template>
