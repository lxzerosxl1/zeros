<script setup lang="ts">
import { ref } from 'vue'

const tab = ref(1)
</script>

<template>
  <VTabs v-model="tab" show-arrows prev-icon="arrow-left" next-icon="arrow-right">
    <VTab v-for="i in 10" :key="i" :value="i">Ítem {{ i }}</VTab>
  </VTabs>
</template>
