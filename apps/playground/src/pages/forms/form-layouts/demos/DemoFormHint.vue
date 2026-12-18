<script setup lang="ts">
import { ref } from 'vue'

const form = ref({ username: '', email: '', password: '', role: null as string | null, remember: false })
const roles = ['Administrador', 'Editor', 'Autor', 'Suscriptor']
</script>

<template>
  <!-- `hint` muestra una ayuda debajo; `persistent-hint` la deja siempre visible -->
  <VForm @submit.prevent>
    <VRow>
      <VCol cols="12"><ZTextField v-model="form.username" label="Usuario" hint="Solo letras, números y guiones" /></VCol>
      <VCol cols="12"><ZTextField v-model="form.email" label="Correo" type="email" hint="Nunca compartiremos tu correo" persistent-hint /></VCol>
      <VCol cols="12"><ZTextField v-model="form.password" label="Contraseña" type="password" hint="Mínimo 8 caracteres" persistent-hint autocomplete="new-password" /></VCol>
      <VCol cols="12"><ZAutocomplete v-model="form.role" :items="roles" label="Rol" hint="Define qué puede hacer el usuario" persistent-hint /></VCol>
      <VCol cols="12"><ZCheckbox v-model="form.remember" label="Recordarme" hide-details /></VCol>
      <VCol cols="12" class="d-flex ga-4">
        <VBtn type="submit">Enviar</VBtn>
        <VBtn type="reset" color="secondary" variant="tonal">Limpiar</VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
