<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { findInvoice, invoices, money, statusMeta, totals } from '@/data/invoices'
import InvoiceDocument from '../InvoiceDocument.vue'
import SendInvoiceDrawer from '../SendInvoiceDrawer.vue'
import AddPaymentDrawer from '../AddPaymentDrawer.vue'

const route = useRoute()
const invoice = computed(() => findInvoice(Number(route.params.id)))
const sendOpen = ref(false)
const payOpen = ref(false)
const snackbar = ref({ show: false, text: '' })
const toast = (text: string) => (snackbar.value = { show: true, text })

function print() {
  window.print()
}
function download() {
  if (invoice.value && invoice.value.status === 'Borrador') invoice.value.status = 'Descargada'
  // El navegador permite "Guardar como PDF" desde el diálogo de impresión
  print()
}
onMounted(() => {
  if (route.query.print) setTimeout(download, 400)
})
</script>

<template>
  <ZAlert v-if="!invoice" type="error" variant="tonal">
    No existe la factura #{{ route.params.id }}.
    <RouterLink :to="`/apps/invoice/preview/${invoices[0]?.id}`" class="text-primary ms-1">Ver la factura #{{ invoices[0]?.id }}</RouterLink>
  </ZAlert>

  <VRow v-else>
    <VCol cols="12" md="9" class="z-print-area">
      <InvoiceDocument :invoice="invoice" />
    </VCol>

    <VCol cols="12" md="3" class="z-no-print">
      <VCard class="mb-6">
        <VCardText class="d-flex flex-column ga-3">
          <div class="d-flex align-center justify-space-between mb-1">
            <span>Estado</span>
            <VChip size="small" variant="tonal" :color="statusMeta[invoice.status].color" :prepend-icon="statusMeta[invoice.status].icon">{{ invoice.status }}</VChip>
          </div>
          <VBtn block prepend-icon="send" @click="sendOpen = true">Enviar factura</VBtn>
          <VBtn block variant="outlined" color="secondary" prepend-icon="download" @click="download">Descargar</VBtn>
          <VBtn block variant="outlined" color="secondary" prepend-icon="printer" @click="print">Imprimir</VBtn>
          <VBtn block variant="outlined" color="secondary" prepend-icon="pencil" :to="`/apps/invoice/edit/${invoice.id}`">Editar</VBtn>
          <VBtn block color="success" prepend-icon="circle-dollar-sign" :disabled="totals(invoice).balance <= 0" @click="payOpen = true">
            {{ totals(invoice).balance <= 0 ? 'Factura pagada' : 'Registrar pago' }}
          </VBtn>
        </VCardText>
      </VCard>

      <VCard v-if="invoice.payments.length">
        <VCardItem><VCardTitle>Pagos</VCardTitle></VCardItem>
        <VCardText>
          <div v-for="(p, i) in invoice.payments" :key="i" class="d-flex justify-space-between mb-2">
            <div>
              <div class="text-high-emphasis">{{ money(p.amount) }}</div>
              <div class="text-body-2">{{ p.method }} · {{ p.date }}</div>
            </div>
          </div>
        </VCardText>
      </VCard>
    </VCol>

    <SendInvoiceDrawer v-model="sendOpen" :invoice="invoice" @sent="invoice.status === 'Borrador' && (invoice.status = 'Enviada'); toast('Factura enviada')" />
    <AddPaymentDrawer v-model="payOpen" :invoice="invoice" @added="toast('Pago registrado')" />
  </VRow>

  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
