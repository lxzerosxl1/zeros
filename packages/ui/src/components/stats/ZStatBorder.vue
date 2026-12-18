<script setup lang="ts">
/** Estadística con borde inferior de color (resalta al pasar el mouse).
 *  <ZStatBorder title="Vehículos en ruta" value="42" :change="18.2" icon="truck" color="primary" /> */
withDefaults(defineProps<{ title: string; value: string | number; change?: number; caption?: string; icon: string; color?: string }>(), {
  color: 'primary',
  caption: 'que la semana pasada',
})
</script>

<template>
  <VCard class="z-stat z-stat-border" :style="{ '--z-stat-color': `var(--v-theme-${color})` }">
    <VCardText>
      <div class="d-flex align-center ga-4 mb-2">
        <VAvatar rounded variant="tonal" :color="color" size="40"><VIcon :icon="icon" size="24" /></VAvatar>
        <h4 class="text-h4">{{ value }}</h4>
      </div>
      <h6 class="text-body-1 text-high-emphasis mb-0">{{ title }}</h6>
      <div v-if="change !== undefined" class="d-flex align-center ga-2">
        <span class="text-high-emphasis text-body-2 font-weight-medium">{{ change >= 0 ? '+' : '' }}{{ change }}%</span>
        <span class="text-caption text-disabled">{{ caption }}</span>
      </div>
    </VCardText>
  </VCard>
</template>
