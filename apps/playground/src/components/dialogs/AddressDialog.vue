<script setup lang="ts">
import { ref, watch } from 'vue'
import { requiredValidator } from '@zeros/ui'

/** Agregar (o editar) una dirección de facturación / envío, con tipo Casa u Oficina. */
export interface AddressData {
  type: 'home' | 'office'
  firstName: string
  lastName: string
  country: string | null
  line1: string
  line2: string
  city: string
  region: string
  zip: string
  isDefault: boolean
}

const open = defineModel<boolean>({ required: true })
const props = defineProps<{ address?: AddressData }>()
const emit = defineEmits<{ save: [a: AddressData] }>()

const empty = (): AddressData => ({ type: 'home', firstName: '', lastName: '', country: null, line1: '', line2: '', city: '', region: '', zip: '', isDefault: false })
const draft = ref<AddressData>(empty())
const form = ref()
watch(open, v => { if (v) { draft.value = props.address ? { ...props.address } : empty(); form.value?.resetValidation() } })

const types = [
  { value: 'home', title: 'Casa', icon: 'house', desc: 'Entregas de 7 a. m. a 9 p. m.' },
  { value: 'office', title: 'Oficina', icon: 'building', desc: 'Entregas de 10 a. m. a 6 p. m.' },
]
const countries = ['Argentina', 'Bolivia', 'Chile', 'Colombia', 'Ecuador', 'México', 'Paraguay', 'Perú', 'Uruguay']
const zipRule = (v: string) => !v || /^[A-Za-z0-9 -]{3,10}$/.test(v) || 'Código postal no válido'

async function submit() {
  const { valid } = await form.value.validate()
  if (!valid) return
  emit('save', { ...draft.value })
  open.value = false
}
</script>

<template>
  <ZDialog v-model="open" size="md" centered :title="address ? 'Editar dirección' : 'Agregar dirección'" subtitle="La usaremos para tus próximas facturas y envíos">
    <VForm ref="form" @submit.prevent="submit">
      <ZCustomRadios v-model="draft.type" :items="types" layout="default" :grid="{ cols: 12, sm: 6 }" class="mb-6">
        <template #content="{ item }">
          <div>
            <div class="d-flex align-center ga-2 text-high-emphasis font-weight-medium">
              <VIcon :icon="item.icon" size="18" />{{ item.title }}
            </div>
            <div class="text-body-2 mt-1">{{ item.desc }}</div>
          </div>
        </template>
      </ZCustomRadios>
      <VRow>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.firstName" label="Nombres" autocomplete="given-name" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.lastName" label="Apellidos" autocomplete="family-name" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12"><ZSelect v-model="draft.country" label="País" :items="countries" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12"><ZTextField v-model="draft.line1" label="Dirección" placeholder="Av. Principal 123" autocomplete="address-line1" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12"><ZTextField v-model="draft.line2" label="Departamento, piso u oficina (opcional)" autocomplete="address-line2" /></VCol>
        <VCol cols="12"><ZTextField v-model="draft.city" label="Referencia y ciudad" autocomplete="address-level2" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.region" label="Región o provincia" autocomplete="address-level1" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.zip" label="Código postal" autocomplete="postal-code" :rules="[zipRule]" /></VCol>
        <VCol cols="12"><ZSwitch v-model="draft.isDefault" label="Usar como dirección de envío predeterminada" hide-details /></VCol>
      </VRow>
    </VForm>
    <template #actions="{ close }">
      <VBtn @click="submit">Guardar</VBtn>
      <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
    </template>
  </ZDialog>
</template>
