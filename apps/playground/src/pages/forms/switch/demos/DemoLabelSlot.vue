<script setup lang="ts">
import { ref } from 'vue'

const active = ref(false)
</script>

<template>
  <ZSwitch v-model="active">
    <template #label>
      Activar el progreso:
      <VProgressCircular :indeterminate="active" size="24" class="ms-2" />
    </template>
  </ZSwitch>
</template>
