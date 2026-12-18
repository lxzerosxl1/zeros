<script setup lang="ts">
import DemoGrid from '@/components/DemoGrid.vue'
import TimelineWithIcons from './TimelineWithIcons.vue'
import { demos } from './index'
</script>

<template>
  <DemoGrid :demos="demos" />
  <h5 class="z-page-title mt-8">Timeline with icons</h5>
  <TimelineWithIcons />
</template>
