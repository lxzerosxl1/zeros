<script setup lang="ts">
import { ref } from 'vue'
import { confirmedValidator, emailValidator, passwordValidator, requiredValidator } from '@zeros/ui'
import type { WizardData } from './wizardData'

/**
 * Campos de cada paso de los asistentes de ejemplo (para no repetirlos en cada demo).
 * Con `validate` se aplican reglas de validación.
 */
const props = defineProps<{ step: 'account' | 'personal' | 'address' | 'social' | 'review'; validate?: boolean }>()
const data = defineModel<WizardData>({ required: true })
const show = ref({ password: false, confirm: false })

const r = (...rules: ((v: any) => true | string)[]) => (props.validate ? rules : [])
const urlRule = (v: string) => !v || /^https?:\/\/\S+\.\S+/.test(v) || 'Ingresa un enlace válido (https://…)'
const countries = ['Perú', 'Colombia', 'Chile', 'Argentina', 'Ecuador', 'México']
const languages = ['Español', 'Inglés', 'Portugués', 'Francés', 'Quechua']
</script>

<template>
  <!-- Cuenta -->
  <template v-if="step === 'account'">
    <h6 class="text-h6">Datos de la cuenta</h6>
    <p class="text-body-2 mb-5">Ingresa los datos de tu cuenta</p>
    <VRow>
      <VCol cols="12" md="6"><ZTextField v-model="data.username" label="Usuario" placeholder="pablo.h" autocomplete="username" :rules="r(requiredValidator)" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="data.email" label="Correo" placeholder="pablo@correo.com" :rules="r(requiredValidator, emailValidator)" /></VCol>
      <VCol cols="12" md="6">
        <ZTextField v-model="data.password" label="Contraseña" :type="show.password ? 'text' : 'password'" autocomplete="new-password"
          :append-inner-icon="show.password ? 'eye-off' : 'eye'" :rules="r(requiredValidator, passwordValidator)" @click:append-inner="show.password = !show.password" />
      </VCol>
      <VCol cols="12" md="6">
        <ZTextField v-model="data.confirm" label="Confirmar contraseña" :type="show.confirm ? 'text' : 'password'" autocomplete="new-password"
          :append-inner-icon="show.confirm ? 'eye-off' : 'eye'" :rules="r(requiredValidator, confirmedValidator(() => data.password))" @click:append-inner="show.confirm = !show.confirm" />
      </VCol>
    </VRow>
  </template>

  <!-- Datos personales -->
  <template v-else-if="step === 'personal'">
    <h6 class="text-h6">Datos personales</h6>
    <p class="text-body-2 mb-5">Ingresa tu información personal</p>
    <VRow>
      <VCol cols="12" md="6"><ZTextField v-model="data.firstName" label="Nombre" placeholder="Pablo" :rules="r(requiredValidator)" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="data.lastName" label="Apellido" placeholder="Herrera" :rules="r(requiredValidator)" /></VCol>
      <VCol cols="12" md="6"><ZSelect v-model="data.country" :items="countries" label="País" :rules="r(requiredValidator)" /></VCol>
      <VCol cols="12" md="6"><ZSelect v-model="data.language" :items="languages" label="Idioma" :rules="r(requiredValidator)" /></VCol>
    </VRow>
  </template>

  <!-- Dirección -->
  <template v-else-if="step === 'address'">
    <h6 class="text-h6">Dirección</h6>
    <p class="text-body-2 mb-5">Ingresa tu dirección</p>
    <VRow>
      <VCol cols="12" md="6"><ZTextField v-model="data.address" label="Dirección" placeholder="Av. Arequipa 1234" :rules="r(requiredValidator)" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="data.reference" label="Referencia" placeholder="Frente al parque" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="data.zip" label="Código postal" placeholder="15046" :rules="r(requiredValidator)" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="data.city" label="Ciudad" placeholder="Lima" :rules="r(requiredValidator)" /></VCol>
    </VRow>
  </template>

  <!-- Redes (íconos genéricos, sin logos de marcas) -->
  <template v-else-if="step === 'social'">
    <h6 class="text-h6">Redes</h6>
    <p class="text-body-2 mb-5">Agrega tus perfiles (opcional)</p>
    <VRow>
      <VCol cols="12" md="6"><ZTextField v-model="data.microblog" label="Microblog" placeholder="https://…" prepend-inner-icon="at-sign" :rules="r(urlRule)" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="data.network" label="Red social" placeholder="https://…" prepend-inner-icon="users" :rules="r(urlRule)" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="data.professional" label="Red profesional" placeholder="https://…" prepend-inner-icon="briefcase" :rules="r(urlRule)" /></VCol>
      <VCol cols="12" md="6"><ZTextField v-model="data.portfolio" label="Portafolio" placeholder="https://…" prepend-inner-icon="globe" :rules="r(urlRule)" /></VCol>
    </VRow>
  </template>

  <!-- Resumen -->
  <template v-else>
    <h6 class="text-h6">Cuenta</h6>
    <p class="mb-0">{{ data.username || '—' }}</p>
    <p>{{ data.email || '—' }}</p>
    <VDivider class="my-4" />
    <h6 class="text-h6">Datos personales</h6>
    <p class="mb-0">{{ [data.firstName, data.lastName].filter(Boolean).join(' ') || '—' }}</p>
    <p>{{ [data.country, data.language].filter(Boolean).join(' · ') || '—' }}</p>
    <VDivider class="my-4" />
    <h6 class="text-h6">Dirección</h6>
    <p class="mb-0">{{ data.address || '—' }}<template v-if="data.reference"> ({{ data.reference }})</template></p>
    <p>{{ [data.zip, data.city].filter(Boolean).join(', ') || '—' }}</p>
    <VDivider class="my-4" />
    <h6 class="text-h6">Redes</h6>
    <p v-for="l in [data.microblog, data.network, data.professional, data.portfolio].filter(Boolean)" :key="l" class="mb-0">{{ l }}</p>
    <p v-if="![data.microblog, data.network, data.professional, data.portfolio].some(Boolean)" class="mb-0">—</p>
  </template>
</template>
