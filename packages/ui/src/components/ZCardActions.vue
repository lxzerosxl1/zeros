<script setup lang="ts">
import { ref, watch } from 'vue'

/**
 * Tarjeta con acciones en el encabezado: contraer, actualizar y quitar.
 *   <ZCardActions title="Ventas" action-collapse action-refresh action-remove @refresh="cargar">
 *     …contenido…
 *   </ZCardActions>
 *
 * - `@refresh(done)`: se muestra la capa de carga hasta que llames a `done()`.
 *   Si nadie escucha el evento, la capa se quita sola a los 1,5 s (útil para demos).
 * - `v-model:loading`: controla la capa de carga desde afuera (p. ej. carga inicial).
 * - `v-model:collapsed` y `@remove` están disponibles si necesitas reaccionar.
 * - Slots: default, `before-actions`, `after-actions`, `title`, `subtitle`.
 */
const props = withDefaults(defineProps<{
  title?: string
  subtitle?: string
  actionCollapse?: boolean
  actionRefresh?: boolean
  actionRemove?: boolean
  /** Si existe, se usa en lugar del tiempo automático: llámalo con `done` al terminar. */
  onRefresh?: (done: () => void) => void
}>(), {})

const emit = defineEmits<{ remove: [] }>()
const loading = defineModel<boolean>('loading', { default: false })
const collapsed = defineModel<boolean>('collapsed', { default: false })
const removed = ref(false)

function refresh() {
  loading.value = true
  const done = () => (loading.value = false)
  if (props.onRefresh) props.onRefresh(done)
  else setTimeout(done, 1500)
}
function remove() {
  removed.value = true
  emit('remove')
}
watch(loading, v => v && (collapsed.value = false))
</script>

<template>
  <VFadeTransition>
    <VCard v-if="!removed" class="z-card-actions" :class="{ 'is-collapsed': collapsed }">
      <VCardItem>
        <VCardTitle v-if="title || $slots.title"><slot name="title">{{ title }}</slot></VCardTitle>
        <VCardSubtitle v-if="subtitle || $slots.subtitle"><slot name="subtitle">{{ subtitle }}</slot></VCardSubtitle>
        <template #append>
          <div class="d-flex align-center ga-1">
            <slot name="before-actions" />
            <VBtn v-if="actionCollapse" icon variant="text" size="small" color="default" :aria-label="collapsed ? 'Expandir' : 'Contraer'"
              :aria-expanded="!collapsed" @click="collapsed = !collapsed">
              <VIcon icon="chevron-up" size="20" class="z-card-actions__chevron" />
            </VBtn>
            <VBtn v-if="actionRefresh" icon variant="text" size="small" color="default" aria-label="Actualizar" :disabled="loading" @click="refresh">
              <VIcon icon="refresh-cw" size="20" />
            </VBtn>
            <VBtn v-if="actionRemove" icon variant="text" size="small" color="default" aria-label="Quitar tarjeta" @click="remove">
              <VIcon icon="x" size="20" />
            </VBtn>
            <slot name="after-actions" />
          </div>
        </template>
      </VCardItem>

      <VExpandTransition>
        <div v-show="!collapsed">
          <slot />
        </div>
      </VExpandTransition>

      <!-- Capa de carga -->
      <VOverlay :model-value="loading" contained persistent class="z-card-actions__overlay" scrim="on-surface">
        <VProgressCircular indeterminate color="primary" size="36" width="3" />
      </VOverlay>
    </VCard>
  </VFadeTransition>
</template>
