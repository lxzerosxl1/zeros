<script setup lang="ts">
import { ref } from 'vue'

const rating = ref(3)
</script>

<template>
  <ZRating v-model="rating" density="compact" />
</template>
