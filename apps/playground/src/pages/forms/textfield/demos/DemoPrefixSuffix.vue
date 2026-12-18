<script setup lang="ts">
import { ref } from 'vue'

const amount = ref(10.05)
const weight = ref(28.02)
const email = ref('ejemplo')
const time = ref('04:56')
</script>

<template>
  <VRow>
    <VCol cols="12">
      <ZTextField
        v-model="amount"
        label="Amount"
        prefix="$"
        type="number"
        placeholder="10.05"
      />
    </VCol>

    <VCol cols="12">
      <ZTextField
        v-model="weight"
        label="Weight"
        suffix="kg"
        type="number"
        placeholder="28.02"
      />
    </VCol>

    <VCol cols="12">
      <ZTextField
        v-model="email"
        label="Email address"
        suffix="@gmail.com"
        placeholder="ejemplo"
      />
    </VCol>

    <VCol cols="12">
      <ZTextField
        v-model="time"
        label="Label Text"
        type="time"
        suffix="COT"
        placeholder="04:56"
      />
    </VCol>
  </VRow>
</template>
