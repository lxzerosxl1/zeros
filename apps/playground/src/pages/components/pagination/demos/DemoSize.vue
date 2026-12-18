<script setup lang="ts">
import { ref } from 'vue'

const pages = ref({ small: 1, default: 2, large: 3 })
const sizes = ['small', 'default', 'large'] as const
</script>

<template>
  <div class="d-flex flex-column ga-4">
    <VPagination
      v-for="size in sizes"
      :key="size"
      v-model="pages[size]"
      :length="7"
      :total-visible="size === 'large' ? 5 : size === 'default' ? 6 : 7"
      :size="size"
    />
  </div>
</template>
