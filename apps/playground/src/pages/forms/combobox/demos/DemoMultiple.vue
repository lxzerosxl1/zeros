<script setup lang="ts">
import { ref } from 'vue'

const items = ['Vue', 'TypeScript', 'Vuetify', 'Node', 'SQL', 'Figma']
const plain = ref(['Vue', 'TypeScript'])
const chips = ref(['Vue', 'Vuetify'])
const closable = ref(['TypeScript', 'SQL'])
const custom = ref(['Vue', 'Node'])
</script>

<template>
  <VRow>
    <VCol cols="12"><ZCombobox v-model="plain" :items="items" label="Habilidades" multiple /></VCol>
    <VCol cols="12"><ZCombobox v-model="chips" :items="items" label="Con chips" multiple chips /></VCol>
    <VCol cols="12"><ZCombobox v-model="closable" :items="items" label="Chips que se pueden quitar" multiple chips closable-chips /></VCol>
    <VCol cols="12">
      <ZCombobox v-model="custom" :items="items" label="Chips personalizados" multiple>
        <template #chip="{ props, internalItem }">
          <VChip v-bind="props" size="small" color="primary" variant="tonal" prepend-icon="code" closable>{{ internalItem.title }}</VChip>
        </template>
      </ZCombobox>
    </VCol>
  </VRow>
</template>
