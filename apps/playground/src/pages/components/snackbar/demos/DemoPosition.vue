<script setup lang="ts">
import { ref } from 'vue'

const show = ref(false)
const location = ref('top')
const positions = [
  { value: 'top', icon: 'arrow-up' },
  { value: 'top end', icon: 'arrow-up-right' },
  { value: 'end', icon: 'arrow-right' },
  { value: 'bottom end', icon: 'arrow-down-right' },
  { value: 'bottom', icon: 'arrow-down' },
  { value: 'bottom start', icon: 'arrow-down-left' },
  { value: 'start', icon: 'arrow-left' },
  { value: 'top start', icon: 'arrow-up-left' },
  { value: 'center', icon: 'move' },
]

function open(value: string) {
  location.value = value
  show.value = true
}
</script>

<template>
  <div class="d-flex flex-wrap ga-2">
    <VBtn v-for="p in positions" :key="p.value" :icon="p.icon" variant="text" :aria-label="p.value" @click="open(p.value)" />
  </div>
  <VSnackbar v-model="show" :location="location as any">Posición: {{ location }}</VSnackbar>
</template>
