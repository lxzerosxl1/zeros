<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  type Invoice, type InvoiceStatus, clientOf, fmtDate, invoices, money, nextInvoiceId, statusMeta, totals,
} from '@/data/invoices'

const router = useRouter()
const search = ref('')
const status = ref<InvoiceStatus | null>(null)
const perPage = ref(10)
const selected = ref<number[]>([])
const snackbar = ref({ show: false, text: '' })

const rows = computed(() => invoices
  .filter(i => !status.value || i.status === status.value)
  .map(i => {
    const c = clientOf(i)
    const t = totals(i)
    return { ...i, client: c, clientName: c.name, total: t.total, balance: t.balance }
  }))

const headers = [
  { title: '#', key: 'id' },
  { title: 'Estado', key: 'status', sortable: false },
  { title: 'Cliente', key: 'clientName' },
  { title: 'Total', key: 'total' },
  { title: 'Emisión', key: 'issuedDate' },
  { title: 'Saldo', key: 'balance' },
  { title: 'Acciones', key: 'actions', sortable: false, align: 'center' as const },
]

// Resumen superior
const stats = computed(() => {
  const all = invoices.map(i => totals(i))
  return [
    { label: 'Clientes', value: String(new Set(invoices.map(i => i.clientId)).size), icon: 'users' },
    { label: 'Facturas', value: String(invoices.length), icon: 'file-text' },
    { label: 'Cobrado', value: money(all.reduce((t, x) => t + x.paid, 0)), icon: 'circle-check' },
    { label: 'Por cobrar', value: money(all.reduce((t, x) => t + x.balance, 0)), icon: 'circle-dollar-sign' },
  ]
})

function remove(id: number) {
  const i = invoices.findIndex(x => x.id === id)
  if (i >= 0) invoices.splice(i, 1)
  snackbar.value = { show: true, text: `Factura #${id} eliminada` }
}
function duplicate(inv: Invoice) {
  const id = nextInvoiceId()
  invoices.unshift({ ...JSON.parse(JSON.stringify(inv)), id, status: 'Borrador', payments: [] })
  snackbar.value = { show: true, text: `Se creó la factura #${id} como borrador` }
}
function onMenu(action: string, inv: Invoice) {
  if (action === 'edit') router.push(`/apps/invoice/edit/${inv.id}`)
  else if (action === 'duplicate') duplicate(inv)
  else if (action === 'download') router.push({ path: `/apps/invoice/preview/${inv.id}`, query: { print: '1' } })
}
function deleteSelected() {
  const n = selected.value.length
  selected.value.forEach(remove)
  selected.value = []
  snackbar.value = { show: true, text: `${n} facturas eliminadas` }
}
</script>

<template>
  <!-- Resumen -->
  <VCard class="mb-6">
    <VCardText>
      <VRow>
        <template v-for="(s, i) in stats" :key="s.label">
          <VCol cols="12" sm="6" md="3" class="d-flex align-center justify-space-between" :class="{ 'z-stat-divider': i < stats.length - 1 }">
            <div>
              <h4 class="text-h4">{{ s.value }}</h4>
              <span>{{ s.label }}</span>
            </div>
            <VAvatar variant="tonal" rounded size="42" color="secondary"><VIcon :icon="s.icon" size="24" /></VAvatar>
          </VCol>
        </template>
      </VRow>
    </VCardText>
  </VCard>

  <VCard>
    <VCardText class="d-flex flex-wrap align-center ga-4">
      <ZSelect v-model="perPage" :items="[10, 25, 50, 100]" density="compact" style="max-inline-size: 90px;" aria-label="Filas por página" />
      <VBtn prepend-icon="plus" to="/apps/invoice/add">Crear factura</VBtn>
      <VBtn v-if="selected.length" color="error" variant="tonal" prepend-icon="trash" @click="deleteSelected">Eliminar ({{ selected.length }})</VBtn>
      <VSpacer />
      <ZTextField v-model="search" placeholder="Buscar factura" density="compact" prepend-inner-icon="search" clearable style="max-inline-size: 240px;" />
      <ZSelect v-model="status" :items="Object.keys(statusMeta)" placeholder="Estado" density="compact" clearable style="min-inline-size: 170px; max-inline-size: 190px;" />
    </VCardText>

    <VDataTable v-model="selected" :headers="headers" :items="rows" :search="search" :items-per-page="perPage" item-value="id" show-select class="text-no-wrap" hover>
      <template #item.id="{ item }">
        <RouterLink :to="`/apps/invoice/preview/${item.id}`" class="z-link text-primary">#{{ item.id }}</RouterLink>
      </template>
      <template #item.status="{ item }">
        <VAvatar size="30" variant="tonal" :color="statusMeta[item.status].color">
          <VIcon :icon="statusMeta[item.status].icon" size="16" />
          <VTooltip activator="parent">
            <div class="font-weight-medium">{{ item.status }}</div>
            <div>Saldo: {{ money(item.balance) }}</div>
            <div>Vence: {{ fmtDate(item.dueDate) }}</div>
          </VTooltip>
        </VAvatar>
      </template>
      <template #item.clientName="{ item }">
        <div class="d-flex align-center ga-3 py-1">
          <VAvatar size="34" color="primary" variant="tonal" :image="item.client.avatar" :text="item.client.avatar ? undefined : item.client.name.split(' ').map(p => p[0]).join('')" />
          <div>
            <div class="text-high-emphasis font-weight-medium">{{ item.client.name }}</div>
            <div class="text-body-2">{{ item.client.company }}</div>
          </div>
        </div>
      </template>
      <template #item.total="{ item }">{{ money(item.total) }}</template>
      <template #item.issuedDate="{ item }">{{ fmtDate(item.issuedDate) }}</template>
      <template #item.balance="{ item }">
        <VChip v-if="item.balance === 0" size="small" color="success" variant="tonal">Pagada</VChip>
        <span v-else class="text-high-emphasis">{{ money(item.balance) }}</span>
      </template>
      <template #item.actions="{ item }">
        <div class="d-flex justify-center">
          <VBtn icon variant="text" size="small" color="default" aria-label="Eliminar" @click="remove(item.id)"><VIcon icon="trash" size="20" /></VBtn>
          <VBtn icon variant="text" size="small" color="default" aria-label="Ver" :to="`/apps/invoice/preview/${item.id}`"><VIcon icon="eye" size="20" /></VBtn>
          <ZMoreMenu :items="[{ title: 'Descargar', value: 'download' }, { title: 'Editar', value: 'edit' }, { title: 'Duplicar', value: 'duplicate' }]" @select="(a: string | number) => onMenu(String(a), item)" />
        </div>
      </template>
    </VDataTable>
  </VCard>

  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
