<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <VMenu v-model="open" location="bottom start" :close-on-content-click="false">
    <template #activator="{ props }">
      <VChip v-bind="props" link>Vuetify</VChip>
    </template>
    <VList>
      <VListItem title="Vuetify" subtitle="Framework de componentes para Vue">
        <template #append>
          <VBtn icon="x" variant="text" size="small" color="secondary" @click="open = false" />
        </template>
      </VListItem>
    </VList>
  </VMenu>
</template>
