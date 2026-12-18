<script setup lang="ts">
import { ref } from 'vue'

const rating = ref(4)
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error']
</script>

<template>
  <div class="d-flex flex-column">
    <!-- `color` pinta las estrellas vacías; `active-color`, las elegidas -->
    <ZRating v-for="c in colors" :key="c" v-model="rating" :color="c" :active-color="c" />
  </div>
</template>
