<script setup lang="ts">
import { computed } from 'vue'
import { type Invoice, clientOf, company, fmtDate, itemPrice, money, totals } from '@/data/invoices'

/** Factura en modo lectura (vista previa e impresión). */
const props = defineProps<{ invoice: Invoice }>()
const client = computed(() => clientOf(props.invoice))
const t = computed(() => totals(props.invoice))
</script>

<template>
  <VCard class="z-invoice">
    <!-- Encabezado -->
    <VCardText>
      <div class="z-invoice__header">
        <div>
          <ZLogo class="mb-4" />
          <p v-for="l in company.address" :key="l" class="mb-0">{{ l }}</p>
          <p class="mb-0">{{ company.phones }}</p>
        </div>
        <div>
          <h5 class="text-h5 mb-4">Factura #{{ invoice.id }}</h5>
          <p class="mb-1"><span class="me-2">Fecha de emisión:</span><span class="text-high-emphasis font-weight-medium">{{ fmtDate(invoice.issuedDate) }}</span></p>
          <p class="mb-0"><span class="me-2">Fecha de vencimiento:</span><span class="text-high-emphasis font-weight-medium">{{ fmtDate(invoice.dueDate) }}</span></p>
        </div>
      </div>
    </VCardText>

    <!-- Cliente y datos de pago -->
    <VCardText class="d-flex flex-wrap justify-space-between ga-6 py-6">
      <div>
        <h6 class="text-h6 mb-3">Facturar a:</h6>
        <p class="mb-1">{{ client.name }}</p>
        <p class="mb-1">{{ client.company }}</p>
        <p class="mb-1">{{ client.address }}, {{ client.country }}</p>
        <p class="mb-1">{{ client.contact }}</p>
        <p class="mb-0">{{ client.email }}</p>
      </div>
      <div>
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
      </div>
    </VCardText>

    <!-- Detalle -->
    <VTable class="text-no-wrap z-invoice__items">
      <thead>
        <tr><th>Servicio</th><th>Descripción</th><th class="text-end">Costo/hora</th><th class="text-end">Horas</th><th class="text-end">Precio</th></tr>
      </thead>
      <tbody>
        <tr v-for="(i, n) in invoice.items" :key="n">
          <td class="text-high-emphasis">{{ i.service }}</td>
          <td class="text-wrap">{{ i.description }}<span v-if="i.discount" class="text-success"> (−{{ i.discount }} %)</span></td>
          <td class="text-end">{{ money(i.cost) }}</td>
          <td class="text-end">{{ i.hours }}</td>
          <td class="text-end">{{ money(itemPrice(i)) }}</td>
        </tr>
      </tbody>
    </VTable>

    <!-- Totales -->
    <VCardText class="d-flex flex-wrap justify-space-between ga-6 py-6">
      <div>
        <p class="mb-1"><span class="text-high-emphasis font-weight-medium me-1">Vendedor:</span>{{ invoice.salesperson }}</p>
        <p class="mb-0">{{ invoice.thanksNote }}</p>
      </div>
      <table class="z-invoice__kv z-invoice__totals">
        <tbody>
          <tr><td>Subtotal:</td><td>{{ money(t.subtotal) }}</td></tr>
          <tr><td>Descuento:</td><td>−{{ money(t.discount) }}</td></tr>
          <tr><td>IGV ({{ invoice.taxRate }} %):</td><td>{{ money(t.tax) }}</td></tr>
          <tr class="z-invoice__total"><td>Total:</td><td>{{ money(t.total) }}</td></tr>
          <tr v-if="t.paid"><td>Pagado:</td><td class="text-success">−{{ money(t.paid) }}</td></tr>
        </tbody>
      </table>
    </VCardText>

    <VDivider />
    <VCardText>
      <p class="mb-0"><span class="text-high-emphasis font-weight-medium me-1">Nota:</span>{{ invoice.note }}</p>
    </VCardText>
  </VCard>
</template>
