<script setup lang="ts">
import { ref } from 'vue'

const selected = ref(['Ana'])
</script>

<template>
  <div class="z-space-x">
    <ZCheckbox v-model="selected" label="Ana" value="Ana" />
    <ZCheckbox v-model="selected" label="Luis" value="Luis" color="success" />
    <ZCheckbox v-model="selected" label="Marta" value="Marta" color="info" />
  </div>

  <p class="mt-1 mb-0">{{ selected }}</p>
</template>
