<script setup lang="ts">
import { ref } from 'vue'

const form = ref({ firstName: '', email: '', mobile: '', password: '', remember: false })
</script>

<template>
  <VForm @submit.prevent>
    <VRow>
      <VCol cols="12"><ZTextField v-model="form.firstName" label="Nombre" placeholder="Pablo" /></VCol>
      <VCol cols="12"><ZTextField v-model="form.email" label="Correo" type="email" placeholder="pablo@correo.com" /></VCol>
      <VCol cols="12"><ZTextField v-model="form.mobile" label="Celular" type="tel" placeholder="+51 987 654 321" /></VCol>
      <VCol cols="12"><ZTextField v-model="form.password" label="Contraseña" type="password" placeholder="············" autocomplete="new-password" /></VCol>
      <VCol cols="12"><ZCheckbox v-model="form.remember" label="Recordarme" hide-details /></VCol>
      <VCol cols="12" class="d-flex ga-4">
        <VBtn type="submit">Enviar</VBtn>
        <VBtn type="reset" color="secondary" variant="tonal">Limpiar</VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
