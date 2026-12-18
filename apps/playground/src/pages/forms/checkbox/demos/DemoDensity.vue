<script setup lang="ts">
import { ref } from 'vue'

const checkboxOne = ref(true)
const checkboxTwo = ref(false)

const capitalize = (value: boolean) => {
  const text = value.toString()
  return text.charAt(0).toUpperCase() + text.slice(1)
}
</script>

<template>
  <div class="z-space-x">
    <ZCheckbox v-model="checkboxOne" density="compact" :label="capitalize(checkboxOne)" />
    <ZCheckbox v-model="checkboxTwo" density="compact" :label="capitalize(checkboxTwo)" />
  </div>
</template>
