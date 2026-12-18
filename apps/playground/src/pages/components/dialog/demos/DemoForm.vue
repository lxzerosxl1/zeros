<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const user = ref({ firstName: '', middleName: '', lastName: '', email: '', password: '', age: '', interests: '' })
</script>

<template>
  <ZDialog v-model="open" title="Perfil de usuario" max-width="600">
    <template #activator="{ props }">
      <VBtn v-bind="props">Abrir diálogo</VBtn>
    </template>
    <VRow>
      <VCol cols="12" sm="6" md="4"><ZTextField v-model="user.firstName" label="Nombre" /></VCol>
      <VCol cols="12" sm="6" md="4"><ZTextField v-model="user.middleName" label="Segundo nombre" /></VCol>
      <VCol cols="12" sm="6" md="4"><ZTextField v-model="user.lastName" label="Apellido" /></VCol>
      <VCol cols="12"><ZTextField v-model="user.email" label="Correo" type="email" /></VCol>
      <VCol cols="12"><ZTextField v-model="user.password" label="Contraseña" type="password" /></VCol>
      <VCol cols="12" sm="6"><ZTextField v-model="user.age" label="Edad" type="number" /></VCol>
      <VCol cols="12" sm="6"><ZTextField v-model="user.interests" label="Intereses" /></VCol>
    </VRow>
    <template #actions="{ close }">
      <VBtn color="error" @click="close">Cerrar</VBtn>
      <VBtn color="success" @click="close">Guardar</VBtn>
    </template>
  </ZDialog>
</template>
