<script setup lang="ts">
import { ref } from 'vue'

const selected = ref(['call'])
const items = [
  { value: 'call', title: 'Programar una llamada con el cliente', icon: 'phone' },
  { value: 'invoice', title: 'Enviar la factura del mes', icon: 'receipt' },
  { value: 'backup', title: 'Revisar la copia de seguridad', icon: 'hard-drive' },
]
</script>

<template>
  <VList v-model:selected="selected">
    <VListItem v-for="item in items" :key="item.value" :value="item.value" :title="item.title" :prepend-icon="item.icon" rounded="shaped" />
  </VList>
</template>
