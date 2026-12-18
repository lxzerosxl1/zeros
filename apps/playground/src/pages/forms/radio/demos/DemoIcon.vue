<script setup lang="ts">
import { ref } from 'vue'

const selected = ref(1)
</script>

<template>
  <ZRadioGroup
    v-model="selected"
    false-icon="bell-off"
    true-icon="bell-ring"
  >
    <ZRadio
      v-for="n in 2"
      :key="n"
      :label="`Radio ${n}`"
      :value="n"
    />
  </ZRadioGroup>
</template>
