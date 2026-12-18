<script setup lang="ts">
import { ref } from 'vue'

const title = ref('Informe preliminar')
const description = ref('Bogotá es la capital de Colombia y su ciudad más grande')
const rules = [(v: string) => v.length <= 25 || 'Máximo 25 caracteres']
</script>

<template>
  <VRow>
    <VCol cols="12">
      <ZTextField
        v-model="title"
        :rules="rules"
        counter="25"
        label="Regular"
        placeholder="Placeholder Text"
        hint="Este campo usa la prop counter"
      />
    </VCol>

    <VCol cols="12">
      <ZTextField
        v-model="description"
        :rules="rules"
        counter
        maxlength="25"
        label="Limit exceeded"
        placeholder="Placeholder Text"
        hint="Este campo usa el atributo maxlength"
      />
    </VCol>
  </VRow>
</template>
