<script setup lang="ts">
import { ref } from 'vue'
import { requiredValidator } from '@zeros/ui'
import { type Address, deliveries, money, useCheckout } from './useCheckout'
import PriceSummary from './PriceSummary.vue'

const emit = defineEmits<{ next: [] }>()
const { state, deliveryDate } = useCheckout()

const tagColor = { Casa: 'primary', Oficina: 'success', Otro: 'info' } as const

// Agregar / editar dirección
const dialog = ref(false)
const formRef = ref()
const editing = ref<Address | null>(null)
const empty = (): Omit<Address, 'id'> => ({ name: '', tag: 'Casa', street: '', city: '', phone: '' })
const form = ref(empty())

function openDialog(a: Address | null) {
  editing.value = a
  form.value = a ? { name: a.name, tag: a.tag, street: a.street, city: a.city, phone: a.phone } : empty()
  dialog.value = true
}
async function save() {
  const { valid } = await formRef.value.validate()
  if (!valid) return
  if (editing.value) Object.assign(editing.value, form.value)
  else {
    const id = Math.max(0, ...state.addresses.map(a => a.id)) + 1
    state.addresses.push({ id, ...form.value })
    state.addressId = id
  }
  dialog.value = false
}
function removeAddress(a: Address) {
  state.addresses = state.addresses.filter(x => x.id !== a.id)
  if (state.addressId === a.id) state.addressId = state.addresses[0]?.id ?? 0
}
</script>

<template>
  <VRow>
    <VCol cols="12" lg="8">
      <h6 class="text-h6 mb-4">Elige tu dirección de entrega</h6>
      <VRadioGroup v-model="state.addressId" hide-details class="z-choice-group mb-4">
        <VRow>
          <VCol v-for="a in state.addresses" :key="a.id" cols="12" md="6">
            <label class="z-choice z-choice--default h-100" :class="{ 'is-active': state.addressId === a.id }">
              <VRadio :value="a.id" class="z-choice__control" />
              <div class="z-choice__body w-100">
                <div class="d-flex justify-space-between align-center mb-2">
                  <span class="z-choice__title">{{ a.name }}</span>
                  <VChip size="x-small" variant="tonal" :color="tagColor[a.tag]">{{ a.tag }}</VChip>
                </div>
                <span class="z-choice__desc">{{ a.street }}, {{ a.city }}</span>
                <span class="z-choice__desc">Celular: {{ a.phone }}</span>
                <span class="z-choice__desc">Pago en efectivo o tarjeta al recibir</span>
                <VDivider class="my-3" />
                <div class="d-flex ga-4">
                  <a href="#" class="text-primary" @click.prevent="openDialog(a)">Editar</a>
                  <a href="#" class="text-primary" @click.prevent="removeAddress(a)">Eliminar</a>
                </div>
              </div>
            </label>
          </VCol>
        </VRow>
      </VRadioGroup>
      <VBtn variant="outlined" size="small" prepend-icon="plus" class="mb-8" @click="openDialog(null)">Agregar dirección</VBtn>

      <h6 class="text-h6 mb-4">Elige la velocidad de entrega</h6>
      <ZCustomRadios v-model="state.delivery" :items="deliveries.map(d => ({ value: d.value, title: d.title, desc: d.desc, icon: d.icon }))" :grid="{ cols: 12, sm: 4 }" layout="icon" class="z-plan-choices">
        <template #content="{ item }">
          <VChip size="x-small" variant="tonal" :color="deliveries.find(d => d.value === item.value)!.price ? 'secondary' : 'success'" class="z-choice-badge">
            {{ deliveries.find(d => d.value === item.value)!.price ? money(deliveries.find(d => d.value === item.value)!.price) : 'Gratis' }}
          </VChip>
          <VIcon :icon="item.icon!" size="28" class="z-choice__icon" />
          <span class="z-choice__title">{{ item.title }}</span>
          <span class="z-choice__desc text-center">{{ item.desc }}</span>
        </template>
      </ZCustomRadios>
    </VCol>

    <VCol cols="12" lg="4">
      <div class="z-bordered rounded">
        <div class="pa-5">
          <h6 class="text-h6 mb-4">Fecha estimada de entrega</h6>
          <div v-for="item in state.cart" :key="item.id" class="d-flex align-center ga-3 mb-4">
            <VAvatar :color="item.color" variant="tonal" rounded size="44"><VIcon :icon="item.icon" size="24" /></VAvatar>
            <div>
              <div class="text-body-2">{{ item.name }}</div>
              <div class="text-high-emphasis font-weight-medium text-body-2">{{ deliveryDate(deliveries.find(d => d.value === state.delivery)!.days) }}</div>
            </div>
          </div>
        </div>
        <VDivider />
        <div class="pa-5"><PriceSummary /></div>
      </div>
      <VBtn block class="mt-4" :disabled="!state.addressId" @click="emit('next')">Continuar al pago</VBtn>
    </VCol>
  </VRow>

  <ZDialog v-model="dialog" :title="editing ? 'Editar dirección' : 'Agregar dirección'" size="md">
    <VForm ref="formRef" @submit.prevent="save">
      <VRow>
        <VCol cols="12" sm="8"><ZTextField v-model="form.name" label="Nombre de quien recibe" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12" sm="4"><ZSelect v-model="form.tag" :items="['Casa', 'Oficina', 'Otro']" label="Tipo" /></VCol>
        <VCol cols="12"><ZTextField v-model="form.street" label="Dirección" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="form.city" label="Ciudad y código postal" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="form.phone" label="Celular" :rules="[requiredValidator]" /></VCol>
      </VRow>
    </VForm>
    <template #actions="{ close }">
      <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
      <VBtn @click="save">Guardar</VBtn>
    </template>
  </ZDialog>
</template>
