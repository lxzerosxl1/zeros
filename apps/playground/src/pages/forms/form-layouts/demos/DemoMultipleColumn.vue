<script setup lang="ts">
import { ref } from 'vue'

const form = ref({ firstName: '', lastName: '', email: '', city: '', country: null as string | null, company: '', remember: false })
const countries = ['Perú', 'Colombia', 'Chile', 'Argentina', 'Ecuador', 'México']
</script>

<template>
  <VForm @submit.prevent>
    <VRow>
      <VCol cols="12" md="6"><ZTextField v-model="form.firstName" label="Nombre" placeholder="Pablo" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="form.lastName" label="Apellido" placeholder="Herrera" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="form.email" label="Correo" type="email" placeholder="pablo@correo.com" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="form.city" label="Ciudad" placeholder="Lima" /></VCol>
      <VCol cols="12" md="6"><ZSelect v-model="form.country" :items="countries" label="País" placeholder="Elige un país" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="form.company" label="Empresa" placeholder="Zeros S.A.C." /></VCol>
      <VCol cols="12"><ZCheckbox v-model="form.remember" label="Recordarme" hide-details /></VCol>
      <VCol cols="12" class="d-flex ga-4">
        <VBtn type="submit">Enviar</VBtn>
        <VBtn type="reset" color="secondary" variant="tonal">Limpiar</VBtn>
      </VCol>
    </VRow>
  </VForm>
</template>
