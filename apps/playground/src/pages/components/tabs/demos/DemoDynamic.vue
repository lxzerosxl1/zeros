<script setup lang="ts">
import { ref } from 'vue'

const total = ref(3)
const tab = ref(1)

function add() {
  total.value++
  tab.value = total.value
}
function remove() {
  if (total.value === 0) return
  total.value--
  tab.value = Math.min(tab.value, total.value)
}
</script>

<template>
  <VTabs v-model="tab">
    <VTab v-for="i in total" :key="i" :value="i">Pestaña {{ i }}</VTab>
  </VTabs>
  <div class="d-flex justify-end ga-4 mt-4">
    <VBtn variant="text" :disabled="total === 0" @click="remove">Quitar pestaña</VBtn>
    <VBtn variant="text" @click="add">Agregar pestaña</VBtn>
  </div>
</template>
