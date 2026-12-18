<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { money } from '@/data/catalog'
import { customerOf, initials } from '@/data/customers'
import { type Order, orderTotals, orders, paymentColor, statusColor } from '@/data/orders'

const router = useRouter()

const stats = computed(() => [
  { title: 'Pago pendiente', value: orders.filter(o => o.payment === 'Pendiente').length, icon: 'calendar' },
  { title: 'Completados', value: orders.filter(o => o.status === 'Entregado' && o.payment === 'Pagado').length, icon: 'check-check' },
  { title: 'Reembolsados', value: orders.filter(o => o.payment === 'Cancelado').length, icon: 'wallet' },
  { title: 'Fallidos', value: orders.filter(o => o.payment === 'Fallido').length, icon: 'circle-exclamation-point' },
])

const search = ref('')
const selected = ref<number[]>([])
const rows = computed(() => {
  const q = search.value.trim().toLowerCase()
  return orders
    .map(o => ({ ...o, customer: customerOf(o.customerId)!, total: orderTotals(o).total }))
    .filter(o => !q || [`#${o.id}`, o.customer.name, o.customer.email, o.payment, o.status].some(t => t.toLowerCase().includes(q)))
})
const headers = [
  { title: 'Pedido', key: 'id' },
  { title: 'Fecha', key: 'date' },
  { title: 'Cliente', key: 'customer', sortable: false },
  { title: 'Total', key: 'total' },
  { title: 'Pago', key: 'payment' },
  { title: 'Estado', key: 'status' },
  { title: 'Método', key: 'method', sortable: false },
  { title: 'Acciones', key: 'actions', sortable: false, align: 'center' as const },
]
const fmt = (iso: string) => new Date(iso).toLocaleString('es', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
const methodIcon = (m: Order['method']) => (m.type === 'card' ? 'credit-card' : m.type === 'wallet' ? 'wallet' : 'banknote')

const snackbar = ref({ show: false, text: '' })
function remove(ids: number[]) {
  for (const id of ids) orders.splice(orders.findIndex(o => o.id === id), 1)
  selected.value = selected.value.filter(id => !ids.includes(id))
  snackbar.value = { show: true, text: `${ids.length} pedido(s) eliminado(s)` }
}
function exportCsv() {
  const data = [['Pedido', 'Fecha', 'Cliente', 'Correo', 'Total', 'Pago', 'Estado', 'Método'],
    ...rows.value.map(o => [`#${o.id}`, fmt(o.date), o.customer.name, o.customer.email, o.total.toFixed(2), o.payment, o.status, o.method.label])]
  const csv = data.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }))
  a.download = 'pedidos.csv'
  a.click()
  URL.revokeObjectURL(a.href)
}
</script>

<template>
  <VCard class="mb-6">
    <VCardText>
      <VRow>
        <VCol v-for="(s, i) in stats" :key="s.title" cols="12" sm="6" md="3" :class="{ 'z-stat-divider': i < stats.length - 1 }">
          <div class="d-flex justify-space-between align-center">
            <div>
              <h4 class="text-h4">{{ s.value }}</h4>
              <p class="text-body-1 mb-0">{{ s.title }}</p>
            </div>
            <VAvatar rounded variant="tonal" color="secondary" size="44"><VIcon :icon="s.icon" size="26" /></VAvatar>
          </div>
        </VCol>
      </VRow>
    </VCardText>
  </VCard>

  <VCard>
    <VCardText class="d-flex flex-wrap align-center ga-4">
      <ZTextField v-model="search" placeholder="Buscar pedido" prepend-inner-icon="search" density="compact" hide-details style="max-inline-size: 260px;" />
      <VSpacer />
      <VBtn v-if="selected.length" variant="tonal" color="error" prepend-icon="trash" @click="remove([...selected])">Eliminar ({{ selected.length }})</VBtn>
      <VBtn variant="tonal" color="secondary" prepend-icon="download" @click="exportCsv">Exportar</VBtn>
    </VCardText>
    <VDataTable v-model="selected" :headers="headers" :items="rows" item-value="id" show-select :items-per-page="10" :sort-by="[{ key: 'date', order: 'desc' }]" class="text-no-wrap">
      <template #[`item.id`]="{ item }">
        <RouterLink :to="`/apps/ecommerce/order/details/${item.id}`" class="font-weight-medium">#{{ item.id }}</RouterLink>
      </template>
      <template #[`item.date`]="{ item }">{{ fmt(item.date) }}</template>
      <template #[`item.customer`]="{ item }">
        <span class="d-flex align-center ga-3 py-2">
          <VAvatar size="34" :color="item.customer.avatar ? undefined : 'primary'" variant="tonal">
            <VImg v-if="item.customer.avatar" :src="item.customer.avatar" eager />
            <span v-else class="text-caption">{{ initials(item.customer.name) }}</span>
          </VAvatar>
          <span>
            <span class="d-block text-high-emphasis font-weight-medium">{{ item.customer.name }}</span>
            <span class="text-body-2">{{ item.customer.email }}</span>
          </span>
        </span>
      </template>
      <template #[`item.total`]="{ item }">{{ money(item.total) }}</template>
      <template #[`item.payment`]="{ item }">
        <span class="d-flex align-center ga-2" :class="`text-${paymentColor[item.payment]}`">
          <VBadge dot inline :color="paymentColor[item.payment]" class="ma-0" />{{ item.payment }}
        </span>
      </template>
      <template #[`item.status`]="{ item }"><VChip size="small" :color="statusColor[item.status]">{{ item.status }}</VChip></template>
      <template #[`item.method`]="{ item }">
        <span class="d-flex align-center ga-2">
          <VIcon :icon="methodIcon(item.method)" size="20" />
          {{ item.method.last4 ? `•••• ${item.method.last4}` : item.method.label }}
        </span>
      </template>
      <template #[`item.actions`]="{ item }">
        <ZMoreMenu
          :items="[{ title: 'Ver', value: 'view', icon: 'eye' }, { title: 'Eliminar', value: 'delete', icon: 'trash' }]"
          @select="v => v === 'view' ? router.push(`/apps/ecommerce/order/details/${item.id}`) : remove([item.id])"
        />
      </template>
    </VDataTable>
  </VCard>
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
