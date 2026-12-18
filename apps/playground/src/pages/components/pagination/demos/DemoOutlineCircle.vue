<script setup lang="ts">
import { ref } from 'vue'

const page = ref(1)
</script>

<template>
  <VPagination v-model="page" :length="5" variant="outlined" rounded="circle" />
</template>
