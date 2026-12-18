<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { requiredValidator } from '@zeros/ui'
import {
  type Invoice, type InvoiceItem, clients, company, invoices, itemPrice, money, nextInvoiceId, services, totals,
} from '@/data/invoices'
import SendInvoiceDrawer from './SendInvoiceDrawer.vue'

/** Formulario de factura, compartido por "Agregar" y "Editar". */
const props = defineProps<{ invoice?: Invoice }>()
const router = useRouter()

const today = new Date()
const plus = (d: number) => new Date(today.getTime() + d * 864e5).toISOString().slice(0, 10)
const newItem = (): InvoiceItem => ({ service: services[0]!.name, description: '', cost: services[0]!.cost, hours: 1, discount: 0 })

// Se trabaja sobre una copia; se guarda recién al presionar "Guardar"
const draft = ref<Invoice>(props.invoice
  ? JSON.parse(JSON.stringify(props.invoice))
  : {
      id: nextInvoiceId(), issuedDate: plus(0), dueDate: plus(30), clientId: 0, items: [newItem()], taxRate: 18,
      salesperson: 'Pablo Herrera', thanksNote: '¡Gracias por tu confianza!', note: '', paymentMethod: 'Transferencia bancaria', status: 'Borrador', payments: [],
    })
const form = ref()
const client = computed(() => clients.find(c => c.id === draft.value.clientId))
const t = computed(() => totals(draft.value))
const options = ref({ terms: true, notes: false, stub: false })
const sendOpen = ref(false)
const snackbar = ref({ show: false, text: '' })
const methods = ['Transferencia bancaria', 'Tarjeta', 'Efectivo', 'Billetera digital', 'Cheque']

const dueRule = (v: string) => !v || v >= draft.value.issuedDate || 'Debe ser posterior a la emisión'
const positive = (v: number) => Number(v) > 0 || 'Mayor a 0'

function pickService(item: InvoiceItem, name: string) {
  item.service = name
  item.cost = services.find(s => s.name === name)?.cost ?? item.cost
}
function removeItem(i: number) {
  draft.value.items.splice(i, 1)
}

async function save(): Promise<Invoice | null> {
  const { valid } = await form.value.validate()
  if (!valid || !draft.value.items.length) {
    snackbar.value = { show: true, text: draft.value.items.length ? 'Revisa los campos marcados' : 'Agrega al menos un servicio' }
    return null
  }
  const data = JSON.parse(JSON.stringify(draft.value)) as Invoice
  data.items.forEach(i => { i.cost = Number(i.cost); i.hours = Number(i.hours); i.discount = Number(i.discount) })
  const i = invoices.findIndex(x => x.id === data.id)
  if (i >= 0) invoices[i] = data
  else invoices.unshift(data)
  return invoices.find(x => x.id === data.id)!
}
async function saveAndPreview() {
  const inv = await save()
  if (inv) router.push(`/apps/invoice/preview/${inv.id}`)
}
async function saveOnly() {
  const inv = await save()
  if (inv) snackbar.value = { show: true, text: `Factura #${inv.id} guardada` }
}
const saved = ref<Invoice | null>(null)
async function openSend() {
  saved.value = await save()
  if (saved.value) sendOpen.value = true
}
</script>

<template>
  <VRow>
    <VCol cols="12" md="9">
      <VForm ref="form" @submit.prevent="saveOnly">
        <VCard>
          <VCardText>
            <!-- Encabezado -->
            <div class="z-invoice__header z-soft-box rounded pa-6">
              <div>
                <ZLogo class="mb-4" />
                <p v-for="l in company.address" :key="l" class="mb-0">{{ l }}</p>
                <p class="mb-0">{{ company.phones }}</p>
              </div>
              <div class="z-invoice__meta">
                <div><span class="text-h5">Factura</span><ZTextField :model-value="`#${draft.id}`" density="compact" readonly aria-label="Número de factura" /></div>
                <div><span>Fecha de emisión:</span><ZTextField v-model="draft.issuedDate" type="date" density="compact" :rules="[requiredValidator]" aria-label="Fecha de emisión" /></div>
                <div><span>Fecha de vencimiento:</span><ZTextField v-model="draft.dueDate" type="date" density="compact" :rules="[requiredValidator, dueRule]" aria-label="Fecha de vencimiento" /></div>
              </div>
            </div>

            <!-- Cliente y pago -->
            <VRow class="my-4">
              <VCol cols="12" sm="6">
                <h6 class="text-h6 mb-3">Facturar a:</h6>
                <ZSelect :model-value="draft.clientId || null" :items="clients" @update:model-value="(v: number) => (draft.clientId = v)" item-title="name" item-value="id" placeholder="Elige un cliente" density="compact"
                  :rules="[(v: number) => !!v || 'Elige un cliente']" style="max-inline-size: 260px;" class="mb-3" />
                <template v-if="client">
                  <p class="mb-1">{{ client.company }}</p>
                  <p class="mb-1">{{ client.address }}, {{ client.country }}</p>
                  <p class="mb-1">{{ client.contact }}</p>
                  <p class="mb-0">{{ client.email }}</p>
                </template>
              </VCol>
              <VCol cols="12" sm="6">
                <h6 class="text-h6 mb-3">Datos de pago:</h6>
                <table class="z-invoice__kv">
                  <tbody>
                    <tr><td>Total a pagar:</td><td class="text-high-emphasis font-weight-medium">{{ money(t.balance) }}</td></tr>
                    <tr><td>Banco:</td><td>{{ company.bank.name }}</td></tr>
                    <tr><td>País:</td><td>{{ company.bank.country }}</td></tr>
                    <tr><td>IBAN:</td><td>{{ company.bank.iban }}</td></tr>
                    <tr><td>Código SWIFT:</td><td>{{ company.bank.swift }}</td></tr>
                  </tbody>
                </table>
              </VCol>
            </VRow>
            <VDivider class="mb-6" />

            <!-- Servicios -->
            <div class="z-invoice__item-head d-none d-md-flex">
              <span style="flex: 6">Servicio</span><span style="flex: 2">Costo/hora</span><span style="flex: 2">Horas</span><span style="flex: 2">Precio</span>
            </div>
            <div v-for="(item, i) in draft.items" :key="i" class="z-invoice__item z-bordered rounded mb-4">
              <VRow class="flex-grow-1 pa-4" density="compact">
                <VCol cols="12" md="6">
                  <ZSelect :model-value="item.service" :items="services.map(s => s.name)" label="Servicio" density="compact" class="mb-3" @update:model-value="(v: string) => pickService(item, v)" />
                  <ZTextarea v-model="item.description" label="Descripción" rows="2" density="compact" />
                </VCol>
                <VCol cols="4" md="2"><ZTextField v-model.number="item.cost" label="Costo" type="number" prefix="$" density="compact" :rules="[positive]" /></VCol>
                <VCol cols="4" md="2"><ZTextField v-model.number="item.hours" label="Horas" type="number" density="compact" :rules="[positive]" /></VCol>
                <VCol cols="4" md="2" class="pt-md-3">
                  <div class="text-high-emphasis font-weight-medium mt-2">{{ money(itemPrice(item)) }}</div>
                  <ZTextField v-model.number="item.discount" label="Desc." type="number" suffix="%" density="compact" min="0" max="100" class="mt-3" />
                </VCol>
              </VRow>
              <div class="z-invoice__item-actions">
                <VBtn icon variant="text" size="small" color="default" aria-label="Quitar servicio" @click="removeItem(i)"><VIcon icon="x" size="18" /></VBtn>
              </div>
            </div>
            <VBtn size="small" prepend-icon="plus" @click="draft.items.push(newItem())">Agregar servicio</VBtn>
            <VDivider class="my-6" />

            <!-- Vendedor y totales -->
            <div class="d-flex flex-wrap justify-space-between ga-6">
              <div style="min-inline-size: 260px;">
                <div class="d-flex align-center ga-3 mb-3">
                  <span class="text-high-emphasis font-weight-medium">Vendedor:</span>
                  <ZTextField v-model="draft.salesperson" density="compact" aria-label="Vendedor" />
                </div>
                <ZTextField v-model="draft.thanksNote" density="compact" aria-label="Mensaje de agradecimiento" />
              </div>
              <table class="z-invoice__kv z-invoice__totals">
                <tbody>
                  <tr><td>Subtotal:</td><td>{{ money(t.subtotal) }}</td></tr>
                  <tr><td>Descuento:</td><td>−{{ money(t.discount) }}</td></tr>
                  <tr><td>IGV ({{ draft.taxRate }} %):</td><td>{{ money(t.tax) }}</td></tr>
                  <tr class="z-invoice__total"><td>Total:</td><td>{{ money(t.total) }}</td></tr>
                </tbody>
              </table>
            </div>
            <VDivider class="my-6" />
            <h6 class="text-h6 mb-2">Nota:</h6>
            <ZTextarea v-model="draft.note" placeholder="Escribe una nota para el cliente…" rows="2" />
          </VCardText>
        </VCard>
      </VForm>
    </VCol>

    <!-- Acciones -->
    <VCol cols="12" md="3">
      <VCard class="mb-6">
        <VCardText class="d-flex flex-column ga-3">
          <VBtn block prepend-icon="send" @click="openSend">Enviar factura</VBtn>
          <VBtn block variant="outlined" color="secondary" @click="saveAndPreview">Vista previa</VBtn>
          <VBtn block variant="outlined" color="secondary" @click="saveOnly">Guardar</VBtn>
        </VCardText>
      </VCard>
      <ZSelect v-model="draft.paymentMethod" :items="methods" label="Aceptar pago por" class="mb-4" />
      <div class="d-flex flex-column">
        <ZSwitch v-model="options.terms" label="Condiciones de pago" hide-details />
        <ZSwitch v-model="options.notes" label="Notas para el cliente" hide-details />
        <ZSwitch v-model="options.stub" label="Comprobante de pago" hide-details />
      </div>
    </VCol>
  </VRow>

  <SendInvoiceDrawer v-if="saved" v-model="sendOpen" :invoice="saved" @sent="saved.status === 'Borrador' && (saved.status = 'Enviada'); snackbar = { show: true, text: 'Factura enviada' }" />
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
