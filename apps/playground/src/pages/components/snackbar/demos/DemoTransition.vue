<script setup lang="ts">
import { ref } from 'vue'

const show = ref(false)
const transition = ref('fade-transition')
const options = [
  { value: 'fade-transition', label: 'Snackbar fade' },
  { value: 'scale-transition', label: 'Snackbar scale' },
  { value: 'scroll-y-reverse-transition', label: 'Scroll Y reverse' },
]

function open(value: string) {
  transition.value = value
  show.value = true
}
</script>

<template>
  <div class="z-space-x">
    <VBtn v-for="o in options" :key="o.value" @click="open(o.value)">{{ o.label }}</VBtn>
  </div>
  <VSnackbar v-model="show" :transition="transition">Transición: {{ transition }}</VSnackbar>
</template>
