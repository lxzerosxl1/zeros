<script setup lang="ts">
import { computed } from 'vue'
import { money, useCheckout } from './useCheckout'
import PriceSummary from './PriceSummary.vue'

const emit = defineEmits<{ restart: [] }>()
const { state, address, delivery } = useCheckout()

const placed = computed(() => state.order?.placedAt.toLocaleString('es', { dateStyle: 'short', timeStyle: 'short' }))
const paymentLabel = computed(() => ({ card: 'Tarjeta', cash: 'Contra entrega', gift: 'Tarjeta de regalo' })[state.payment])
</script>

<template>
  <div v-if="state.order">
    <div class="text-center mb-6">
      <h4 class="text-h4 mb-3">¡Gracias por tu compra! 🎉</h4>
      <p class="mb-1">Tu pedido <strong class="text-high-emphasis">#{{ state.order.number }}</strong> fue registrado.</p>
      <p class="mb-1">Enviamos la confirmación y el comprobante a <strong class="text-high-emphasis">{{ state.order.email }}</strong>.</p>
      <p class="mb-3">Si no lo ves en un par de minutos, revisa tu carpeta de spam.</p>
      <span class="d-inline-flex align-center ga-2"><VIcon icon="clock" size="20" />Pedido realizado: {{ placed }}</span>
    </div>

    <div class="z-bordered rounded mb-6">
      <VRow no-gutters>
        <VCol cols="12" md="4" class="pa-5 z-col-divider">
          <h6 class="text-h6 d-flex align-center ga-2 mb-3"><VIcon icon="map-pin" size="20" />Envío</h6>
          <template v-if="address">
            <p class="mb-1">{{ address.name }}</p>
            <p class="mb-3">{{ address.street }}, {{ address.city }}</p>
            <p class="mb-0">{{ address.phone }}</p>
          </template>
        </VCol>
        <VCol cols="12" md="4" class="pa-5 z-col-divider">
          <h6 class="text-h6 d-flex align-center ga-2 mb-3"><VIcon icon="credit-card" size="20" />Pago</h6>
          <p class="mb-1">Método: {{ paymentLabel }}</p>
          <p class="mb-0">Comprobante enviado por correo</p>
        </VCol>
        <VCol cols="12" md="4" class="pa-5">
          <h6 class="text-h6 d-flex align-center ga-2 mb-3"><VIcon icon="truck" size="20" />Método de envío</h6>
          <p class="mb-1">Método elegido:</p>
          <p class="mb-0">{{ delivery.title }} ({{ delivery.desc.toLowerCase() }})</p>
        </VCol>
      </VRow>
    </div>

    <VRow>
      <VCol cols="12" lg="8">
        <div class="z-bordered rounded">
          <div v-for="(item, i) in state.cart" :key="item.id" class="z-cart-item" :class="{ 'z-cart-item--divided': i > 0 }">
            <VAvatar :color="item.color" variant="tonal" rounded="lg" size="72" class="flex-shrink-0"><VIcon :icon="item.icon" size="36" /></VAvatar>
            <div class="flex-grow-1">
              <h6 class="text-h6 mb-1">{{ item.name }}</h6>
              <span class="text-body-2">Vendido por: <a href="#" class="text-primary" @click.prevent>{{ item.seller }}</a> · Cantidad: {{ item.qty }}</span>
            </div>
            <div class="text-end"><span class="text-primary font-weight-medium">{{ money(item.price * item.qty) }}</span></div>
          </div>
        </div>
      </VCol>
      <VCol cols="12" lg="4">
        <div class="z-bordered rounded pa-5"><PriceSummary /></div>
        <VBtn block variant="outlined" class="mt-4" @click="emit('restart')">Seguir comprando</VBtn>
      </VCol>
    </VRow>
  </div>
</template>
