<script setup lang="ts">
import { ref } from 'vue'

const tab = ref('personal')
const saved = ref(false)
const personal = ref({ firstName: '', lastName: '', country: null as string | null, languages: [] as string[], birthDate: '', phone: '' })
const account = ref({ username: '', email: '', password: '', confirm: '' })
const social = ref({ x: '', facebook: '', linkedin: '', instagram: '', github: '', portfolio: '' })
const countries = ['Perú', 'Colombia', 'Chile', 'Argentina', 'Ecuador', 'México']
const languages = ['Español', 'Inglés', 'Portugués', 'Francés', 'Quechua']
</script>

<template>
  <VTabs v-model="tab" class="mb-6">
    <VTab value="personal">Datos personales</VTab>
    <VTab value="account">Cuenta</VTab>
    <VTab value="social">Redes</VTab>
  </VTabs>

  <VForm @submit.prevent="saved = true">
    <VWindow v-model="tab" class="z-window-visible" :touch="false">
      <VWindowItem value="personal">
        <VRow>
          <VCol cols="12" md="6"><ZTextField v-model="personal.firstName" label="Nombre" placeholder="Pablo" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="personal.lastName" label="Apellido" placeholder="Herrera" /></VCol>
          <VCol cols="12" md="6"><ZSelect v-model="personal.country" :items="countries" label="País" placeholder="Elige un país" /></VCol>
          <VCol cols="12" md="6"><ZSelect v-model="personal.languages" :items="languages" label="Idiomas" multiple chips closable-chips /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="personal.birthDate" label="Fecha de nacimiento" type="date" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="personal.phone" label="Teléfono" type="tel" placeholder="+51 987 654 321" /></VCol>
        </VRow>
      </VWindowItem>
      <VWindowItem value="account">
        <VRow>
          <VCol cols="12" md="6"><ZTextField v-model="account.username" label="Usuario" placeholder="pablo.h" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="account.email" label="Correo" type="email" placeholder="pablo@correo.com" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="account.password" label="Contraseña" type="password" autocomplete="new-password" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="account.confirm" label="Confirmar contraseña" type="password" autocomplete="new-password" /></VCol>
        </VRow>
      </VWindowItem>
      <VWindowItem value="social">
        <VRow>
          <VCol cols="12" md="6"><ZTextField v-model="social.x" label="Microblog" placeholder="https://…" prepend-inner-icon="at-sign" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="social.facebook" label="Red social" placeholder="https://…" prepend-inner-icon="users" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="social.linkedin" label="Red profesional" placeholder="https://…" prepend-inner-icon="briefcase" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="social.instagram" label="Red de fotos" placeholder="https://…" prepend-inner-icon="camera" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="social.github" label="Repositorio de código" placeholder="https://…" prepend-inner-icon="git-branch" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="social.portfolio" label="Portafolio" placeholder="https://…" prepend-inner-icon="globe" /></VCol>
        </VRow>
      </VWindowItem>
    </VWindow>

    <div class="d-flex align-center flex-wrap ga-4 mt-6">
      <VBtn type="submit">Guardar</VBtn>
      <VBtn color="secondary" variant="tonal" @click="saved = false">Cancelar</VBtn>
      <span v-if="saved" class="text-success text-body-2">Cambios guardados</span>
    </div>
  </VForm>
</template>
