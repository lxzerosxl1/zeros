<script setup lang="ts">
import DemoGrid from '@/components/DemoGrid.vue'
import { demos } from './index'
</script>

<template>
  <DemoGrid :demos="demos" md="12" flush />
</template>
