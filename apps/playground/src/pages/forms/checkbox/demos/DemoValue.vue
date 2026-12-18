<script setup lang="ts">
import { ref } from 'vue'

const numeric = ref(1)
const text = ref('Mostrar')
</script>

<template>
  <div class="z-space-x">
    <ZCheckbox
      v-model="numeric"
      :true-value="1"
      :false-value="0"
      :label="`${numeric}`"
    />

    <ZCheckbox
      v-model="text"
      true-value="Mostrar"
      false-value="Ocultar"
      color="success"
      :label="text"
    />
  </div>
</template>
