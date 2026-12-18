<script setup lang="ts">
import { ref } from 'vue'

const value = ref(['Vue', 'Vuetify'])
const items = ['Vue', 'TypeScript', 'Vuetify', 'Node', 'SQL', 'Figma']
</script>

<template>
  <ZCombobox v-model="value" :items="items" label="Tecnologías" multiple chips clearable />
</template>
