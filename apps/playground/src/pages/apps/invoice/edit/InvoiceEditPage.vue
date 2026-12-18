<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { findInvoice, invoices } from '@/data/invoices'
import InvoiceEditor from '../InvoiceEditor.vue'

const route = useRoute()
const invoice = computed(() => findInvoice(Number(route.params.id)))
</script>

<template>
  <ZAlert v-if="!invoice" type="error" variant="tonal">
    No existe la factura #{{ route.params.id }}.
    <RouterLink :to="`/apps/invoice/edit/${invoices[0]?.id}`" class="text-primary ms-1">Editar la factura #{{ invoices[0]?.id }}</RouterLink>
  </ZAlert>
  <!-- :key fuerza un formulario nuevo al cambiar de factura -->
  <InvoiceEditor v-else :key="invoice.id" :invoice="invoice" />
</template>
