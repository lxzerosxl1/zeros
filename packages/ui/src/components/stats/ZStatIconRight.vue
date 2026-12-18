<script setup lang="ts">
/** Estadística con el ícono a la derecha.
 *  <ZStatIconRight title="Sesiones" value="21.459" :change="29" subtitle="Usuarios totales" icon="users" /> */
withDefaults(defineProps<{ title: string; value: string | number; change?: number; subtitle?: string; icon: string; color?: string }>(), { color: 'primary' })
</script>

<template>
  <VCard class="z-stat">
    <VCardText class="d-flex justify-space-between">
      <div class="d-flex flex-column ga-1">
        <span class="text-body-1 text-high-emphasis">{{ title }}</span>
        <div class="d-flex align-center ga-2">
          <h4 class="text-h4">{{ value }}</h4>
          <span v-if="change !== undefined" class="text-body-1" :class="change >= 0 ? 'text-success' : 'text-error'">
            ({{ change >= 0 ? '+' : '' }}{{ change }}%)
          </span>
        </div>
        <span v-if="subtitle" class="text-body-2">{{ subtitle }}</span>
      </div>
      <VAvatar rounded="lg" variant="tonal" :color="color" size="42">
        <VIcon :icon="icon" size="26" />
      </VAvatar>
    </VCardText>
  </VCard>
</template>
