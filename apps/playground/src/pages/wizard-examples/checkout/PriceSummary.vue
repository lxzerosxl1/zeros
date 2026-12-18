<script setup lang="ts">
import { money, useCheckout } from './useCheckout'

/** Resumen de precios reutilizado en todos los pasos. */
defineProps<{ showBag?: boolean }>()
const { state, bagTotal, discount, delivery, giftWrap, total } = useCheckout()
</script>

<template>
  <div>
    <h6 class="text-h6 mb-4">Detalle del precio</h6>
    <div class="z-price-rows">
      <div v-if="showBag"><span>Total de la bolsa</span><span class="text-high-emphasis">{{ money(bagTotal) }}</span></div>
      <div v-else><span>Subtotal</span><span class="text-high-emphasis">{{ money(bagTotal) }}</span></div>
      <div>
        <span>Descuento <span v-if="state.coupon" class="text-body-2">({{ state.coupon }})</span></span>
        <span v-if="discount" class="text-success">−{{ money(discount) }}</span>
        <span v-else class="text-disabled">—</span>
      </div>
      <div v-if="giftWrap"><span>Envoltura de regalo</span><span class="text-high-emphasis">{{ money(giftWrap) }}</span></div>
      <div>
        <span>Envío ({{ delivery.title }})</span>
        <span v-if="delivery.price" class="text-high-emphasis">{{ money(delivery.price) }}</span>
        <span v-else class="d-flex align-center ga-2"><s class="text-disabled">{{ money(5) }}</s><VChip size="x-small" color="success" variant="tonal">Gratis</VChip></span>
      </div>
    </div>
    <VDivider class="my-4" />
    <div class="d-flex justify-space-between text-high-emphasis font-weight-medium">
      <span>Total</span><span>{{ money(total) }}</span>
    </div>
  </div>
</template>
