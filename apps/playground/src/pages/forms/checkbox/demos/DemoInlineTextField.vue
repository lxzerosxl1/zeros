<script setup lang="ts">
import { ref } from 'vue'

const includeFiles = ref(true)
const enabled = ref(false)
</script>

<template>
  <VRow align="center">
    <VCol cols="2" sm="1">
      <ZCheckbox v-model="includeFiles" />
    </VCol>
    <VCol cols="10" sm="11">
      <ZTextField label="Incluir archivos" placeholder="Placeholder Text" />
    </VCol>
  </VRow>

  <VRow align="center">
    <VCol cols="2" sm="1">
      <ZCheckbox v-model="enabled" />
    </VCol>
    <VCol cols="10" sm="11">
      <ZTextField
        :disabled="!enabled"
        label="Solo funciono si marcas la casilla"
        placeholder="Placeholder Text"
      />
    </VCol>
  </VRow>
</template>
