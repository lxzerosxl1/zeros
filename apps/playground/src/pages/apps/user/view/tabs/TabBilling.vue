<script setup lang="ts">
import type { User } from '@/data/users'

defineProps<{ user: User }>()

const cards = [
  { name: 'Tarjeta personal', holder: 'Pablo', number: '•••• 9856', exp: '12/28', primary: true, color: 'primary' },
  { name: 'Tarjeta de la empresa', holder: 'Constructora Norte', number: '•••• 4432', exp: '05/27', primary: false, color: 'info' },
  { name: 'Tarjeta de viajes', holder: 'Pablo', number: '•••• 7210', exp: '09/26', primary: false, color: 'warning' },
]
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardItem><VCardTitle>Plan actual</VCardTitle></VCardItem>
        <VCardText>
          <VRow>
            <VCol cols="12" md="6">
              <h6 class="text-h6 mb-1">Tu plan actual es {{ user.plan }}</h6>
              <p>Un comienzo simple para todos.</p>
              <h6 class="text-h6 mb-1">Activo hasta el 9 de diciembre de 2026</h6>
              <p>Te enviaremos un aviso cuando venza tu suscripción.</p>
              <h6 class="text-h6 mb-1 d-flex align-center ga-2">$99 al mes <VChip size="small" color="primary">Popular</VChip></h6>
              <p>Plan estándar para pequeñas y medianas empresas.</p>
            </VCol>
            <VCol cols="12" md="6">
              <ZAlert color="warning" variant="tonal" title="Necesitamos tu atención" class="mb-4">
                Tu plan requiere actualizarse.
              </ZAlert>
              <div class="d-flex justify-space-between text-body-1 text-high-emphasis font-weight-medium mb-1">
                <span>Días</span><span>12 de 30 días</span>
              </div>
              <VProgressLinear :model-value="40" />
              <p class="text-body-2 mt-1">Quedan 18 días para que tu plan necesite actualizarse.</p>
            </VCol>
          </VRow>
          <div class="d-flex flex-wrap ga-4 mt-2">
            <VBtn>Mejorar plan</VBtn>
            <VBtn variant="outlined" color="error">Cancelar suscripción</VBtn>
          </div>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem>
          <VCardTitle>Métodos de pago</VCardTitle>
          <template #append><VBtn size="small" prepend-icon="plus">Agregar tarjeta</VBtn></template>
        </VCardItem>
        <VCardText class="d-flex flex-column ga-4">
          <div v-for="c in cards" :key="c.number" class="z-payment-method d-flex flex-wrap align-center ga-4 pa-4">
            <VAvatar rounded size="44" variant="tonal" :color="c.color" icon="credit-card" />
            <div class="flex-grow-1">
              <div class="d-flex align-center ga-2 text-high-emphasis font-weight-medium">
                {{ c.name }}
                <VChip v-if="c.primary" size="small" color="primary" variant="tonal">Principal</VChip>
              </div>
              <div class="text-body-2">{{ c.holder }} · {{ c.number }}</div>
            </div>
            <div class="text-end">
              <div class="d-flex ga-2 justify-end mb-1">
                <VBtn size="small" variant="outlined">Editar</VBtn>
                <VBtn size="small" variant="outlined" color="secondary">Eliminar</VBtn>
              </div>
              <span class="text-body-2">Vence el {{ c.exp }}</span>
            </div>
          </div>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem>
          <VCardTitle>Dirección de facturación</VCardTitle>
          <template #append><VBtn size="small" prepend-icon="pencil">Editar dirección</VBtn></template>
        </VCardItem>
        <VCardText>
          <VRow>
            <VCol cols="12" md="6">
              <table class="z-detail-table">
                <tbody>
                  <tr><td>Empresa:</td><td>{{ user.company }}</td></tr>
                  <tr><td>Correo:</td><td>{{ user.email }}</td></tr>
                  <tr><td>ID tributario:</td><td>{{ user.taxId }}</td></tr>
                </tbody>
              </table>
            </VCol>
            <VCol cols="12" md="6">
              <table class="z-detail-table">
                <tbody>
                  <tr><td>Teléfono:</td><td>{{ user.contact }}</td></tr>
                  <tr><td>País:</td><td>{{ user.country }}</td></tr>
                  <tr><td>Dirección:</td><td>Av. Principal 123, Oficina 405</td></tr>
                </tbody>
              </table>
            </VCol>
          </VRow>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>
