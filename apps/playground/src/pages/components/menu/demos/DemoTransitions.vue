<script setup lang="ts">
const transitions = [
  { name: 'scale-transition', label: 'Transición scale' },
  { name: 'slide-x-transition', label: 'Transición slide-x' },
  { name: 'slide-y-transition', label: 'Transición slide-y' },
]
const options = ['Opción 1', 'Opción 2', 'Opción 3']
</script>

<template>
  <div class="z-space-x">
    <VMenu v-for="t in transitions" :key="t.name" :transition="t.name">
      <template #activator="{ props }">
        <VBtn v-bind="props">{{ t.label }}</VBtn>
      </template>
      <VList>
        <VListItem v-for="o in options" :key="o" :title="o" link />
      </VList>
    </VMenu>
  </div>
</template>
