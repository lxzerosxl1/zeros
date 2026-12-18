<script setup lang="ts">
import { ref } from 'vue'
import { requiredValidator } from '@zeros/ui'
import { money, useCheckout } from './useCheckout'
import PriceSummary from './PriceSummary.vue'

const emit = defineEmits<{ next: []; back: [step: number] }>()
const { state, total, address, placeOrder } = useCheckout()

const showOffers = ref(true)
const formRef = ref()
const loading = ref(false)
const card = ref({ number: '', name: '', exp: '', cvv: '', save: true })
const gift = ref({ code: '', pin: '' })

const cardRule = (v: string) => /^\d{13,19}$/.test(v.replace(/\s/g, '')) || 'Número de tarjeta no válido'
const expRule = (v: string) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(v) || 'Usa el formato MM/AA'
const cvvRule = (v: string) => /^\d{3,4}$/.test(v) || 'CVV no válido'
const giftRule = (v: string) => /^[A-Z0-9-]{8,}$/i.test(v) || 'Código no válido'

async function pay() {
  const { valid } = await formRef.value.validate()
  if (!valid) return
  loading.value = true
  await new Promise(r => setTimeout(r, 900)) // simula el cobro
  loading.value = false
  placeOrder()
  emit('next')
}
</script>

<template>
  <VRow>
    <VCol cols="12" lg="8">
      <ZAlert v-if="showOffers" color="success" variant="tonal" icon="badge-percent" closable class="mb-6" title="Ofertas disponibles" @click:close="showOffers = false">
        <div>- Hasta 6 cuotas sin intereses pagando con tarjeta de crédito.</div>
        <div>- Envío gratis en compras mayores a $500.</div>
      </ZAlert>

      <VTabs v-model="state.payment" class="z-tabs-pill mb-6">
        <VTab value="card">Tarjeta</VTab>
        <VTab value="cash">Contra entrega</VTab>
        <VTab value="gift">Tarjeta de regalo</VTab>
      </VTabs>

      <VForm ref="formRef" @submit.prevent="pay">
        <VWindow v-model="state.payment" :touch="false" class="z-window-visible">
          <VWindowItem value="card">
            <VRow v-if="state.payment === 'card'">
              <VCol cols="12" md="9"><ZTextField v-model="card.number" label="Número de tarjeta" placeholder="1234 5678 9012 3456" prepend-inner-icon="credit-card" autocomplete="cc-number" :rules="[requiredValidator, cardRule]" /></VCol>
              <VCol cols="12" md="5"><ZTextField v-model="card.name" label="Nombre en la tarjeta" autocomplete="cc-name" :rules="[requiredValidator]" /></VCol>
              <VCol cols="6" md="2"><ZTextField v-model="card.exp" label="Vence" placeholder="MM/AA" autocomplete="cc-exp" :rules="[requiredValidator, expRule]" /></VCol>
              <VCol cols="6" md="2">
                <ZTextField v-model="card.cvv" label="CVV" type="password" autocomplete="cc-csc" :rules="[requiredValidator, cvvRule]">
                  <template #append-inner>
                    <VIcon icon="info" size="18" class="text-disabled" />
                    <VTooltip activator="parent">Los 3 o 4 dígitos al reverso de la tarjeta</VTooltip>
                  </template>
                </ZTextField>
              </VCol>
              <VCol cols="12"><ZSwitch v-model="card.save" label="¿Guardar la tarjeta para futuros pagos?" /></VCol>
            </VRow>
          </VWindowItem>
          <VWindowItem value="cash">
            <p class="mb-2">Paga en efectivo o con tarjeta cuando recibas tu pedido.</p>
            <p class="text-body-2 mb-0">Ten el monto exacto a la mano: <strong class="text-high-emphasis">{{ money(total) }}</strong>.</p>
          </VWindowItem>
          <VWindowItem value="gift">
            <VRow v-if="state.payment === 'gift'">
              <VCol cols="12" md="8"><ZTextField v-model="gift.code" label="Código de la tarjeta de regalo" placeholder="ZEROS-XXXX-XXXX" :rules="[requiredValidator, giftRule]" /></VCol>
              <VCol cols="12" md="4"><ZTextField v-model="gift.pin" label="PIN" type="password" :rules="[requiredValidator]" /></VCol>
            </VRow>
          </VWindowItem>
        </VWindow>

        <VBtn type="submit" class="mt-6" :loading="loading">Pagar {{ money(total) }}</VBtn>
      </VForm>
    </VCol>

    <VCol cols="12" lg="4">
      <div class="z-bordered rounded">
        <div class="pa-5"><PriceSummary /></div>
        <VDivider />
        <div v-if="address" class="pa-5">
          <div class="d-flex justify-space-between align-center mb-2">
            <h6 class="text-h6">Entregar en:</h6>
            <VChip size="x-small" variant="tonal" color="primary">{{ address.tag }}</VChip>
          </div>
          <div class="text-high-emphasis font-weight-medium">{{ address.name }}</div>
          <p class="text-body-2 mb-1">{{ address.street }}, {{ address.city }}</p>
          <p class="text-body-2 mb-3">Celular: {{ address.phone }}</p>
          <a href="#" class="text-primary text-body-2" @click.prevent="emit('back', 1)">Cambiar dirección</a>
        </div>
      </div>
    </VCol>
  </VRow>
</template>
