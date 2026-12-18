<script setup lang="ts">
import { ref } from 'vue'

const items = ['cemento', 'arena', 'ladrillo', 'varilla']
const selected = ref([...items])
</script>

<template>
  <ZSelect
    v-model="selected"
    :items="items"
    label="Chips"
    placeholder="Selecciona materiales"
    chips
    multiple
  />
</template>
