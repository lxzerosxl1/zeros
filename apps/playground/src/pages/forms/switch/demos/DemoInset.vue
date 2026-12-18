<script setup lang="ts">
import { ref } from 'vue'

const switch1 = ref(true)
const switch2 = ref(false)
</script>

<template>
  <div class="z-space-x">
    <ZSwitch v-model="switch1" :inset="false" :label="`Switch 1: ${switch1}`" />
    <ZSwitch v-model="switch2" :inset="false" :label="`Switch 2: ${switch2}`" />
  </div>
</template>
