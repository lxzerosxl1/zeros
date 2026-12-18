<script setup lang="ts">
import type { Component } from 'vue'

withDefaults(defineProps<{
  demos: { title: string; desc: string; component: Component; code: string; md?: number }[]
  /** Ancho de columna en md (12 = una demo por fila). */
  md?: number | string
  /** Demos a sangre (tablas): la descripción va arriba y el contenido llega a los bordes. */
  flush?: boolean
}>(), { md: 6 })

/** Convierte `texto` en <code>texto</code> (escapando el HTML). */
const fmt = (s: string) => s
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/`([^`]+)`/g, '<code class="z-inline-code">$1</code>')
</script>

<template>
  <VRow>
    <VCol v-for="d in demos" :key="d.title" cols="12" :md="d.md ?? md">
      <ZCodeCard :title="d.title" :code="d.code" :flush="flush">
        <template #intro><p :class="flush ? 'mb-0' : 'mb-4'" v-html="fmt(d.desc)" /></template>
        <component :is="d.component" />
      </ZCodeCard>
    </VCol>
  </VRow>
</template>
