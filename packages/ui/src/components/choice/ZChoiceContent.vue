<script setup lang="ts">
import type { ZChoiceItem, ZChoiceLayout } from './types'

/** Contenido interno de una tarjeta de opción (uso interno del framework). */
defineProps<{ item: ZChoiceItem; layout: ZChoiceLayout }>()
</script>

<template>
  <!-- Imagen -->
  <img v-if="layout === 'image'" :src="item.image" :alt="item.title ?? String(item.value)" class="z-choice__image">

  <!-- Ícono -->
  <template v-else-if="layout === 'icon'">
    <VIcon v-if="item.icon" :icon="item.icon" size="28" class="z-choice__icon" />
    <span v-if="item.title" class="z-choice__title">{{ item.title }}</span>
    <span v-if="item.desc" class="z-choice__desc z-choice__desc--clamp">{{ item.desc }}</span>
  </template>

  <!-- Básico -->
  <div v-else class="z-choice__body">
    <div class="z-choice__header">
      <span class="z-choice__title">{{ item.title }}</span>
      <span v-if="item.subtitle" class="z-choice__subtitle">{{ item.subtitle }}</span>
    </div>
    <span v-if="item.desc" class="z-choice__desc">{{ item.desc }}</span>
  </div>
</template>
