<script setup lang="ts">
import { ref } from 'vue'

const one = ref(true)
const two = ref(true)
const three = ref(true)

const capitalize = (value: boolean) => {
  const text = value.toString()
  return text.charAt(0).toUpperCase() + text.slice(1)
}
</script>

<template>
  <div class="z-space-x">
    <ZCheckbox
      v-model="one"
      :label="capitalize(one)"
      true-icon="check"
      false-icon="x"
    />

    <ZCheckbox
      v-model="two"
      :label="capitalize(two)"
      true-icon="bell-ring"
      false-icon="bell-off"
      color="success"
    />

    <ZCheckbox
      v-model="three"
      :label="capitalize(three)"
      true-icon="circle-check"
      false-icon="circle-x"
      color="error"
    />
  </div>
</template>
