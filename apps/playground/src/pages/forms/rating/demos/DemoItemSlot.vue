<script setup lang="ts">
import { ref } from 'vue'

const rating = ref(3)
const faces = ['face-angry', 'face-slightly-frowning', 'face-neutral', 'face-slightly-smiling', 'face-grinning']
const colors = ['error', 'warning', 'secondary', 'info', 'success']
const labels = ['Muy malo', 'Malo', 'Regular', 'Bueno', 'Excelente']
</script>

<template>
  <ZRating v-model="rating" :length="5">
    <!-- Cada opción con su propio ícono y color -->
    <template #item="{ isFilled, index, props }">
      <VBtn v-bind="props" icon variant="text" :color="isFilled && index === rating - 1 ? colors[index] : 'default'" :aria-label="labels[index]">
        <VIcon :icon="faces[index]" size="28" />
      </VBtn>
    </template>
  </ZRating>
  <p class="text-body-2 mb-0">{{ labels[rating - 1] ?? 'Sin calificar' }}</p>
</template>
