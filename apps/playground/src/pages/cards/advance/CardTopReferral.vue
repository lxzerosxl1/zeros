<script setup lang="ts">
import { computed, ref } from 'vue'
import phone from '@/assets/images/cards/phone.svg'
import laptop from '@/assets/images/cards/laptop.svg'
import gamepad from '@/assets/images/cards/gamepad.svg'

const tabs = [
  { key: 'phones', image: phone },
  { key: 'laptops', image: laptop },
  { key: 'gaming', image: gamepad },
]
const tab = ref('phones')

const data: Record<string, { name: string; status: string; color: string; revenue: string; conversion: number }[]> = {
  phones: [
    { name: 'Zeta S22', status: 'Agotado', color: 'primary', revenue: '$12.5k', conversion: 24 },
    { name: 'Zeta 13 Pro', status: 'Disponible', color: 'success', revenue: '$45k', conversion: -18 },
    { name: 'Zeta 9 Pro', status: 'Próximamente', color: 'warning', revenue: '$98.2k', conversion: 55 },
    { name: 'Zeta Lite', status: 'Disponible', color: 'success', revenue: '$210k', conversion: 8 },
  ],
  laptops: [
    { name: 'Zeta Book 14', status: 'Disponible', color: 'success', revenue: '$80k', conversion: 12 },
    { name: 'Zeta Book Pro', status: 'Agotado', color: 'primary', revenue: '$140k', conversion: -6 },
    { name: 'Zeta Air', status: 'Disponible', color: 'success', revenue: '$65k', conversion: 31 },
  ],
  gaming: [
    { name: 'Control Zeta', status: 'Disponible', color: 'success', revenue: '$18k', conversion: 15 },
    { name: 'Consola Zeta X', status: 'Próximamente', color: 'warning', revenue: '$320k', conversion: 42 },
  ],
}
const rows = computed(() => data[tab.value] ?? [])
const image = computed(() => tabs.find(t => t.key === tab.value)!.image)
</script>

<template>
  <ZCard title="Principales fuentes de referidos" subtitle="Número de ventas" :more="['Últimos 28 días', 'Último mes', 'Último año']" class="h-100">
    <VCardText>
      <div class="d-flex flex-wrap ga-4">
        <button
          v-for="t in tabs"
          :key="t.key"
          type="button"
          class="z-ref-tab"
          :class="{ 'is-active': tab === t.key }"
          @click="tab = t.key"
        >
          <img :src="t.image" alt="" height="48">
        </button>
        <button type="button" class="z-ref-tab z-ref-tab--add"><VIcon icon="plus" /></button>
      </div>
    </VCardText>

    <VTable class="text-no-wrap">
      <thead>
        <tr>
          <th>Imagen</th><th>Nombre</th><th class="text-end">Estado</th><th class="text-end">Ingresos</th><th class="text-end">Conversión</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in rows" :key="r.name">
          <td><VAvatar rounded size="34" variant="tonal" color="secondary"><img :src="image" alt="" width="26"></VAvatar></td>
          <td class="text-high-emphasis">{{ r.name }}</td>
          <td class="text-end"><VChip size="small" :color="r.color" variant="tonal">{{ r.status }}</VChip></td>
          <td class="text-end text-high-emphasis font-weight-medium">{{ r.revenue }}</td>
          <td class="text-end font-weight-medium" :class="r.conversion > 0 ? 'text-success' : 'text-error'">
            {{ r.conversion > 0 ? '+' : '' }}{{ r.conversion }}%
          </td>
        </tr>
      </tbody>
    </VTable>
  </ZCard>
</template>

<style scoped>
.z-ref-tab {
  display: grid;
  place-items: center;
  inline-size: 110px;
  block-size: 94px;
  border: 1px dashed rgba(var(--v-theme-on-surface), .22);
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
  transition: border-color .2s;
}
.z-ref-tab.is-active { border: 2px solid rgb(var(--v-theme-primary)); }
.z-ref-tab--add .v-icon { padding: 4px; border-radius: 6px; background: rgba(var(--v-theme-on-surface), .08); }
</style>
