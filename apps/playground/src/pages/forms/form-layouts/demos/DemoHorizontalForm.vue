<script setup lang="ts">
import { ref } from 'vue'

const form = ref({ firstName: '', email: '', mobile: '', password: '', remember: false })
</script>

<template>
  <VForm @submit.prevent>
    <VRow>
      <!-- Etiqueta a la izquierda (md 3) y campo a la derecha (md 9) -->
      <VCol cols="12" md="3" class="z-form-label"><label for="hf-name">Nombre</label></VCol>
      <VCol cols="12" md="9"><ZTextField id="hf-name" v-model="form.firstName" placeholder="Pablo" /></VCol>

      <VCol cols="12" md="3" class="z-form-label"><label for="hf-email">Correo</label></VCol>
      <VCol cols="12" md="9"><ZTextField id="hf-email" v-model="form.email" type="email" placeholder="pablo@correo.com" /></VCol>

      <VCol cols="12" md="3" class="z-form-label"><label for="hf-mobile">Celular</label></VCol>
      <VCol cols="12" md="9"><ZTextField id="hf-mobile" v-model="form.mobile" type="tel" placeholder="+51 987 654 321" /></VCol>

      <VCol cols="12" md="3" class="z-form-label"><label for="hf-password">Contraseña</label></VCol>
      <VCol cols="12" md="9"><ZTextField id="hf-password" v-model="form.password" type="password" placeholder="············" autocomplete="new-password" /></VCol>

      <VCol cols="12" md="9" offset-md="3"><ZCheckbox v-model="form.remember" label="Recordarme" hide-details /></VCol>
      <VCol cols="12" md="9" offset-md="3" class="d-flex ga-4">
        <VBtn type="submit">Enviar</VBtn>
        <VBtn type="reset" color="secondary" variant="tonal">Limpiar</VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
