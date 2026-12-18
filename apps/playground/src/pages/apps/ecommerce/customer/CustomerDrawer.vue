<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'
import { type Customer, customers } from '@/data/customers'

/** Panel para crear o editar un cliente. */
const open = defineModel<boolean>({ required: true })
const props = defineProps<{ customer?: Customer | null }>()
const emit = defineEmits<{ saved: [c: Customer] }>()

const countries = ['Perú', 'Colombia', 'México', 'Chile', 'Argentina', 'Ecuador', 'Bolivia', 'Uruguay', 'Paraguay']
const empty = () => ({ name: '', email: '', phone: '', country: 'Perú', line1: '', line2: '', city: '', region: '', zip: '', status: 'Activo' as Customer['status'], sameBilling: true })
const draft = reactive(empty())
const form = ref()
watch(open, (v) => {
  if (!v) return
  const c = props.customer
  Object.assign(draft, c ? { ...c, ...c.address, country: c.country, sameBilling: true } : empty())
  form.value?.resetValidation()
})
const uniqueEmail = (v: string) => !customers.some(c => c.email === v && c.id !== props.customer?.id) || 'Ya existe un cliente con este correo'

async function save() {
  const { valid } = await form.value.validate()
  if (!valid) return
  const address = { line1: draft.line1, line2: draft.line2, city: draft.city, region: draft.region || draft.city, zip: draft.zip, country: draft.country }
  let c: Customer
  if (props.customer) {
    c = Object.assign(props.customer, { name: draft.name, email: draft.email, phone: draft.phone, country: draft.country, status: draft.status, address })
  }
  else {
    c = { id: Math.max(...customers.map(x => x.id)) + 1137, name: draft.name, email: draft.email, phone: draft.phone, country: draft.country, status: draft.status, address, joined: new Date().toISOString().slice(0, 10) }
    customers.unshift(c)
  }
  emit('saved', c)
  open.value = false
}
</script>

<template>
  <VNavigationDrawer v-model="open" location="end" temporary width="420">
    <div class="d-flex align-center justify-space-between pa-5 pb-3">
      <h5 class="text-h5">{{ customer ? 'Editar cliente' : 'Agregar cliente' }}</h5>
      <VBtn icon variant="text" color="default" size="small" aria-label="Cerrar" @click="open = false"><VIcon icon="x" /></VBtn>
    </div>
    <VDivider />
    <VForm ref="form" class="pa-5 d-flex flex-column ga-5" @submit.prevent="save">
      <p class="text-overline text-disabled mb-n2">Información básica</p>
      <ZTextField v-model="draft.name" label="Nombre completo" :rules="[requiredValidator]" autofocus />
      <ZTextField v-model="draft.email" label="Correo" type="email" :rules="[requiredValidator, emailValidator, uniqueEmail]" />
      <ZTextField v-model="draft.phone" label="Celular" />
      <ZSelect v-if="customer" v-model="draft.status" :items="['Activo', 'Inactivo', 'Suspendido']" label="Estado" />

      <p class="text-overline text-disabled mb-n2">Dirección de envío</p>
      <ZTextField v-model="draft.line1" label="Dirección" :rules="[requiredValidator]" />
      <ZTextField v-model="draft.line2" label="Departamento, oficina, referencia" />
      <VRow density="compact">
        <VCol cols="6"><ZTextField v-model="draft.city" label="Ciudad" :rules="[requiredValidator]" /></VCol>
        <VCol cols="6"><ZTextField v-model="draft.zip" label="Código postal" /></VCol>
      </VRow>
      <ZSelect v-model="draft.country" :items="countries" label="País" />
      <div class="d-flex align-center justify-space-between">
        <span>
          <span class="d-block text-body-1 text-high-emphasis">Usar como dirección de facturación</span>
          <span class="text-body-2">Para la facturación se usará la misma dirección.</span>
        </span>
        <ZSwitch v-model="draft.sameBilling" hide-details density="compact" aria-label="Usar como dirección de facturación" />
      </div>
      <div class="d-flex ga-3">
        <VBtn type="submit">{{ customer ? 'Guardar' : 'Agregar' }}</VBtn>
        <VBtn variant="tonal" color="error" @click="open = false">Descartar</VBtn>
      </div>
    </VForm>
  </VNavigationDrawer>
</template>
