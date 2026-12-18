<script setup lang="ts">
import { ref } from 'vue'

const download = ref(20)
const upload = ref(33)
</script>

<template>
  <div class="d-flex flex-column ga-4">
    <VProgressLinear :model-value="78" height="8" />

    <VProgressLinear v-model="download" height="20">
      <template #default="{ value }">{{ Math.ceil(value) }}%</template>
    </VProgressLinear>

    <!-- Haz clic en la barra para cambiar el valor -->
    <VProgressLinear v-model="upload" height="20" clickable>
      <template #default="{ value }">{{ Math.ceil(value) }}%</template>
    </VProgressLinear>
  </div>
</template>
