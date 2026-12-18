<script setup lang="ts">
const options = ['Opción 1', 'Opción 2', 'Opción 3']
</script>

<template>
  <VMenu open-on-hover>
    <template #activator="{ props }">
      <VBtn v-bind="props">Al pasar el mouse</VBtn>
    </template>
    <VList>
      <VListItem v-for="o in options" :key="o" :title="o" link />
    </VList>
  </VMenu>
</template>
