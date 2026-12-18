<script setup lang="ts">
const items = [
  { title: 'Revisar los pendientes de la semana', icon: 'list-checks' },
  { title: 'Preparar la presentación del proyecto', icon: 'presentation' },
  { title: 'Responder los correos de clientes', icon: 'mail' },
  { title: 'Actualizar el inventario', icon: 'package' },
]
</script>

<template>
  <VList>
    <VListItem v-for="item in items" :key="item.title" :title="item.title" :prepend-icon="item.icon" rounded="pill" link />
  </VList>
</template>
