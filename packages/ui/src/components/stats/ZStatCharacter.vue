<script setup lang="ts">
/** Estadística con ilustración de personaje a la derecha.
 *  <ZStatCharacter title="Calificaciones" chip="Año 2026" value="8.14k" :change="15.6" :image="img" /> */
withDefaults(defineProps<{ title: string; chip?: string; chipColor?: string; value: string | number; change?: number; image: string }>(), { chipColor: 'primary' })
</script>

<template>
  <VCard class="z-stat z-stat-character">
    <VCardText class="pe-0">
      <h6 class="text-h6 mb-2">{{ title }}</h6>
      <VChip v-if="chip" size="small" :color="chipColor" variant="tonal" class="mb-6">{{ chip }}</VChip>
      <div class="d-flex align-center ga-2">
        <h4 class="text-h4">{{ value }}</h4>
        <span v-if="change !== undefined" class="text-body-2" :class="change >= 0 ? 'text-success' : 'text-error'">
          {{ change >= 0 ? '+' : '' }}{{ change }}%
        </span>
      </div>
    </VCardText>
    <img :src="image" alt="" class="z-stat-character__img">
  </VCard>
</template>
