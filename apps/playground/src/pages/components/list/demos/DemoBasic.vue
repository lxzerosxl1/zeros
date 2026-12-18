<script setup lang="ts">
const items = ['Bandeja de entrada', 'Borradores', 'Enviados', 'Papelera']
</script>

<template>
  <VList>
    <VListItem v-for="item in items" :key="item" :title="item" link />
  </VList>
</template>
