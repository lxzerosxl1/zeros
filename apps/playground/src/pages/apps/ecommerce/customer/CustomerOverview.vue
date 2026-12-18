<script setup lang="ts">
import { computed } from 'vue'
import { money } from '@/data/catalog'
import type { Customer } from '@/data/customers'
import { orderTotals, orders, statusColor } from '@/data/orders'

/** Pestaña Resumen: indicadores del cliente y sus pedidos. */
const props = defineProps<{ customer: Customer }>()
const mine = computed(() => orders.filter(o => o.customerId === props.customer.id).sort((a, b) => b.date.localeCompare(a.date)))
const spent = computed(() => mine.value.filter(o => o.payment === 'Pagado').reduce((a, o) => a + orderTotals(o).total, 0))
const cards = computed(() => [
  { title: 'Saldo de la cuenta', value: money(spent.value * 0.05), text: 'Crédito disponible', sub: 'Para tu próxima compra', icon: 'wallet', color: 'primary' },
  { title: 'Programa de fidelidad', value: null, chip: spent.value > 5000 ? 'Platino' : 'Oro', sub: '3 % de descuento en tu próximo pedido', icon: 'gift', color: 'success' },
  { title: 'Lista de deseos', value: '15', text: 'Productos guardados', sub: 'Recibe un aviso cuando bajen de precio', icon: 'star', color: 'warning' },
  { title: 'Cupones', value: '21', text: 'Cupones disponibles', sub: 'Úsalos en tu próxima compra', icon: 'circle-dollar-sign', color: 'info' },
])
const headers = [
  { title: 'Pedido', key: 'id' },
  { title: 'Fecha', key: 'date' },
  { title: 'Estado', key: 'status' },
  { title: 'Total', key: 'total', align: 'end' as const },
]
const rows = computed(() => mine.value.map(o => ({ ...o, total: orderTotals(o).total })))
const fmt = (iso: string) => new Date(iso).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' })
</script>

<template>
  <VRow>
    <VCol v-for="c in cards" :key="c.title" cols="12" sm="6">
      <VCard class="h-100">
        <VCardText>
          <VAvatar rounded variant="tonal" :color="c.color" size="40" class="mb-3"><VIcon :icon="c.icon" size="24" /></VAvatar>
          <h5 class="text-h5 mb-2">{{ c.title }}</h5>
          <p class="d-flex align-center ga-2 mb-1">
            <span v-if="c.value" class="text-h5" :class="`text-${c.color}`">{{ c.value }}</span>
            <VChip v-if="c.chip" size="small" :color="c.color">{{ c.chip }}</VChip>
            <span v-if="c.text" class="text-body-1">{{ c.text }}</span>
          </p>
          <p class="text-body-2 mb-0">{{ c.sub }}</p>
        </VCardText>
      </VCard>
    </VCol>
    <VCol cols="12">
      <ZCard title="Pedidos realizados">
        <VDataTable :headers="headers" :items="rows" item-value="id" :items-per-page="5" class="text-no-wrap">
          <template #[`item.id`]="{ item }"><RouterLink :to="`/apps/ecommerce/order/details/${item.id}`" class="font-weight-medium">#{{ item.id }}</RouterLink></template>
          <template #[`item.date`]="{ item }">{{ fmt(item.date) }}</template>
          <template #[`item.status`]="{ item }"><VChip size="small" :color="statusColor[item.status]">{{ item.status }}</VChip></template>
          <template #[`item.total`]="{ item }">{{ money(item.total) }}</template>
          <template #no-data>Este cliente aún no tiene pedidos.</template>
        </VDataTable>
      </ZCard>
    </VCol>
  </VRow>
</template>
