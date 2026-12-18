<script setup lang="ts">
import { ref, watch } from 'vue'

const loading = ref(false)

// Simula una carga de 4 segundos
watch(loading, value => {
  if (value) setTimeout(() => (loading.value = false), 4000)
})
</script>

<template>
  <VBtn :disabled="loading" @click="loading = true">Iniciar carga</VBtn>

  <VDialog v-model="loading" width="300" persistent>
    <VCard color="primary">
      <VCardText class="pt-4">
        Espera un momento...
        <VProgressLinear indeterminate color="white" rounded class="mt-3 mb-1" />
      </VCardText>
    </VCard>
  </VDialog>
</template>
