<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error']
const options = ['Opción 1', 'Opción 2', 'Opción 3']
const label = (c: string) => c.charAt(0).toUpperCase() + c.slice(1)
</script>

<template>
  <div class="z-space-x">
    <VMenu v-for="color in colors" :key="color">
      <template #activator="{ props }">
        <VBtn :color="color" v-bind="props">{{ label(color) }}</VBtn>
      </template>
      <VList>
        <VListItem v-for="o in options" :key="o" :title="o" link />
      </VList>
    </VMenu>
  </div>
</template>
