<script setup lang="ts">
import { computed, ref } from 'vue'
import { type EChartsOption, useChartColors } from '@zeros/ui'
import { type Review, products, reviews } from '@/data/ecommerce'

const c = useChartColors()

// ---- Resumen ----
const total = computed(() => reviews.length)
const average = computed(() => (reviews.reduce((a, r) => a + r.rating, 0) / (total.value || 1)).toFixed(2))
const byStars = computed(() => [5, 4, 3, 2, 1].map(s => ({ stars: s, count: reviews.filter(r => r.rating === s).length })))
const positive = computed(() => Math.round((reviews.filter(r => r.rating >= 4).length / (total.value || 1)) * 100))

const weekly = computed<EChartsOption>(() => {
  const data = [32, 52, 72, 94, 116, 94, 72]
  return {
    grid: { left: 0, right: 0, top: 4, bottom: 22 },
    xAxis: { type: 'category', data: ['L', 'M', 'X', 'J', 'V', 'S', 'D'], axisLabel: { fontSize: 12 } },
    yAxis: { type: 'value', show: false },
    series: [{
      type: 'bar', barWidth: 12, data: data.map((v, i) => ({ value: v, itemStyle: { color: i === 4 ? c.value.success : c.value.alpha(c.value.success, 0.16), borderRadius: 4 } })),
    }],
  }
})

// ---- Tabla ----
const search = ref('')
const status = ref<'Todas' | Review['status']>('Todas')
const selected = ref<number[]>([])
const productOf = (id: number) => products.find(p => p.id === id)!
const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return reviews.filter(r =>
    (status.value === 'Todas' || r.status === status.value)
    && (!q || [productOf(r.productId).name, r.reviewer.name, r.reviewer.email, r.title, r.text].some(t => t.toLowerCase().includes(q))))
})
const headers = [
  { title: 'Producto', key: 'product', sortable: false },
  { title: 'Cliente', key: 'reviewer', sortable: false },
  { title: 'Reseña', key: 'rating' },
  { title: 'Fecha', key: 'date' },
  { title: 'Estado', key: 'status' },
  { title: 'Acciones', key: 'actions', sortable: false, align: 'center' as const },
]
const fmtDate = (d: string) => new Date(`${d}T00:00`).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' })

const snackbar = ref({ show: false, text: '' })
const viewing = ref<Review | null>(null)
function onAction(r: Review, a: string | number) {
  if (a === 'view') viewing.value = r
  else if (a === 'toggle') {
    r.status = r.status === 'Publicada' ? 'Pendiente' : 'Publicada'
    snackbar.value = { show: true, text: r.status === 'Publicada' ? 'Reseña publicada' : 'Reseña marcada como pendiente' }
  }
  else remove([r.id])
}
function remove(ids: number[]) {
  for (const id of ids) reviews.splice(reviews.findIndex(r => r.id === id), 1)
  selected.value = selected.value.filter(id => !ids.includes(id))
  snackbar.value = { show: true, text: `${ids.length} reseña(s) eliminada(s)` }
}
const menuFor = (r: Review) => [
  { title: 'Ver reseña', value: 'view', icon: 'eye' },
  { title: r.status === 'Publicada' ? 'Marcar pendiente' : 'Publicar', value: 'toggle', icon: r.status === 'Publicada' ? 'clock' : 'circle-check' },
  { title: 'Eliminar', value: 'delete', icon: 'trash' },
]

// Exportar a CSV lo que se ve en la tabla
function exportCsv() {
  const rows = [['Producto', 'Cliente', 'Correo', 'Calificación', 'Título', 'Reseña', 'Fecha', 'Estado'],
    ...filtered.value.map(r => [productOf(r.productId).name, r.reviewer.name, r.reviewer.email, r.rating, r.title, r.text, r.date, r.status])]
  const csv = rows.map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }))
  a.download = 'resenas.csv'
  a.click()
  URL.revokeObjectURL(a.href)
}
</script>

<template>
  <VRow>
    <!-- Calificación -->
    <VCol cols="12" md="6">
      <VCard class="h-100">
        <VCardText>
          <VRow>
            <VCol cols="12" sm="6" class="z-col-divider">
              <div class="d-flex align-center ga-2 mb-1">
                <h3 class="text-h3 text-primary">{{ average }}</h3>
                <VIcon icon="star" color="primary" size="28" />
              </div>
              <p class="text-body-1 text-high-emphasis font-weight-medium mb-1">{{ total }} reseñas en total</p>
              <p class="text-body-2 mb-3">Todas las reseñas son de clientes verificados.</p>
              <VChip color="primary" size="small">+5 esta semana</VChip>
            </VCol>
            <VCol cols="12" sm="6" class="d-flex flex-column justify-center ga-2">
              <div v-for="s in byStars" :key="s.stars" class="d-flex align-center ga-3 text-body-2">
                <span class="text-no-wrap" style="min-inline-size: 64px;">{{ s.stars }} estrella{{ s.stars > 1 ? 's' : '' }}</span>
                <VProgressLinear :model-value="total ? (s.count / total) * 100 : 0" color="primary" height="8" rounded class="flex-grow-1" />
                <span style="min-inline-size: 20px;" class="text-end">{{ s.count }}</span>
              </div>
            </VCol>
          </VRow>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Estadísticas -->
    <VCol cols="12" md="6">
      <VCard class="h-100">
        <VCardText class="d-flex justify-space-between ga-4 h-100">
          <div class="d-flex flex-column">
            <h5 class="text-h5 mb-2">Estadísticas de reseñas</h5>
            <p class="text-body-1 mb-0 d-flex align-center ga-2">12 reseñas nuevas <VChip color="success" size="small">+8,4 %</VChip></p>
            <div class="mt-auto">
              <p class="text-body-1 text-high-emphasis mb-1"><span class="text-success font-weight-medium">{{ positive }}%</span> de reseñas positivas</p>
              <p class="text-body-2 mb-0">Reporte semanal</p>
            </div>
          </div>
          <ZChart :option="weekly" :height="150" style="max-inline-size: 220px;" />
        </VCardText>
      </VCard>
    </VCol>

    <!-- Tabla de reseñas -->
    <VCol cols="12">
      <VCard>
        <VCardText class="d-flex flex-wrap align-center ga-4">
          <ZTextField v-model="search" placeholder="Buscar reseña" prepend-inner-icon="search" density="compact" hide-details style="max-inline-size: 280px;" />
          <VSpacer />
          <VBtn v-if="selected.length" variant="tonal" color="error" prepend-icon="trash" @click="remove([...selected])">Eliminar ({{ selected.length }})</VBtn>
          <ZSelect v-model="status" :items="['Todas', 'Publicada', 'Pendiente']" density="compact" hide-details style="inline-size: 160px;" aria-label="Estado" />
          <VBtn variant="tonal" color="secondary" prepend-icon="download" @click="exportCsv">Exportar</VBtn>
        </VCardText>
        <VDivider />
        <VDataTable v-model="selected" :headers="headers" :items="filtered" item-value="id" show-select :items-per-page="10">
          <template #[`item.product`]="{ item }">
            <span class="d-flex align-center ga-3 py-2 text-no-wrap">
              <VAvatar rounded variant="tonal" :color="productOf(item.productId).color" size="38"><VIcon :icon="productOf(item.productId).icon" size="22" /></VAvatar>
              <span>
                <span class="d-block text-high-emphasis font-weight-medium">{{ productOf(item.productId).name }}</span>
                <span class="text-body-2">{{ productOf(item.productId).brand }}</span>
              </span>
            </span>
          </template>
          <template #[`item.reviewer`]="{ item }">
            <span class="d-flex align-center ga-3 text-no-wrap">
              <VAvatar size="34" :color="item.reviewer.avatar ? undefined : 'primary'" variant="tonal">
                <VImg v-if="item.reviewer.avatar" :src="item.reviewer.avatar" eager />
                <span v-else class="text-caption">{{ item.reviewer.name.split(' ').map(w => w[0]).join('') }}</span>
              </VAvatar>
              <span>
                <span class="d-block text-high-emphasis font-weight-medium">{{ item.reviewer.name }}</span>
                <span class="text-body-2">{{ item.reviewer.email }}</span>
              </span>
            </span>
          </template>
          <template #[`item.rating`]="{ item }">
            <div class="py-2" style="min-inline-size: 260px; max-inline-size: 340px;">
              <VRating :model-value="item.rating" readonly density="compact" size="small" active-color="warning" />
              <p class="text-body-1 text-high-emphasis font-weight-medium mb-0">{{ item.title }}</p>
              <p class="text-body-2 mb-0">{{ item.text }}</p>
            </div>
          </template>
          <template #[`item.date`]="{ item }"><span class="text-no-wrap">{{ fmtDate(item.date) }}</span></template>
          <template #[`item.status`]="{ item }">
            <VChip size="small" :color="item.status === 'Publicada' ? 'success' : 'warning'">{{ item.status }}</VChip>
          </template>
          <template #[`item.actions`]="{ item }">
            <ZMoreMenu :items="menuFor(item)" @select="a => onAction(item, a)" />
          </template>
        </VDataTable>
      </VCard>
    </VCol>
  </VRow>

  <ZDialog :model-value="!!viewing" :title="viewing?.title" size="sm" @update:model-value="v => !v && (viewing = null)">
    <template v-if="viewing">
      <div class="d-flex align-center ga-3 mb-4">
        <VAvatar rounded variant="tonal" :color="productOf(viewing.productId).color"><VIcon :icon="productOf(viewing.productId).icon" /></VAvatar>
        <span class="text-body-1 text-high-emphasis">{{ productOf(viewing.productId).name }}</span>
      </div>
      <VRating :model-value="viewing.rating" readonly density="compact" active-color="warning" />
      <p class="text-body-1 mt-2">{{ viewing.text }}</p>
      <p class="text-body-2 mb-0">{{ viewing.reviewer.name }} · {{ fmtDate(viewing.date) }}</p>
    </template>
    <template #actions>
      <VBtn variant="tonal" color="secondary" @click="viewing = null">Cerrar</VBtn>
      <VBtn v-if="viewing" @click="onAction(viewing, 'toggle'); viewing = null">{{ viewing.status === 'Publicada' ? 'Marcar pendiente' : 'Publicar' }}</VBtn>
    </template>
  </ZDialog>
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
