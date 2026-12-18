<script setup lang="ts">
import ZMoreMenu, { type ZMoreMenuItem } from './ZMoreMenu.vue'

/**
 * Tarjeta de Zeros.
 *   <ZCard title="Transacciones" subtitle="Últimos 30 días" :more="['Actualizar', 'Compartir']">
 *     ...contenido...
 *   </ZCard>
 * Slots: default, append (reemplaza el menú), title, subtitle.
 */
defineProps<{
  title?: string
  subtitle?: string
  more?: (string | ZMoreMenuItem)[]
}>()

const emit = defineEmits<{ 'select:more': [value: string | number] }>()
</script>

<template>
  <VCard class="z-card">
    <VCardItem v-if="title || subtitle || $slots.title || $slots.append || more?.length">
      <VCardTitle v-if="title || $slots.title">
        <slot name="title">{{ title }}</slot>
      </VCardTitle>
      <VCardSubtitle v-if="subtitle || $slots.subtitle">
        <slot name="subtitle">{{ subtitle }}</slot>
      </VCardSubtitle>
      <template v-if="$slots.append || more?.length" #append>
        <slot name="append">
          <ZMoreMenu :items="more!" @select="v => emit('select:more', v)" />
        </slot>
      </template>
    </VCardItem>
    <slot />
  </VCard>
</template>
