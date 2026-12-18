<script setup lang="ts">
import { computed, ref } from 'vue'

/** Principales canales de marketing (íconos genéricos, sin logos de marcas). */
const tabs = [
  { key: 'email', icon: 'mail', label: 'Correo' },
  { key: 'social', icon: 'share-2', label: 'Redes sociales' },
  { key: 'ads', icon: 'megaphone', label: 'Publicidad' },
  { key: 'search', icon: 'search', label: 'Buscadores' },
]
const tab = ref('email')
const statusColor: Record<string, string> = { 'Activa': 'primary', 'Completada': 'warning', 'Borrador': 'info' }
const data: Record<string, { name: string; status: string; profit: number; revenue: string }[]> = {
  email: [
    { name: 'Campaña de correo', status: 'Activa', profit: 24, revenue: '$42.857' },
    { name: 'Boletín mensual', status: 'Completada', profit: -12, revenue: '$850' },
    { name: 'Programa de afiliados', status: 'Activa', profit: 24, revenue: '$5.576' },
    { name: 'Correo de bienvenida', status: 'Borrador', profit: 0, revenue: '$0' },
  ],
  social: [
    { name: 'Publicaciones patrocinadas', status: 'Activa', profit: 18, revenue: '$12.430' },
    { name: 'Concurso de seguidores', status: 'Completada', profit: 6, revenue: '$3.120' },
    { name: 'Videos cortos', status: 'Activa', profit: 31, revenue: '$9.874' },
    { name: 'Colaboraciones', status: 'Borrador', profit: 0, revenue: '$0' },
  ],
  ads: [
    { name: 'Anuncios de display', status: 'Activa', profit: 9, revenue: '$7.340' },
    { name: 'Remarketing', status: 'Activa', profit: 15, revenue: '$4.980' },
    { name: 'Campaña de temporada', status: 'Completada', profit: -4, revenue: '$1.260' },
    { name: 'Video promocional', status: 'Borrador', profit: 0, revenue: '$0' },
  ],
  search: [
    { name: 'Posicionamiento orgánico', status: 'Activa', profit: 42, revenue: '$21.500' },
    { name: 'Anuncios de búsqueda', status: 'Activa', profit: 11, revenue: '$8.230' },
    { name: 'Fichas de productos', status: 'Completada', profit: 7, revenue: '$2.940' },
    { name: 'Blog de la tienda', status: 'Borrador', profit: 0, revenue: '$0' },
  ],
}
const rows = computed(() => data[tab.value] ?? [])
</script>

<template>
  <ZCard title="Principales fuentes de referidos" subtitle="Número de ventas" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText class="d-flex flex-wrap ga-4">
      <button
        v-for="t in tabs"
        :key="t.key"
        type="button"
        class="z-ref-tile"
        :class="{ 'is-active': tab === t.key }"
        :aria-pressed="tab === t.key"
        :aria-label="t.label"
        @click="tab = t.key"
      >
        <VIcon :icon="t.icon" size="28" />
      </button>
      <button type="button" class="z-ref-tile" aria-label="Agregar canal"><VIcon icon="plus" size="22" /></button>
    </VCardText>
    <VTable class="text-no-wrap">
      <thead>
        <tr><th>Canal</th><th>Estado</th><th class="text-end">Ganancia</th><th class="text-end">Ingresos totales</th></tr>
      </thead>
      <tbody>
        <tr v-for="r in rows" :key="r.name">
          <td class="text-high-emphasis">{{ r.name }}</td>
          <td><VChip size="small" :color="statusColor[r.status]">{{ r.status }}</VChip></td>
          <td class="text-end" :class="r.profit > 0 ? 'text-success' : r.profit < 0 ? 'text-error' : 'text-medium-emphasis'">{{ r.profit > 0 ? '+' : '' }}{{ r.profit }}%</td>
          <td class="text-end text-high-emphasis font-weight-medium">{{ r.revenue }}</td>
        </tr>
      </tbody>
    </VTable>
  </ZCard>
</template>
