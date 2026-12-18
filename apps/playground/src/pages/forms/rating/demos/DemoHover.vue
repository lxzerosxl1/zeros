<script setup lang="ts">
import { ref } from 'vue'

const rating = ref(2)
</script>

<template>
  <ZRating v-model="rating" hover />
</template>
