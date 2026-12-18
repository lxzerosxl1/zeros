<script setup lang="ts">
import { computed } from 'vue'

export interface ZAvatarGroupItem {
  image?: string
  text?: string
  icon?: string
  color?: string
  /** Texto del tooltip. */
  title?: string
}

/**
 * Grupo de avatares superpuestos. Al pasar el mouse cada avatar se eleva.
 * Con `max` se muestran solo esos avatares y un contador "+N" con el resto.
 *
 * <ZAvatarGroup :items="usuarios" :max="5" />
 * También acepta avatares en el slot por defecto: <ZAvatarGroup><ZAvatar .../></ZAvatarGroup>
 */
const props = withDefaults(defineProps<{
  items?: ZAvatarGroupItem[]
  max?: number
  size?: number | string
  /** Mostrar tooltip con `title` en cada avatar. */
  tooltip?: boolean
}>(), { items: () => [], size: 40, tooltip: true })

const visible = computed(() => (props.max ? props.items.slice(0, props.max) : props.items))
const rest = computed(() => props.items.length - visible.value.length)
</script>

<template>
  <div class="z-avatar-group">
    <slot />
    <VTooltip v-for="(item, i) in visible" :key="i" :disabled="!tooltip || !item.title" :text="item.title">
      <template #activator="{ props: act }">
        <VAvatar v-bind="act" :size="size" :color="item.color" :icon="item.image ? undefined : item.icon" :text="item.image ? undefined : item.text">
          <!-- `eager`: los avatares son pequeños; evita que se queden sin cargar dentro de VTimeline/VWindow -->
          <VImg v-if="item.image" :src="item.image" eager cover />
        </VAvatar>
      </template>
    </VTooltip>
    <VAvatar v-if="rest > 0" :size="size" class="z-avatar-group__rest">+{{ rest }}</VAvatar>
  </div>
</template>
