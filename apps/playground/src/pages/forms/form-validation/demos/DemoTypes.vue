<script setup lang="ts">
import { ref } from 'vue'
import {
  alphaDashValidator, alphaValidator, betweenValidator, confirmedValidator, emailValidator, integerValidator,
  lengthValidator, passwordValidator, regexValidator, requiredValidator, urlValidator,
} from '@zeros/ui'

const form = ref()
const ok = ref(false)
const v = ref({ required: '', between: '', integer: '', regex: '', alpha: '', length: '', password: '', digits: '', confirm: '', alphaDash: '', email: '', url: '' })
const show = ref({ password: false, confirm: false })

// Exactamente 3 dígitos
const digitsRule = regexValidator(/^\d{3}$/, 'Deben ser exactamente 3 dígitos')

async function submit() {
  const { valid } = await form.value.validate()
  ok.value = valid
}
</script>

<template>
  <VForm ref="form" @submit.prevent="submit">
    <VRow>
      <VCol cols="12" md="6"><ZTextField v-model="v.required" placeholder="Campo obligatorio" :rules="[requiredValidator]" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="v.between" placeholder="Número entre 10 y 20" :rules="[requiredValidator, betweenValidator(10, 20)]" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="v.integer" placeholder="Solo números enteros" :rules="[requiredValidator, integerValidator]" /></VCol>
      <VCol cols="12" md="6">
        <ZTextField v-model="v.regex" placeholder="Debe cumplir la expresión ^([0-9]+)$ (solo números)" :rules="[requiredValidator, regexValidator(/^([0-9]+)$/, 'Solo se permiten números')]" />
      </VCol>
      <VCol cols="12" md="6"><ZTextField v-model="v.alpha" placeholder="Solo letras" :rules="[requiredValidator, alphaValidator]" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="v.length" placeholder="Exactamente 3 caracteres" :rules="[requiredValidator, lengthValidator(3)]" /></VCol>
      <VCol cols="12" md="6">
        <ZTextField v-model="v.password" placeholder="Contraseña segura" :type="show.password ? 'text' : 'password'" autocomplete="new-password"
          :append-inner-icon="show.password ? 'eye-off' : 'eye'" :rules="[requiredValidator, passwordValidator]" @click:append-inner="show.password = !show.password" />
      </VCol>
      <VCol cols="12" md="6"><ZTextField v-model="v.digits" placeholder="Numérico y de exactamente 3 dígitos" :rules="[requiredValidator, digitsRule]" /></VCol>
      <VCol cols="12" md="6">
        <ZTextField v-model="v.confirm" placeholder="Repite la contraseña" :type="show.confirm ? 'text' : 'password'" autocomplete="new-password"
          :append-inner-icon="show.confirm ? 'eye-off' : 'eye'" :rules="[requiredValidator, confirmedValidator(() => v.password)]" @click:append-inner="show.confirm = !show.confirm" />
      </VCol>
      <VCol cols="12" md="6"><ZTextField v-model="v.alphaDash" placeholder="Letras, números, guiones o guiones bajos" :rules="[requiredValidator, alphaDashValidator]" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="v.email" placeholder="Un correo válido" :rules="[requiredValidator, emailValidator]" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="v.url" placeholder="Un enlace válido (https://…)" :rules="[requiredValidator, urlValidator]" /></VCol>
      <VCol cols="12" class="d-flex align-center flex-wrap ga-4">
        <VBtn type="submit">Enviar</VBtn>
        <VBtn color="secondary" variant="tonal" @click="form.reset(); ok = false">Limpiar</VBtn>
        <span v-if="ok" class="text-success text-body-2">¡Todo correcto!</span>
      </VCol>
    </VRow>
  </VForm>
</template>
