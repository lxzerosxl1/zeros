<script setup lang="ts">
import { ref } from 'vue'

const emojis = ['😭', '😢', '☹️', '🙁', '😐', '🙂', '😊', '😁', '😄', '😍']
const value = ref(45)
</script>

<template>
  <VRow>
    <VCol cols="12">
      <div class="text-caption">Mostrar etiqueta al deslizar</div>
      <ZSlider v-model="value" thumb-label />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">Mostrar etiqueta siempre</div>
      <ZSlider v-model="value" thumb-label="always" />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">Tamaño de thumb personalizado</div>
      <ZSlider v-model="value" :thumb-size="30" thumb-label="always" />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">Etiqueta personalizada</div>
      <ZSlider v-model="value" thumb-label="always">
        <template #thumb-label="{ modelValue }">
          {{ emojis[Math.min(Math.floor(modelValue / 10), 9)] }}
        </template>
      </ZSlider>
    </VCol>
  </VRow>
</template>
