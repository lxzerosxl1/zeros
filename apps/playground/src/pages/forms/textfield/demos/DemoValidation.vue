<script setup lang="ts">
import { ref } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'

const email = ref('')
</script>

<template>
  <VForm>
    <ZTextField
      v-model="email"
      :rules="[requiredValidator, emailValidator]"
      label="E-mail"
      placeholder="usuario@correo.com"
    />
  </VForm>
</template>
