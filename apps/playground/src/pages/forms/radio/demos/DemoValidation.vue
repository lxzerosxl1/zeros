<script setup lang="ts">
import { ref } from 'vue'

const selected = ref(1)
const rules = [(value: number) => value !== 3 || '¡No elijas la tercera opción!']
</script>

<template>
  <ZRadioGroup v-model="selected" inline :rules="rules">
    <ZRadio
      v-for="n in 3"
      :key="n"
      :error="selected === 3"
      :label="`Radio ${n}`"
      :value="n"
    />
  </ZRadioGroup>
</template>
