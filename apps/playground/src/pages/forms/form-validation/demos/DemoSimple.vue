<script setup lang="ts">
import { ref } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'

const form = ref()
const firstName = ref('')
const email = ref('')
const ok = ref(false)

async function submit() {
  const { valid } = await form.value.validate()
  ok.value = valid
}
</script>

<template>
  <VForm ref="form" @submit.prevent="submit">
    <VRow>
      <VCol cols="12" md="6"><ZTextField v-model="firstName" label="Nombre" placeholder="Pablo" :rules="[requiredValidator]" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="email" label="Correo" placeholder="pablo@correo.com" :rules="[requiredValidator, emailValidator]" /></VCol>
      <VCol cols="12" class="d-flex align-center ga-4">
        <VBtn type="submit">Enviar</VBtn>
        <span v-if="ok" class="text-success text-body-2">¡Todo correcto!</span>
      </VCol>
    </VRow>
  </VForm>
</template>
