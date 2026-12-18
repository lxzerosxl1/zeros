<script setup lang="ts">
import { mergeProps } from 'vue'

const options = ['Opción 1', 'Opción 2', 'Opción 3']
</script>

<template>
  <VMenu location="top">
    <template #activator="{ props: menu }">
      <VTooltip location="top">
        <template #activator="{ props: tooltip }">
          <VBtn v-bind="mergeProps(menu, tooltip)">Menú con tooltip</VBtn>
        </template>
        <span>Soy un tooltip</span>
      </VTooltip>
    </template>
    <VList>
      <VListItem v-for="o in options" :key="o" :title="o" link />
    </VList>
  </VMenu>
</template>
