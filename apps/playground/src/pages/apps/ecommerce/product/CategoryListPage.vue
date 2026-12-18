<script setup lang="ts">
import { computed, ref } from 'vue'
import { type Category, categories, money, products } from '@/data/catalog'
import CategoryDrawer from './CategoryDrawer.vue'

const search = ref('')
const selected = ref<number[]>([])
// Totales calculados a partir de los productos de cada categoría
const rows = computed(() => categories
  .filter(c => !search.value.trim() || `${c.name} ${c.description}`.toLowerCase().includes(search.value.trim().toLowerCase()))
  .map((c) => {
    const ps = products.filter(p => p.categoryId === c.id)
    return { ...c, total: ps.reduce((a, p) => a + p.qty, 0), earning: ps.reduce((a, p) => a + p.qty * p.price, 0) }
  }))
const headers = [
  { title: 'Categoría', key: 'name' },
  { title: 'Total de productos', key: 'total', align: 'end' as const },
  { title: 'Ganancia total', key: 'earning', align: 'end' as const },
  { title: 'Acciones', key: 'actions', sortable: false, align: 'center' as const },
]

const drawer = ref(false)
const editing = ref<Category | null>(null)
const snackbar = ref({ show: false, text: '' })
function openDrawer(c: Category | null) {
  editing.value = c
  drawer.value = true
}
function remove(ids: number[]) {
  for (const id of ids) {
    categories.splice(categories.findIndex(c => c.id === id), 1)
    products.filter(p => p.categoryId === id).forEach(p => (p.categoryId = 0))
  }
  selected.value = selected.value.filter(id => !ids.includes(id))
  snackbar.value = { show: true, text: `${ids.length} categoría(s) eliminada(s)` }
}
function exportCsv() {
  const data = [['Categoría', 'Descripción', 'Total de productos', 'Ganancia total'], ...rows.value.map(r => [r.name, r.description, r.total, r.earning.toFixed(2)])]
  const csv = data.map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }))
  a.download = 'categorias.csv'
  a.click()
  URL.revokeObjectURL(a.href)
}
</script>

<template>
  <VCard>
    <VCardText class="d-flex flex-wrap align-center ga-4">
      <ZTextField v-model="search" placeholder="Buscar categoría" prepend-inner-icon="search" density="compact" hide-details style="max-inline-size: 260px;" />
      <VSpacer />
      <VBtn v-if="selected.length" variant="tonal" color="error" prepend-icon="trash" @click="remove([...selected])">Eliminar ({{ selected.length }})</VBtn>
      <VBtn variant="outlined" color="secondary" prepend-icon="download" @click="exportCsv">Exportar</VBtn>
      <VBtn prepend-icon="plus" @click="openDrawer(null)">Agregar categoría</VBtn>
    </VCardText>
    <VDataTable v-model="selected" :headers="headers" :items="rows" item-value="id" show-select :items-per-page="10">
      <template #[`item.name`]="{ item }">
        <span class="d-flex align-center ga-3 py-2">
          <VAvatar rounded variant="tonal" :color="item.color" size="38"><VIcon :icon="item.icon" size="22" /></VAvatar>
          <span>
            <span class="d-flex align-center ga-2 text-high-emphasis font-weight-medium">
              {{ item.name }}
              <VChip v-if="item.status !== 'Publicado'" size="x-small" :color="item.status === 'Programado' ? 'warning' : 'error'">{{ item.status }}</VChip>
            </span>
            <span class="text-body-2">{{ item.description }}</span>
          </span>
        </span>
      </template>
      <template #[`item.total`]="{ item }"><span class="text-high-emphasis">{{ item.total.toLocaleString('es') }}</span></template>
      <template #[`item.earning`]="{ item }">{{ money(item.earning) }}</template>
      <template #[`item.actions`]="{ item }">
        <div class="d-flex justify-center">
          <VBtn icon variant="text" color="default" size="small" :aria-label="`Editar ${item.name}`" @click="openDrawer(categories.find(c => c.id === item.id)!)"><VIcon icon="pencil" size="20" /></VBtn>
          <ZMoreMenu :items="[{ title: 'Eliminar', value: 'delete', icon: 'trash' }]" @select="remove([item.id])" />
        </div>
      </template>
    </VDataTable>
  </VCard>
  <CategoryDrawer v-model="drawer" :category="editing" @saved="c => (snackbar = { show: true, text: editing ? `Categoría “${c.name}” actualizada` : `Categoría “${c.name}” creada` })" />
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
