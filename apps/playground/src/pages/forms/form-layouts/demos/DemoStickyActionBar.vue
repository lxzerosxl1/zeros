<script setup lang="ts">
import { ref } from 'vue'
import { requiredValidator } from '@zeros/ui'

const formRef = ref()
const placed = ref(false)
const data = ref({
  fullName: '', email: '', phone: '', altPhone: '', address: '', zip: '', reference: '', city: '', state: null as string | null,
  isDefault: false, addressType: 'home', delivery: 'standard', promo: '', payment: 'card',
  card: { number: '', name: '', exp: '', cvv: '' },
})
const states = ['Lima', 'Arequipa', 'Cusco', 'La Libertad', 'Piura', 'Junín']
const deliveries = [
  { value: 'standard', title: 'Estándar', desc: 'Entrega en 3 a 5 días.', icon: 'truck', price: 'Gratis' },
  { value: 'express', title: 'Exprés', desc: 'Entrega en 2 días.', icon: 'rocket', price: '$10' },
  { value: 'overnight', title: 'Al día siguiente', desc: 'Entrega en 1 día.', icon: 'crown', price: '$15' },
]
const promos = [
  { code: 'LLEVATODO', desc: '15 % de descuento en pedidos mayores a $20.' },
  { code: 'FIESTAS10', desc: '10 % de descuento en todos los pedidos.' },
  { code: 'SORPRESA', desc: 'Un descuento sorpresa entre 10 % y 50 %.' },
]

async function placeOrder() {
  const { valid } = await formRef.value.validate()
  placed.value = valid
}
</script>

<template>
  <VForm ref="formRef" @submit.prevent="placeOrder">
    <!-- Barra de acciones fija: queda visible al desplazarte por el formulario -->
    <div class="z-sticky-bar">
      <span class="text-h6">Barra de acciones fija</span>
      <div class="d-flex ga-3">
        <VBtn color="secondary" variant="tonal" @click="placed = false">Volver</VBtn>
        <VBtn type="submit">Realizar pedido</VBtn>
      </div>
    </div>

    <VRow justify="center" class="pt-6">
      <VCol cols="12" lg="8">
        <ZAlert v-if="placed" color="success" variant="tonal" closable class="mb-6" @click:close="placed = false">¡Pedido realizado! (demostración)</ZAlert>

        <h6 class="text-h6 mb-4">1. Dirección de entrega</h6>
        <VRow>
          <VCol cols="12" md="6"><ZTextField v-model="data.fullName" label="Nombre completo" :rules="[requiredValidator]" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="data.email" label="Correo" type="email" suffix="@correo.com" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="data.phone" label="Celular" type="tel" :rules="[requiredValidator]" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="data.altPhone" label="Celular alternativo" type="tel" /></VCol>
          <VCol cols="12"><ZTextarea v-model="data.address" label="Dirección" rows="2" :rules="[requiredValidator]" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="data.zip" label="Código postal" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="data.reference" label="Referencia" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="data.city" label="Ciudad" :rules="[requiredValidator]" /></VCol>
          <VCol cols="12" md="6"><ZSelect v-model="data.state" :items="states" label="Región" :rules="[requiredValidator]" /></VCol>
          <VCol cols="12"><ZCheckbox v-model="data.isDefault" label="Usar como dirección de entrega predeterminada" hide-details /></VCol>
          <VCol cols="12">
            <ZRadioGroup v-model="data.addressType" label="Tipo de dirección" inline>
              <ZRadio value="home" label="Casa (entrega todo el día)" />
              <ZRadio value="office" label="Oficina (entrega de 10 a. m. a 5 p. m.)" />
            </ZRadioGroup>
          </VCol>
        </VRow>

        <VDivider class="my-6" />
        <h6 class="text-h6 mb-4">2. Tipo de entrega</h6>
        <ZCustomRadios v-model="data.delivery" :items="deliveries" :grid="{ cols: 12, sm: 4 }" layout="icon" class="z-plan-choices">
          <template #content="{ item }">
            <VChip size="x-small" variant="tonal" :color="item.value === 'standard' ? 'success' : 'secondary'" class="z-choice-badge">
              {{ deliveries.find(d => d.value === item.value)!.price }}
            </VChip>
            <VIcon :icon="item.icon!" size="28" class="z-choice__icon" />
            <span class="z-choice__title">{{ item.title }}</span>
            <span class="z-choice__desc text-center">{{ item.desc }}</span>
          </template>
        </ZCustomRadios>

        <VDivider class="my-6" />
        <h6 class="text-h6 mb-4">3. Código de promoción</h6>
        <div class="d-flex ga-3 align-start mb-4">
          <ZTextField v-model="data.promo" placeholder="Ingresa tu código" @update:model-value="(v: string) => (data.promo = v.toUpperCase())" />
          <VBtn variant="outlined" :disabled="!data.promo">Aplicar</VBtn>
        </div>
        <p class="text-body-2 mb-2">O usa uno de estos:</p>
        <div class="z-bordered rounded">
          <div v-for="(p, i) in promos" :key="p.code" class="d-flex align-center justify-space-between ga-4 pa-4" :class="{ 'z-cart-item--divided': i > 0 }">
            <div>
              <VChip size="small" color="primary" variant="tonal" label class="mb-1">{{ p.code }}</VChip>
              <div class="text-body-2">{{ p.desc }}</div>
            </div>
            <VBtn size="small" variant="outlined" @click="data.promo = p.code">Aplicar</VBtn>
          </div>
        </div>

        <VDivider class="my-6" />
        <h6 class="text-h6 mb-4">4. Método de pago</h6>
        <ZRadioGroup v-model="data.payment" inline class="mb-4">
          <ZRadio value="card" label="Tarjeta de crédito o débito" />
          <ZRadio value="cash" label="Contra entrega" />
        </ZRadioGroup>
        <VRow v-if="data.payment === 'card'">
          <VCol cols="12"><ZTextField v-model="data.card.number" label="Número de tarjeta" prepend-inner-icon="credit-card" :rules="[requiredValidator]" /></VCol>
          <VCol cols="12" md="6"><ZTextField v-model="data.card.name" label="Nombre en la tarjeta" :rules="[requiredValidator]" /></VCol>
          <VCol cols="6" md="3"><ZTextField v-model="data.card.exp" label="Vence" placeholder="MM/AA" :rules="[requiredValidator]" /></VCol>
          <VCol cols="6" md="3"><ZTextField v-model="data.card.cvv" label="CVV" type="password" :rules="[requiredValidator]" /></VCol>
        </VRow>
        <p v-else class="mb-0">Pagarás en efectivo o con tarjeta al recibir el pedido.</p>
      </VCol>
    </VRow>
  </VForm>
</template>
