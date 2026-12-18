<script setup lang="ts">
import { ref } from 'vue'

const numeric = ref(1)
const text = ref('Mostrar')
</script>

<template>
  <div class="z-space-x">
    <ZSwitch v-model="numeric" :label="`${numeric}`" :true-value="1" :false-value="0" />
    <ZSwitch v-model="text" :label="text" true-value="Mostrar" false-value="Ocultar" />
  </div>
</template>
