<script setup lang="ts">
import { computed, ref } from 'vue'
import FlagIcon from '@/components/FlagIcon.vue'
import { money } from '@/data/catalog'
import { customers, initials } from '@/data/customers'
import { orderTotals, orders } from '@/data/orders'
import CustomerDrawer from './CustomerDrawer.vue'

const flagCode: Record<string, 'pe' | 'co' | 'mx' | 'cl' | 'ar' | 'ec' | 'bo' | 'uy' | 'py'> = {
  'Perú': 'pe', 'Colombia': 'co', 'México': 'mx', 'Chile': 'cl', 'Argentina': 'ar', 'Ecuador': 'ec', 'Bolivia': 'bo', 'Uruguay': 'uy', 'Paraguay': 'py',
}

// Pedidos y gasto total de cada cliente, calculados con sus pedidos pagados
const rows = computed(() => {
  const q = search.value.trim().toLowerCase()
  return customers
    .map((c) => {
      const mine = orders.filter(o => o.customerId === c.id)
      return { ...c, orders: mine.length, spent: mine.filter(o => o.payment === 'Pagado').reduce((a, o) => a + orderTotals(o).total, 0) }
    })
    .filter(c => !q || [c.name, c.email, String(c.id), c.country].some(t => t.toLowerCase().includes(q)))
})
const search = ref('')
const selected = ref<number[]>([])
const headers = [
  { title: 'Cliente', key: 'name' },
  { title: 'ID de cliente', key: 'id' },
  { title: 'País', key: 'country' },
  { title: 'Pedidos', key: 'orders' },
  { title: 'Gasto total', key: 'spent', align: 'end' as const },
]

const drawer = ref(false)
const snackbar = ref({ show: false, text: '' })
function remove(ids: number[]) {
  for (const id of ids) customers.splice(customers.findIndex(c => c.id === id), 1)
  selected.value = []
  snackbar.value = { show: true, text: `${ids.length} cliente(s) eliminado(s)` }
}
function exportCsv() {
  const data = [['Cliente', 'Correo', 'ID', 'País', 'Pedidos', 'Gasto total'], ...rows.value.map(c => [c.name, c.email, c.id, c.country, c.orders, c.spent.toFixed(2)])]
  const csv = data.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }))
  a.download = 'clientes.csv'
  a.click()
  URL.revokeObjectURL(a.href)
}
</script>

<template>
  <VCard>
    <VCardText class="d-flex flex-wrap align-center ga-4">
      <ZTextField v-model="search" placeholder="Buscar cliente" prepend-inner-icon="search" density="compact" hide-details style="max-inline-size: 260px;" />
      <VSpacer />
      <VBtn v-if="selected.length" variant="tonal" color="error" prepend-icon="trash" @click="remove([...selected])">Eliminar ({{ selected.length }})</VBtn>
      <VBtn variant="tonal" color="secondary" prepend-icon="download" @click="exportCsv">Exportar</VBtn>
      <VBtn prepend-icon="plus" @click="drawer = true">Agregar cliente</VBtn>
    </VCardText>
    <VDataTable v-model="selected" :headers="headers" :items="rows" item-value="id" show-select :items-per-page="10" class="text-no-wrap">
      <template #[`item.name`]="{ item }">
        <span class="d-flex align-center ga-3 py-2">
          <VAvatar size="34" :color="item.avatar ? undefined : 'primary'" variant="tonal">
            <VImg v-if="item.avatar" :src="item.avatar" eager />
            <span v-else class="text-caption">{{ initials(item.name) }}</span>
          </VAvatar>
          <span>
            <RouterLink :to="`/apps/ecommerce/customer/details/${item.id}`" class="d-block text-high-emphasis font-weight-medium">{{ item.name }}</RouterLink>
            <span class="text-body-2">{{ item.email }}</span>
          </span>
        </span>
      </template>
      <template #[`item.id`]="{ item }">#{{ item.id }}</template>
      <template #[`item.country`]="{ item }">
        <span class="d-flex align-center ga-2"><FlagIcon v-if="flagCode[item.country]" :code="flagCode[item.country]!" :size="22" />{{ item.country }}</span>
      </template>
      <template #[`item.spent`]="{ item }"><span class="text-high-emphasis font-weight-medium">{{ money(item.spent) }}</span></template>
    </VDataTable>
  </VCard>
  <CustomerDrawer v-model="drawer" @saved="c => (snackbar = { show: true, text: `Cliente “${c.name}” agregado` })" />
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
