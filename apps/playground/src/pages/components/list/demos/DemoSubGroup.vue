<script setup lang="ts">
import { ref } from 'vue'

const open = ref(['users', 'admin'])
const admins = [
  { title: 'Gestión', icon: 'users' },
  { title: 'Configuración', icon: 'settings' },
]
const actions = [
  { title: 'Crear', icon: 'plus' },
  { title: 'Leer', icon: 'file' },
  { title: 'Actualizar', icon: 'refresh-cw' },
  { title: 'Eliminar', icon: 'trash' },
]
</script>

<template>
  <VList v-model:opened="open">
    <VListItem prepend-icon="house" title="Inicio" link />

    <VListGroup value="users">
      <template #activator="{ props }">
        <VListItem v-bind="props" prepend-icon="user" title="Usuarios" />
      </template>

      <VListGroup value="admin">
        <template #activator="{ props }">
          <VListItem v-bind="props" title="Administración" />
        </template>
        <VListItem v-for="a in admins" :key="a.title" :title="a.title" :prepend-icon="a.icon" link />
      </VListGroup>

      <VListGroup value="actions">
        <template #activator="{ props }">
          <VListItem v-bind="props" title="Acciones" />
        </template>
        <VListItem v-for="a in actions" :key="a.title" :title="a.title" :prepend-icon="a.icon" link />
      </VListGroup>
    </VListGroup>
  </VList>
</template>
