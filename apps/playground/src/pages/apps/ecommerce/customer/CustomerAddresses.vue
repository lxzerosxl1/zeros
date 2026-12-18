<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { Address, Customer } from '@/data/customers'
import AddressDialog from '../order/AddressDialog.vue'

/** Pestaña Direcciones y pagos. */
const props = defineProps<{ customer: Customer }>()

const addresses = reactive([
  { label: 'Casa', isDefault: true, address: props.customer.address },
  { label: 'Oficina', isDefault: false, address: { line1: 'Av. Javier Prado Este 2450', line2: 'Piso 8', city: props.customer.address.city, region: props.customer.address.region, zip: props.customer.address.zip, country: props.customer.country } as Address },
])
const cards = reactive([
  { brand: 'Tarjeta de crédito', last4: '4487', expiry: '08/28', holder: props.customer.name, isDefault: true },
  { brand: 'Tarjeta de débito', last4: '2356', expiry: '11/27', holder: props.customer.name, isDefault: false },
])
const open = ref<number[]>([0])
const editing = ref<number | null>(null)
const adding = ref(false)
const blank: Address = { line1: '', line2: '', city: '', region: '', zip: '', country: props.customer.country }
const snackbar = defineModel<{ show: boolean; text: string }>('notify', { required: true })

function saveAddress(a: Address) {
  if (editing.value !== null) {
    addresses[editing.value]!.address = a
    if (editing.value === 0) props.customer.address = a
  }
  else addresses.push({ label: `Dirección ${addresses.length + 1}`, isDefault: false, address: a })
  editing.value = null
  snackbar.value = { show: true, text: 'Dirección guardada' }
}
function makeDefault<T extends { isDefault: boolean }>(list: T[], i: number) {
  list.forEach((x, j) => (x.isDefault = j === i))
}
</script>

<template>
  <ZCard title="Direcciones" class="mb-6">
    <template #append><VBtn variant="tonal" size="small" @click="adding = true">Nueva dirección</VBtn></template>
    <VExpansionPanels v-model="open" multiple variant="accordion" class="px-5 pb-5">
      <VExpansionPanel v-for="(a, i) in addresses" :key="i" :value="i" elevation="0" class="z-bordered mb-3 rounded">
        <VExpansionPanelTitle>
          <span>
            <span class="d-flex align-center ga-2 text-body-1 text-high-emphasis font-weight-medium">
              {{ a.label }} <VChip v-if="a.isDefault" size="x-small" color="success">Predeterminada</VChip>
            </span>
            <span class="text-body-2">{{ a.address.line1 }}</span>
          </span>
        </VExpansionPanelTitle>
        <VExpansionPanelText>
          <div class="d-flex flex-wrap justify-space-between ga-3">
            <p class="text-body-1 mb-0">
              {{ customer.name }}<br>{{ a.address.line1 }}<template v-if="a.address.line2">, {{ a.address.line2 }}</template><br>
              {{ a.address.city }} {{ a.address.zip }}, {{ a.address.country }}
            </p>
            <div class="d-flex align-start ga-1">
              <VBtn v-if="!a.isDefault" variant="text" size="small" @click="makeDefault(addresses, i)">Hacer predeterminada</VBtn>
              <VBtn icon variant="text" color="default" size="small" aria-label="Editar dirección" @click="editing = i"><VIcon icon="pencil" size="18" /></VBtn>
              <VBtn icon variant="text" color="default" size="small" aria-label="Eliminar dirección" :disabled="a.isDefault" @click="addresses.splice(i, 1)"><VIcon icon="trash" size="18" /></VBtn>
            </div>
          </div>
        </VExpansionPanelText>
      </VExpansionPanel>
    </VExpansionPanels>
  </ZCard>

  <ZCard title="Métodos de pago">
    <VCardText class="d-flex flex-column ga-4">
      <div v-for="(c, i) in cards" :key="c.last4" class="z-bordered rounded pa-4 d-flex flex-wrap align-center justify-space-between ga-3">
        <span class="d-flex align-center ga-3">
          <VAvatar rounded variant="tonal" color="primary"><VIcon icon="credit-card" /></VAvatar>
          <span>
            <span class="d-flex align-center ga-2 text-body-1 text-high-emphasis font-weight-medium">
              {{ c.brand }} <VChip v-if="c.isDefault" size="x-small" color="primary">Predeterminada</VChip>
            </span>
            <span class="text-body-2">•••• {{ c.last4 }} · vence {{ c.expiry }} · {{ c.holder }}</span>
          </span>
        </span>
        <div class="d-flex ga-1">
          <VBtn v-if="!c.isDefault" variant="text" size="small" @click="makeDefault(cards, i)">Hacer predeterminada</VBtn>
          <VBtn icon variant="text" color="default" size="small" aria-label="Eliminar tarjeta" :disabled="c.isDefault" @click="cards.splice(i, 1)"><VIcon icon="trash" size="18" /></VBtn>
        </div>
      </div>
    </VCardText>
  </ZCard>

  <AddressDialog
    :model-value="editing !== null || adding"
    :title="adding ? 'Nueva dirección' : 'Editar dirección'"
    :address="editing !== null ? addresses[editing]!.address : blank"
    @update:model-value="v => { if (!v) { editing = null; adding = false } }"
    @save="a => { saveAddress(a); adding = false }"
  />
</template>
