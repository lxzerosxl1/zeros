<script setup lang="ts">
import { ref } from 'vue'

const tab = ref(1)
</script>

<template>
  <VTabs v-model="tab" fixed-tabs>
    <VTab v-for="i in 4" :key="i" :value="i">Pestaña fija {{ i }}</VTab>
  </VTabs>
</template>
