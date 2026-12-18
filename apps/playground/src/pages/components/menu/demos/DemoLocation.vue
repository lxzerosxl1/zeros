<script setup lang="ts">
const locations = [
  { value: 'top', label: 'Arriba' },
  { value: 'bottom', label: 'Abajo' },
  { value: 'start', label: 'Inicio' },
  { value: 'end', label: 'Fin' },
] as const
const options = ['Opción 1', 'Opción 2', 'Opción 3']
</script>

<template>
  <div class="z-space-x">
    <VMenu v-for="l in locations" :key="l.value" :location="l.value">
      <template #activator="{ props }">
        <VBtn v-bind="props">{{ l.label }}</VBtn>
      </template>
      <VList>
        <VListItem v-for="o in options" :key="o" :title="o" link />
      </VList>
    </VMenu>
  </div>
</template>
