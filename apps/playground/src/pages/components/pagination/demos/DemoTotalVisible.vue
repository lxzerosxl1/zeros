<script setup lang="ts">
import { ref } from 'vue'

const page = ref(1)
</script>

<template>
  <VPagination v-model="page" :length="15" :total-visible="4" />
</template>
