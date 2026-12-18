<script setup lang="ts">
import { ref } from 'vue'
import { confirmedValidator, emailValidator, minLengthValidator, passwordValidator, requiredValidator } from '@zeros/ui'

const form = ref()
const data = ref({ name: '', email: '', password: '', confirm: '' })
const show = ref({ password: false, confirm: false })
const ok = ref(false)

// Cada campo puede tener varias reglas: se muestra el primer error que encuentre
async function submit() {
  const { valid } = await form.value.validate()
  ok.value = valid
}
</script>

<template>
  <VForm ref="form" @submit.prevent="submit">
    <VRow>
      <VCol cols="12" md="6"><ZTextField v-model="data.name" label="Nombre" placeholder="Tu nombre" :rules="[requiredValidator, minLengthValidator(3)]" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="data.email" label="Correo" placeholder="Tu correo" :rules="[requiredValidator, emailValidator]" /></VCol>
      <VCol cols="12" md="6">
        <ZTextField v-model="data.password" label="Contraseña" placeholder="Ingresa una contraseña" :type="show.password ? 'text' : 'password'" autocomplete="new-password"
          :append-inner-icon="show.password ? 'eye-off' : 'eye'" :rules="[requiredValidator, passwordValidator]" @click:append-inner="show.password = !show.password" />
      </VCol>
      <VCol cols="12" md="6">
        <ZTextField v-model="data.confirm" label="Confirmar contraseña" placeholder="Repite la contraseña" :type="show.confirm ? 'text' : 'password'" autocomplete="new-password"
          :append-inner-icon="show.confirm ? 'eye-off' : 'eye'" :rules="[requiredValidator, confirmedValidator(() => data.password)]" @click:append-inner="show.confirm = !show.confirm" />
      </VCol>
      <VCol cols="12" class="d-flex align-center ga-4">
        <VBtn type="submit">Enviar</VBtn>
        <span v-if="ok" class="text-success text-body-2">¡Todo correcto!</span>
      </VCol>
    </VRow>
  </VForm>
</template>
