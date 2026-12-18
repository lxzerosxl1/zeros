<script setup lang="ts">
import { reactive } from 'vue'

/** Ubicación desde la que se atienden los pedidos. */
const form = reactive({ name: 'Almacén central', fulfil: true, country: 'Perú', address: 'Av. Argentina 3250', apt: 'Nave 4', phone: '+51 1 234 5678', city: 'Callao', state: 'Callao', zip: '07001' })
</script>

<template>
  <div class="d-flex flex-column ga-6">
    <ZCard title="Nombre de la ubicación">
      <VCardText>
        <ZTextField v-model="form.name" label="Nombre de la ubicación" class="mb-4" />
        <ZCheckbox v-model="form.fulfil" label="Atender pedidos en línea desde esta ubicación" hide-details />
        <ZAlert type="info" variant="tonal" class="mt-4">Esta es tu ubicación predeterminada. Para cambiar desde dónde atiendes los pedidos en línea, primero elige otra ubicación predeterminada.</ZAlert>
      </VCardText>
    </ZCard>
    <ZCard title="Dirección">
      <VCardText>
        <VRow>
          <VCol cols="12"><ZSelect v-model="form.country" :items="['Perú', 'Colombia', 'México', 'Chile', 'Argentina']" label="País o región" /></VCol>
          <VCol cols="12" md="4"><ZTextField v-model="form.address" label="Dirección" /></VCol>
          <VCol cols="12" md="4"><ZTextField v-model="form.apt" label="Departamento, oficina, etc." /></VCol>
          <VCol cols="12" md="4"><ZTextField v-model="form.phone" label="Teléfono" /></VCol>
          <VCol cols="12" md="4"><ZTextField v-model="form.city" label="Ciudad" /></VCol>
          <VCol cols="12" md="4"><ZTextField v-model="form.state" label="Región" /></VCol>
          <VCol cols="12" md="4"><ZTextField v-model="form.zip" label="Código postal" /></VCol>
        </VRow>
      </VCardText>
    </ZCard>
  </div>
</template>
