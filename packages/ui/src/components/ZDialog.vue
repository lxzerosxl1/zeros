<script setup lang="ts">
import { computed, useSlots } from 'vue'

/**
 * Diálogo de Zeros: VDialog + VCard con título, botón de cierre y zona de acciones.
 * Acepta todas las props de VDialog (persistent, scrollable, fullscreen, max-width...).
 *
 * <ZDialog v-model="open" title="Mi diálogo" size="sm">
 *   <template #activator="{ props }"><VBtn v-bind="props">Abrir</VBtn></template>
 *   Contenido...
 *   <template #actions="{ close }"><VBtn @click="close">Aceptar</VBtn></template>
 * </ZDialog>
 */
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  title?: string
  /** Texto bajo el título. */
  subtitle?: string
  /** Centra el encabezado y las acciones (estilo de los diálogos de ejemplo). */
  centered?: boolean
  /** Muestra la X en la esquina superior derecha. */
  closable?: boolean
  /** Ancho predefinido: sm 565px · md 700px · lg 900px · xl 1150px. También puedes usar max-width. */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Contenido con scroll entre separadores (título y acciones fijos). */
  scrollable?: boolean
}>(), { closable: true })

const model = defineModel<boolean>({ default: false })
const slots = useSlots()
const close = () => (model.value = false)
const sizes = { sm: 565, md: 700, lg: 900, xl: 1150 }
const maxWidth = computed(() => (props.size ? sizes[props.size] : undefined))
const hasHeader = computed(() => !!props.title || !!slots.title)
</script>

<template>
  <VDialog v-model="model" :max-width="maxWidth" :scrollable="scrollable" v-bind="$attrs" class="z-dialog" :class="{ 'z-dialog--centered': centered }">
    <template v-if="$slots.activator" #activator="activator">
      <slot name="activator" v-bind="activator" />
    </template>

    <VCard>
      <VBtn v-if="closable" icon="x" variant="text" class="z-dialog__close" aria-label="Cerrar" @click="close" />

      <VCardItem v-if="hasHeader" :class="{ 'pe-14': closable && !centered, 'px-14': closable && centered }">
        <VCardTitle><slot name="title">{{ title }}</slot></VCardTitle>
        <VCardSubtitle v-if="subtitle || $slots.subtitle"><slot name="subtitle">{{ subtitle }}</slot></VCardSubtitle>
      </VCardItem>

      <VDivider v-if="scrollable" class="mt-4" />
      <VCardText><slot :close="close" /></VCardText>
      <VDivider v-if="scrollable && $slots.actions" />

      <VCardText v-if="$slots.actions" class="z-dialog__actions" :class="{ 'pt-4': scrollable }">
        <slot name="actions" :close="close" />
      </VCardText>
    </VCard>
  </VDialog>
</template>
