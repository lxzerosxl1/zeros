<script setup lang="ts">
import { computed } from 'vue'
import { useZerosTheme, type ZThemePreference } from '../../composables/useZerosTheme'

/** Botón para elegir el tema: Sistema, Claro u Oscuro (se recuerda la elección). */
const { preference, setPreference } = useZerosTheme()

const options: { value: ZThemePreference; title: string; icon: string }[] = [
  { value: 'system', title: 'Sistema', icon: 'monitor' },
  { value: 'light', title: 'Claro', icon: 'sun' },
  { value: 'dark', title: 'Oscuro', icon: 'moon' },
]
const current = computed(() => options.find(o => o.value === preference.value) ?? options[1]!)
</script>

<template>
  <VMenu location="bottom end" offset="12">
    <template #activator="{ props }">
      <VBtn v-bind="props" :icon="current.icon" variant="text" color="default" aria-label="Cambiar tema">
        <VIcon :icon="current.icon" />
        <VTooltip activator="parent" location="bottom">Tema: {{ current.title }}</VTooltip>
      </VBtn>
    </template>
    <VList min-width="160" class="z-theme-switcher">
      <VListItem
        v-for="o in options"
        :key="o.value"
        :prepend-icon="o.icon"
        :title="o.title"
        :active="preference === o.value"
        color="primary"
        @click="setPreference(o.value)"
      />
    </VList>
  </VMenu>
</template>
