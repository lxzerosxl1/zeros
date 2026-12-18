<script setup lang="ts">
const cards = [
  { label: 'Tarjeta de crédito', number: '2566 xxxx xxxx 8908', color: 'error' },
  { label: 'Tarjeta de crédito', number: '8990 xxxx xxxx 6852', color: 'info' },
]
</script>

<template>
  <ZCard title="Mejora tu plan" :more="['Actualizar', 'Compartir', 'Eliminar']" class="h-100">
    <VCardText>
      <p class="text-body-2 mb-4">Realiza el pago para empezar a disfrutar todas las funciones del plan premium lo antes posible.</p>

      <div class="z-plan-box d-flex align-center justify-space-between pa-4 mb-4">
        <div class="d-flex align-center ga-3">
          <VAvatar rounded variant="outlined" color="primary" size="40"><VIcon icon="trophy" /></VAvatar>
          <div>
            <div class="text-high-emphasis font-weight-medium">Platino</div>
            <a href="#" class="text-body-2" @click.prevent>Mejorar plan</a>
          </div>
        </div>
        <div class="d-flex align-start text-primary">
          <span class="text-body-2">$</span>
          <span class="text-h5 font-weight-medium">5250</span>
          <span class="text-body-2 align-self-end">/Año</span>
        </div>
      </div>

      <h6 class="text-h6 mb-3">Datos de pago</h6>
      <div v-for="c in cards" :key="c.number" class="d-flex align-center ga-3 mb-3">
        <VAvatar rounded variant="tonal" :color="c.color" size="36"><VIcon icon="credit-card" size="20" /></VAvatar>
        <div class="flex-grow-1">
          <div class="text-high-emphasis text-body-2 font-weight-medium">{{ c.label }}</div>
          <div class="text-caption">{{ c.number }}</div>
        </div>
        <ZTextField placeholder="CVV" density="compact" style="max-inline-size: 5rem;" />
      </div>
      <a href="#" class="text-body-2 d-inline-block mb-4" @click.prevent>Agregar método de pago</a>
      <ZTextField placeholder="Correo electrónico" density="compact" class="mb-4" />
      <VBtn block>Contactar ahora</VBtn>
    </VCardText>
  </ZCard>
</template>

<style scoped>
.z-plan-box { border-radius: 8px; background: rgba(var(--v-theme-primary), .12); }
</style>
