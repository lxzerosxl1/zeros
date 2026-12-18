<script setup lang="ts">
import { ref } from 'vue'

const messages = ref(0)
</script>

<template>
  <div class="d-flex align-center flex-wrap ga-4">
    <ZBadge :model-value="messages > 0" :content="messages" color="success" class="me-2">
      <VIcon icon="bell" size="40" />
    </ZBadge>
    <VBtn @click="messages++">Enviar mensaje</VBtn>
    <VBtn color="error" @click="messages = 0">Limpiar notificaciones</VBtn>
  </div>
</template>
