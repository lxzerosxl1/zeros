<script setup lang="ts">
import { ref } from 'vue'
import { GIFT_WRAP_PRICE, money, useCheckout } from './useCheckout'
import PriceSummary from './PriceSummary.vue'

const emit = defineEmits<{ next: [] }>()
const { state, itemCount, applyCoupon, removeCoupon, moveToWishlist, moveToCart, remove } = useCheckout()

const showOffers = ref(true)
const couponInput = ref('')
const couponError = ref('')
const wishlistDialog = ref(false)
const giftDialog = ref(false)
const giftMessage = ref('')

function apply() {
  const r = applyCoupon(couponInput.value)
  couponError.value = r === true ? '' : r
  if (r === true) couponInput.value = ''
}
</script>

<template>
  <VRow>
    <VCol cols="12" lg="8">
      <ZAlert v-if="showOffers" color="success" variant="tonal" icon="badge-percent" closable class="mb-6" title="Ofertas disponibles" @click:close="showOffers = false">
        <div>- 10 % de descuento con el cupón <strong>ZEROS10</strong>.</div>
        <div>- 5 % de descuento en tu primera compra con el cupón <strong>BIENVENIDA</strong>.</div>
      </ZAlert>

      <h5 class="text-h5 mb-4">Mi bolsa de compras ({{ itemCount }} {{ itemCount === 1 ? 'producto' : 'productos' }})</h5>

      <div v-if="!state.cart.length" class="z-bordered rounded pa-8 text-center mb-4">
        <VIcon icon="shopping-bag" size="40" class="mb-2 text-disabled" />
        <p class="mb-0">Tu bolsa está vacía.</p>
      </div>
      <div v-else class="z-bordered rounded mb-4">
        <div v-for="(item, i) in state.cart" :key="item.id" class="z-cart-item" :class="{ 'z-cart-item--divided': i > 0 }">
          <VAvatar :color="item.color" variant="tonal" rounded="lg" size="120" class="flex-shrink-0"><VIcon :icon="item.icon" size="56" /></VAvatar>
          <div class="flex-grow-1">
            <h6 class="text-h6 mb-2 pe-8">{{ item.name }}</h6>
            <div class="d-flex align-center flex-wrap ga-2 mb-2">
              <span class="text-body-2">Vendido por: <a href="#" class="text-primary" @click.prevent>{{ item.seller }}</a></span>
              <VChip size="x-small" :color="item.inStock ? 'success' : 'error'" variant="tonal">{{ item.inStock ? 'En stock' : 'Agotado' }}</VChip>
            </div>
            <VRating :model-value="item.rating" readonly density="compact" size="20" color="warning" class="mb-3" />
            <ZTextField v-model.number="item.qty" type="number" min="1" max="10" density="compact" style="max-inline-size: 110px;" hide-details aria-label="Cantidad"
              @update:model-value="(v: unknown) => (item.qty = Math.min(10, Math.max(1, Number(v) || 1)))" />
          </div>
          <div class="d-flex flex-column align-end justify-space-between">
            <div class="text-end mt-8">
              <span class="text-primary font-weight-medium">{{ money(item.price) }}</span><s class="text-disabled text-body-2 ms-1">{{ money(item.oldPrice) }}</s>
            </div>
            <VBtn size="small" variant="outlined" @click="moveToWishlist(item)">Mover a favoritos</VBtn>
          </div>
          <VBtn icon variant="text" size="small" color="default" class="z-cart-item__remove" aria-label="Quitar de la bolsa" @click="remove(item)"><VIcon icon="x" size="18" /></VBtn>
        </div>
      </div>

      <VBtn block variant="outlined" append-icon="arrow-right" class="justify-space-between" :disabled="!state.wishlist.length" @click="wishlistDialog = true">
        Agregar productos de mis favoritos ({{ state.wishlist.length }})
      </VBtn>
    </VCol>

    <VCol cols="12" lg="4">
      <div class="z-bordered rounded">
        <div class="pa-5">
          <h6 class="text-h6 mb-4">Cupón</h6>
          <div v-if="state.coupon" class="d-flex align-center justify-space-between">
            <VChip color="success" variant="tonal" prepend-icon="tag">{{ state.coupon }}</VChip>
            <VBtn size="small" variant="text" color="error" @click="removeCoupon">Quitar</VBtn>
          </div>
          <div v-else class="d-flex ga-3 align-start">
            <ZTextField v-model="couponInput" placeholder="Código del cupón" density="compact" :error-messages="couponError" @keyup.enter="apply" @update:model-value="couponError = ''" />
            <VBtn variant="outlined" :disabled="!couponInput.trim()" @click="apply">Aplicar</VBtn>
          </div>

          <div class="z-soft-box rounded pa-4 mt-5">
            <h6 class="text-h6 mb-1">¿Es un regalo?</h6>
            <p class="text-body-2 mb-2">Envoltura y mensaje personalizado en una tarjeta, solo por {{ money(GIFT_WRAP_PRICE) }}.</p>
            <a v-if="!state.giftWrap" href="#" class="text-primary font-weight-medium" @click.prevent="giftDialog = true">Agregar envoltura</a>
            <div v-else class="d-flex align-center justify-space-between">
              <span class="text-success text-body-2 d-flex align-center ga-1"><VIcon icon="gift" size="16" />Envoltura agregada</span>
              <a href="#" class="text-error text-body-2" @click.prevent="state.giftWrap = false">Quitar</a>
            </div>
          </div>
        </div>
        <VDivider />
        <div class="pa-5"><PriceSummary show-bag /></div>
      </div>
      <VBtn block class="mt-4" :disabled="!state.cart.length" @click="emit('next')">Realizar pedido</VBtn>
    </VCol>
  </VRow>

  <ZDialog v-model="wishlistDialog" title="Mis favoritos" size="md">
    <div v-for="item in state.wishlist" :key="item.id" class="d-flex align-center ga-4 mb-4">
      <VAvatar :color="item.color" variant="tonal" rounded size="48"><VIcon :icon="item.icon" size="26" /></VAvatar>
      <div class="flex-grow-1">
        <div class="text-high-emphasis font-weight-medium">{{ item.name }}</div>
        <span class="text-primary text-body-2">{{ money(item.price) }}</span>
      </div>
      <VBtn size="small" prepend-icon="plus" @click="moveToCart(item); !state.wishlist.length && (wishlistDialog = false)">Agregar</VBtn>
    </div>
    <p v-if="!state.wishlist.length" class="mb-0">No tienes productos en favoritos.</p>
  </ZDialog>

  <ZDialog v-model="giftDialog" title="Envoltura de regalo" size="md">
    <p>Escribe un mensaje para la tarjeta (opcional).</p>
    <ZTextarea v-model="giftMessage" label="Mensaje" rows="3" counter="120" maxlength="120" />
    <template #actions="{ close }">
      <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
      <VBtn @click="state.giftWrap = true; close()">Agregar por {{ money(GIFT_WRAP_PRICE) }}</VBtn>
    </template>
  </ZDialog>
</template>
