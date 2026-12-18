<script setup lang="ts">
import { ref } from 'vue'

const rating = ref(4)
</script>

<template>
  <div class="d-flex flex-column">
    <ZRating v-model="rating" size="x-small" />
    <ZRating v-model="rating" size="small" />
    <ZRating v-model="rating" />
    <ZRating v-model="rating" size="large" />
    <ZRating v-model="rating" size="x-large" />
  </div>
</template>
