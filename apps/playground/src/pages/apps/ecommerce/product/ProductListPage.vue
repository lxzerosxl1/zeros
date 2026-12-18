<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { type Product, type ProductStatus, categories, categoryOf, money, nextProductId, products } from '@/data/catalog'

const router = useRouter()

const widgets = [
  { title: 'Ventas en tienda', value: '$5.345', orders: '5k pedidos', change: 5.7, icon: 'store' },
  { title: 'Ventas en la web', value: '$74.347', orders: '21k pedidos', change: 12.4, icon: 'monitor' },
  { title: 'Descuentos', value: '$14.235', orders: '6k pedidos', change: null, icon: 'gift' },
  { title: 'Afiliados', value: '$8.345', orders: '150 pedidos', change: -3.5, icon: 'circle-dollar-sign' },
]

// ---- Filtros ----
const status = ref<ProductStatus | null>(null)
const category = ref<number | null>(null)
const stock = ref<'in' | 'out' | null>(null)
const search = ref('')
const selected = ref<number[]>([])
const perPage = ref(10)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return products.filter(p =>
    (!status.value || p.status === status.value)
    && (!category.value || p.categoryId === category.value)
    && (!stock.value || (stock.value === 'in') === p.inStock)
    && (!q || [p.name, p.brand, p.sku, categoryOf(p.categoryId)?.name ?? ''].some(t => t.toLowerCase().includes(q))))
})
const headers = [
  { title: 'Producto', key: 'name' },
  { title: 'Categoría', key: 'categoryId' },
  { title: 'Stock', key: 'inStock', sortable: false },
  { title: 'SKU', key: 'sku' },
  { title: 'Precio', key: 'price' },
  { title: 'Cantidad', key: 'qty' },
  { title: 'Estado', key: 'status' },
  { title: 'Acciones', key: 'actions', sortable: false, align: 'center' as const },
]
const statusColor: Record<ProductStatus, string> = { Publicado: 'success', Programado: 'warning', Inactivo: 'error' }

// ---- Acciones ----
const snackbar = ref({ show: false, text: '' })
function remove(ids: number[]) {
  for (const id of ids) products.splice(products.findIndex(p => p.id === id), 1)
  selected.value = selected.value.filter(id => !ids.includes(id))
  snackbar.value = { show: true, text: `${ids.length} producto(s) eliminado(s)` }
}
function duplicate(p: Product) {
  const copy = { ...JSON.parse(JSON.stringify(p)), id: nextProductId(), name: `${p.name} (copia)`, status: 'Inactivo' as const }
  products.splice(products.indexOf(p) + 1, 0, copy)
  snackbar.value = { show: true, text: 'Producto duplicado como inactivo' }
}
function onMenu(p: Product, v: string | number) {
  if (v === 'duplicate') duplicate(p)
  else if (v === 'delete') remove([p.id])
}
function exportCsv() {
  const rows = [['Producto', 'Marca', 'Categoría', 'SKU', 'Precio', 'Cantidad', 'En stock', 'Estado'],
    ...filtered.value.map(p => [p.name, p.brand, categoryOf(p.categoryId)?.name ?? '', p.sku, p.price, p.qty, p.inStock ? 'Sí' : 'No', p.status])]
  const csv = rows.map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }))
  a.download = 'productos.csv'
  a.click()
  URL.revokeObjectURL(a.href)
}
</script>

<template>
  <!-- Resumen -->
  <VCard class="mb-6">
    <VCardText>
      <VRow>
        <VCol v-for="(w, i) in widgets" :key="w.title" cols="12" sm="6" md="3" :class="{ 'z-stat-divider': i < widgets.length - 1 }">
          <div class="d-flex justify-space-between">
            <div>
              <p class="text-body-1 mb-1">{{ w.title }}</p>
              <h4 class="text-h4 mb-1">{{ w.value }}</h4>
              <span class="d-flex align-center ga-2 text-body-2">
                {{ w.orders }}
                <VChip v-if="w.change !== null" size="x-small" :color="w.change >= 0 ? 'success' : 'error'">{{ w.change > 0 ? '+' : '' }}{{ w.change }}%</VChip>
              </span>
            </div>
            <VAvatar rounded variant="tonal" color="secondary" size="44"><VIcon :icon="w.icon" size="26" /></VAvatar>
          </div>
        </VCol>
      </VRow>
    </VCardText>
  </VCard>

  <VCard>
    <VCardItem><VCardTitle>Filtros</VCardTitle></VCardItem>
    <VCardText>
      <VRow>
        <VCol cols="12" sm="4">
          <ZSelect v-model="status" :items="['Publicado', 'Programado', 'Inactivo']" placeholder="Estado" clearable density="compact" hide-details aria-label="Estado" />
        </VCol>
        <VCol cols="12" sm="4">
          <ZSelect v-model="category" :items="categories" item-title="name" item-value="id" placeholder="Categoría" clearable density="compact" hide-details aria-label="Categoría" />
        </VCol>
        <VCol cols="12" sm="4">
          <ZSelect v-model="stock" :items="[{ title: 'En stock', value: 'in' }, { title: 'Agotado', value: 'out' }]" placeholder="Stock" clearable density="compact" hide-details aria-label="Stock" />
        </VCol>
      </VRow>
    </VCardText>
    <VDivider />
    <VCardText class="d-flex flex-wrap align-center ga-4">
      <ZTextField v-model="search" placeholder="Buscar producto" prepend-inner-icon="search" density="compact" hide-details style="max-inline-size: 260px;" />
      <VSpacer />
      <VBtn v-if="selected.length" variant="tonal" color="error" prepend-icon="trash" @click="remove([...selected])">Eliminar ({{ selected.length }})</VBtn>
      <ZSelect v-model="perPage" :items="[5, 10, 20, 50]" density="compact" hide-details style="inline-size: 90px;" aria-label="Filas por página" />
      <VBtn variant="tonal" color="secondary" prepend-icon="download" @click="exportCsv">Exportar</VBtn>
      <VBtn prepend-icon="plus" to="/apps/ecommerce/product/add">Agregar producto</VBtn>
    </VCardText>
    <VDataTable v-model="selected" v-model:items-per-page="perPage" :headers="headers" :items="filtered" item-value="id" show-select class="text-no-wrap">
      <template #[`item.name`]="{ item }">
        <span class="d-flex align-center ga-3 py-2">
          <VAvatar rounded variant="tonal" :color="categoryOf(item.categoryId)?.color ?? 'secondary'" size="38">
            <VImg v-if="item.images[0]" :src="item.images[0]" cover />
            <VIcon v-else :icon="categoryOf(item.categoryId)?.icon ?? 'package'" size="22" />
          </VAvatar>
          <span>
            <RouterLink :to="`/apps/ecommerce/product/add?id=${item.id}`" class="d-block text-high-emphasis font-weight-medium">{{ item.name }}</RouterLink>
            <span class="text-body-2">{{ item.brand }}</span>
          </span>
        </span>
      </template>
      <template #[`item.categoryId`]="{ item }">
        <span class="d-flex align-center ga-2">
          <VAvatar size="28" variant="tonal" :color="categoryOf(item.categoryId)?.color"><VIcon :icon="categoryOf(item.categoryId)?.icon ?? 'package'" size="16" /></VAvatar>
          {{ categoryOf(item.categoryId)?.name ?? 'Sin categoría' }}
        </span>
      </template>
      <template #[`item.inStock`]="{ item }">
        <ZSwitch v-model="item.inStock" hide-details density="compact" :aria-label="`${item.name} en stock`" />
      </template>
      <template #[`item.price`]="{ item }">{{ money(item.price) }}</template>
      <template #[`item.status`]="{ item }"><VChip size="small" :color="statusColor[item.status]">{{ item.status }}</VChip></template>
      <template #[`item.actions`]="{ item }">
        <div class="d-flex justify-center">
          <VBtn icon variant="text" color="default" size="small" :aria-label="`Editar ${item.name}`" @click="router.push(`/apps/ecommerce/product/add?id=${item.id}`)"><VIcon icon="pencil" size="20" /></VBtn>
          <ZMoreMenu :items="[{ title: 'Duplicar', value: 'duplicate', icon: 'copy' }, { title: 'Eliminar', value: 'delete', icon: 'trash' }]" @select="v => onMenu(item, v)" />
        </div>
      </template>
    </VDataTable>
  </VCard>
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
