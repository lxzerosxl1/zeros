<script setup lang="ts">
const channels = [
  { name: 'Búsqueda orgánica', type: 'Motores de búsqueda', icon: 'search', color: 'primary', value: '12.348', change: 12 },
  { name: 'Redes sociales', type: 'Publicaciones', icon: 'share-2', color: 'info', value: '8.450', change: 32 },
  { name: 'Correo', type: 'Campañas', icon: 'mail', color: 'warning', value: '350', change: -18 },
  { name: 'Referidos', type: 'Sitios aliados', icon: 'link', color: 'success', value: '25.566', change: 45 },
  { name: 'Directo', type: 'Visitas directas', icon: 'mouse-pointer-click', color: 'secondary', value: '4.120', change: 8 },
]
</script>

<template>
  <ZCard title="Visitas por canal" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText>
      <div class="d-flex align-center ga-2">
        <h4 class="text-h4">$24.895</h4>
        <ZTrend :value="62" class="text-body-1" />
      </div>
      <div class="text-body-1 mb-5">visitas del último año</div>

      <div class="d-flex flex-column ga-4">
        <div v-for="ch in channels" :key="ch.name" class="d-flex align-center ga-3">
          <VAvatar size="34" rounded variant="tonal" :color="ch.color" :icon="ch.icon" />
          <div class="flex-grow-1 min-w-0">
            <div class="text-body-1 text-high-emphasis text-truncate">{{ ch.name }}</div>
            <div class="text-body-2">{{ ch.type }}</div>
          </div>
          <span class="text-body-1 text-high-emphasis">{{ ch.value }}</span>
          <VChip size="small" variant="tonal" :color="ch.change >= 0 ? 'success' : 'error'" class="crm-chip">
            {{ ch.change >= 0 ? '+' : '' }}{{ ch.change }}%
          </VChip>
        </div>
      </div>
    </VCardText>
  </ZCard>
</template>

<style scoped>
.crm-chip { min-inline-size: 52px; justify-content: center; }
.min-w-0 { min-inline-size: 0; }
</style>
