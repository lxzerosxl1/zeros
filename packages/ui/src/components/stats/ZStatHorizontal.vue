<script setup lang="ts">
import ZTrend from './ZTrend.vue'

/** Estadística compacta: ícono a la izquierda, valor, tendencia y título.
 *  <ZStatHorizontal title="Clientes nuevos" value="$2.856" :change="-8.1" icon="user-star" color="primary" /> */
withDefaults(defineProps<{ title: string; value: string | number; change?: number; icon: string; color?: string }>(), { color: 'primary' })
</script>

<template>
  <VCard class="z-stat">
    <VCardText class="d-flex align-center">
      <VAvatar rounded="lg" variant="tonal" :color="color" size="40" class="me-4">
        <VIcon :icon="icon" size="24" />
      </VAvatar>
      <div>
        <div class="d-flex align-center flex-wrap ga-2">
          <h5 class="text-h5">{{ value }}</h5>
          <ZTrend v-if="change !== undefined" :value="change" class="text-body-2" />
        </div>
        <div class="text-body-2">{{ title }}</div>
      </div>
    </VCardText>
  </VCard>
</template>
