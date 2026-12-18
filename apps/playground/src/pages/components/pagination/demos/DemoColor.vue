<script setup lang="ts">
import { ref } from 'vue'

const pages = ref({ success: 1, error: 2, info: 3 })
const colors = ['success', 'error', 'info'] as const
</script>

<template>
  <div class="d-flex flex-column ga-4">
    <VPagination
      v-for="color in colors"
      :key="color"
      v-model="pages[color]"
      :length="7"
      :total-visible="6"
      :active-color="color"
    />
  </div>
</template>
