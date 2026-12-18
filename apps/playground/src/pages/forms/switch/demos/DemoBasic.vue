<script setup lang="ts">
import { ref } from 'vue'

const on = ref(true)
const off = ref(false)

const capitalize = (value: boolean) => {
  const text = value.toString()
  return text.charAt(0).toUpperCase() + text.slice(1)
}
</script>

<template>
  <div class="z-space-x">
    <ZSwitch v-model="on" :label="capitalize(on)" />
    <ZSwitch v-model="off" :label="capitalize(off)" />
  </div>
</template>
