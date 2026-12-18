<script setup lang="ts">
import { ref } from 'vue'

// Ventas de productos de ejemplo
const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))
const buyers = (start: number, n: number) => Array.from({ length: n }, (_, i) => ({ image: avatars[(start + i) % avatars.length]! }))

const categories = {
  Tecnología: { icon: 'laptop', color: 'primary' },
  Hogar: { icon: 'house', color: 'warning' },
  Deportes: { icon: 'watch', color: 'success' },
  Audio: { icon: 'headphones', color: 'info' },
} as const
type Category = keyof typeof categories

const statusColor: Record<string, string> = { Confirmado: 'success', Pendiente: 'warning', Cancelado: 'error', Enviado: 'info' }

const sales = ref([
  { id: 1, product: 'Laptop 14"', brand: 'Línea Pro', date: '12/05/2026', category: 'Tecnología' as Category, buyers: buyers(0, 5), paid: 980, total: 1200, status: 'Confirmado' },
  { id: 2, product: 'Audífonos inalámbricos', brand: 'Sonido Andino', date: '03/06/2026', category: 'Audio' as Category, buyers: buyers(2, 3), paid: 149, total: 149, status: 'Enviado' },
  { id: 3, product: 'Reloj deportivo', brand: 'Ruta Fit', date: '21/06/2026', category: 'Deportes' as Category, buyers: buyers(4, 4), paid: 120, total: 199, status: 'Pendiente' },
  { id: 4, product: 'Lámpara de escritorio', brand: 'Casa Clara', date: '02/07/2026', category: 'Hogar' as Category, buyers: buyers(1, 2), paid: 0, total: 59, status: 'Cancelado' },
  { id: 5, product: 'Parlante inteligente', brand: 'Sonido Andino', date: '15/07/2026', category: 'Audio' as Category, buyers: buyers(3, 6), paid: 299, total: 299, status: 'Confirmado' },
  { id: 6, product: 'Monitor 27"', brand: 'Línea Pro', date: '28/07/2026', category: 'Tecnología' as Category, buyers: buyers(5, 2), paid: 150, total: 349, status: 'Pendiente' },
  { id: 7, product: 'Cafetera de goteo', brand: 'Casa Clara', date: '09/08/2026', category: 'Hogar' as Category, buyers: buyers(6, 3), paid: 89, total: 89, status: 'Enviado' },
  { id: 8, product: 'Bicicleta urbana', brand: 'Ruta Fit', date: '30/08/2026', category: 'Deportes' as Category, buyers: buyers(0, 4), paid: 400, total: 650, status: 'Confirmado' },
])

const search = ref('')
const headers = [
  { title: 'Producto', key: 'product' },
  { title: 'Fecha', key: 'date' },
  { title: 'Categoría', key: 'category' },
  { title: 'Compradores', key: 'buyers', sortable: false },
  { title: 'Pago', key: 'paid' },
  { title: 'Estado', key: 'status' },
  { title: 'Eliminar', key: 'delete', sortable: false, align: 'center' as const },
]
const remove = (id: number) => (sales.value = sales.value.filter(s => s.id !== id))
</script>

<template>
  <div class="d-flex justify-end px-5 pb-4">
    <ZTextField v-model="search" placeholder="Buscar" append-inner-icon="search" density="compact" clearable style="max-inline-size: 260px;" />
  </div>
  <VDataTable :headers="headers" :items="sales" :search="search" :items-per-page="5" class="text-no-wrap">
    <template #item.product="{ item }">
      <div class="d-flex align-center ga-3 py-1">
        <VAvatar :color="categories[item.category].color" variant="tonal" rounded size="34"><VIcon :icon="categories[item.category].icon" size="20" /></VAvatar>
        <div>
          <div class="text-high-emphasis font-weight-medium">{{ item.product }}</div>
          <div class="text-body-2">{{ item.brand }}</div>
        </div>
      </div>
    </template>
    <template #item.category="{ item }">
      <div class="d-flex align-center ga-2">
        <VIcon :icon="categories[item.category].icon" :color="categories[item.category].color" size="20" />
        <span class="text-high-emphasis">{{ item.category }}</span>
      </div>
    </template>
    <template #item.buyers="{ item }">
      <ZAvatarGroup :items="item.buyers" :max="3" size="28" :tooltip="false" />
    </template>
    <template #item.paid="{ item }">
      <span class="text-high-emphasis font-weight-medium">${{ item.paid }}</span><span class="text-disabled">/${{ item.total }}</span>
      <div v-if="item.paid < item.total && item.status !== 'Cancelado'" class="text-body-2 text-warning">Saldo pendiente</div>
      <div v-else-if="item.paid === item.total" class="text-body-2 text-success">Pagado</div>
    </template>
    <template #item.status="{ item }">
      <VChip size="small" variant="tonal" :color="statusColor[item.status]">{{ item.status }}</VChip>
    </template>
    <template #item.delete="{ item }">
      <VBtn icon variant="text" size="small" color="default" aria-label="Eliminar" @click="remove(item.id)"><VIcon icon="trash" size="20" /></VBtn>
    </template>
  </VDataTable>
</template>
