<script setup lang="ts">
import FlagIcon from '@/components/FlagIcon.vue'

const rows = [
  { code: 'co', country: 'Colombia', subs: '22.450', pct: 22.5 },
  { code: 'pe', country: 'Perú', subs: '18.568', pct: 18.5 },
  { code: 'cl', country: 'Chile', subs: '8.457', pct: -8.3 },
  { code: 'ar', country: 'Argentina', subs: '2.850', pct: 15.2 },
  { code: 'ec', country: 'Ecuador', subs: '1.930', pct: -12.6 },
  { code: 'bo', country: 'Bolivia', subs: '852', pct: -2.4 },
] as const
</script>

<template>
  <ZCard title="Suscriptores por país" :more="['Últimos 28 días', 'Último mes', 'Último año']" class="h-100">
    <VTable class="text-no-wrap z-table-tight">
      <thead>
        <tr><th>Países</th><th class="text-end">Suscriptores</th><th class="text-end">Porcentaje</th></tr>
      </thead>
      <tbody>
        <tr v-for="r in rows" :key="r.code">
          <td>
            <div class="d-flex align-center ga-3 py-2">
              <FlagIcon :code="r.code" :size="30" />
              <span class="text-high-emphasis">{{ r.country }}</span>
            </div>
          </td>
          <td class="text-end">{{ r.subs }}</td>
          <td class="text-end font-weight-medium" :class="r.pct > 0 ? 'text-success' : 'text-error'">
            {{ r.pct > 0 ? '+' : '' }}{{ r.pct }}%
          </td>
        </tr>
      </tbody>
    </VTable>
  </ZCard>
</template>

<style scoped>
.z-table-tight :deep(th), .z-table-tight :deep(td) { padding-inline: 12px !important; }
.z-table-tight :deep(th:first-child), .z-table-tight :deep(td:first-child) { padding-inline-start: 20px !important; }
</style>
