<script setup lang="ts">
import { ref } from 'vue'
import { minLengthValidator, requiredValidator } from '@zeros/ui'

const show1 = ref(false)
const show2 = ref(true)
const password = ref('Password')
const confirmPassword = ref('wqfasds')

const rules = [requiredValidator, minLengthValidator(8)]
</script>

<template>
  <VRow>
    <VCol cols="12" sm="6">
      <ZTextField
        v-model="password"
        :rules="rules"
        :type="show1 ? 'text' : 'password'"
        :append-inner-icon="show1 ? 'eye-off' : 'eye'"
        label="Normal with hint text"
        hint="Mínimo 8 caracteres"
        placeholder="············"
        autocomplete="new-password"
        counter
        @click:append-inner="show1 = !show1"
      />
    </VCol>

    <VCol cols="12" sm="6">
      <ZTextField
        v-model="confirmPassword"
        :rules="rules"
        :type="show2 ? 'text' : 'password'"
        :append-inner-icon="show2 ? 'eye-off' : 'eye'"
        label="Visible"
        hint="Mínimo 8 caracteres"
        placeholder="············"
        autocomplete="new-password"
        @click:append-inner="show2 = !show2"
      />
    </VCol>
  </VRow>
</template>
