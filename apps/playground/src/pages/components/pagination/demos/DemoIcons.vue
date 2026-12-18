<script setup lang="ts">
import { ref } from 'vue'

const page = ref(1)
</script>

<template>
  <VPagination v-model="page" :length="5" prev-icon="arrow-left" next-icon="arrow-right" />
</template>
