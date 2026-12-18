<script setup lang="ts">
import { ref } from 'vue'

const on = ref(true)
const off = ref(false)
const indeterminate = ref(true)
</script>

<template>
  <div class="z-space-x">
    <ZCheckbox v-model="on" label="On" />
    <ZCheckbox v-model="off" label="Off" />
    <ZCheckbox v-model="indeterminate" v-model:indeterminate="indeterminate" label="Indeterminate" />
    <ZCheckbox :model-value="true" disabled label="On disabled" />
    <ZCheckbox disabled label="Off disabled" />
  </div>
</template>
