<script setup lang="ts">
import { ref } from 'vue'

const selected = ref(['files'])
const items = [
  { value: 'files', title: 'Mis archivos', icon: 'folder' },
  { value: 'shared', title: 'Compartidos conmigo', icon: 'users' },
  { value: 'starred', title: 'Destacados', icon: 'star' },
  { value: 'recent', title: 'Recientes', icon: 'clock' },
  { value: 'offline', title: 'Sin conexión', icon: 'circle-check' },
  { value: 'uploads', title: 'Subidas', icon: 'upload' },
  { value: 'backups', title: 'Copias de seguridad', icon: 'cloud-upload' },
]
</script>

<template>
  <VList v-model:selected="selected" nav>
    <VListItem v-for="item in items" :key="item.value" :value="item.value" :title="item.title" :prepend-icon="item.icon" />
  </VList>
</template>
