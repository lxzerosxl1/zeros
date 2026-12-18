<script setup lang="ts">
import { ref } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'

const formRef = ref()
const name = ref('')
const email = ref('')
const item = ref<string | null>(null)
const agree = ref(false)
const result = ref('')
const items = ['Opción 1', 'Opción 2', 'Opción 3', 'Opción 4']

const maxLength = (v: string) => v.length <= 15 || 'Máximo 15 caracteres'

async function validate() {
  const { valid } = await formRef.value.validate()
  result.value = valid ? '¡Formulario válido!' : 'Revisa los campos marcados.'
}
function reset() {
  formRef.value.reset()
  result.value = ''
}
function resetValidation() {
  formRef.value.resetValidation()
  result.value = ''
}
</script>

<template>
  <VForm ref="formRef" @submit.prevent="validate">
    <VRow>
      <VCol cols="12"><ZTextField v-model="name" label="Nombre" counter="15" :rules="[requiredValidator, maxLength]" /></VCol>
      <VCol cols="12"><ZTextField v-model="email" label="Correo" :rules="[requiredValidator, emailValidator]" /></VCol>
      <VCol cols="12"><ZSelect v-model="item" :items="items" label="Elemento" :rules="[requiredValidator]" /></VCol>
      <VCol cols="12"><ZCheckbox v-model="agree" label="¿Estás de acuerdo?" :rules="[(v: boolean) => v || 'Debes aceptar para continuar']" /></VCol>
      <VCol cols="12" class="d-flex flex-wrap ga-4">
        <VBtn type="submit" color="success">Validar</VBtn>
        <VBtn color="error" variant="tonal" @click="reset">Limpiar formulario</VBtn>
        <VBtn color="warning" variant="tonal" @click="resetValidation">Quitar errores</VBtn>
      </VCol>
      <VCol v-if="result" cols="12" class="pt-0">
        <span :class="result.startsWith('¡') ? 'text-success' : 'text-error'">{{ result }}</span>
      </VCol>
    </VRow>
  </VForm>
</template>
