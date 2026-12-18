<script setup lang="ts">
import { ref } from 'vue'

const text = ref('Este texto se puede borrar.')
</script>

<template>
  <ZTextarea
    v-model="text"
    clearable
    clear-icon="x"
    label="Text"
    placeholder="Placeholder Text"
  />
</template>
