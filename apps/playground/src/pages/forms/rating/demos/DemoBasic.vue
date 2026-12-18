<script setup lang="ts">
import { ref } from 'vue'

const rating = ref(0)
</script>

<template>
  <ZRating v-model="rating" />
</template>
