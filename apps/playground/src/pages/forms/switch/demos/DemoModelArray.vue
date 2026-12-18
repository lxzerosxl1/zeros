<script setup lang="ts">
import { ref } from 'vue'

const people = ref(['Ana'])
</script>

<template>
  <div class="z-space-x">
    <ZSwitch v-model="people" label="Ana" value="Ana" />
    <ZSwitch v-model="people" label="Luis" value="Luis" />
  </div>

  <p class="mt-2 mb-0">{{ people }}</p>
</template>
