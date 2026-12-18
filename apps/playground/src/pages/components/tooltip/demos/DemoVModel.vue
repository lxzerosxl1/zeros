<script setup lang="ts">
import { ref } from 'vue'

const show = ref(false)
</script>

<template>
  <div class="z-space-x">
    <VBtn @click="show = !show">Mostrar / ocultar tooltip</VBtn>
    <VTooltip v-model="show" location="top">
      <template #activator="{ props }">
        <VIcon v-bind="props" icon="camera" />
      </template>
      Tooltip controlado con v-model
    </VTooltip>
  </div>
</template>
