<script setup lang="ts">
import { ref } from 'vue'

type Variant = 'elevated' | 'tonal' | 'text' | 'outlined' | 'flat'
const options: { variant: Variant; label: string; color?: string; location: string; text: string }[] = [
  { variant: 'elevated', label: 'Default', location: 'top start', text: 'Tus cambios se guardaron.' },
  { variant: 'tonal', label: 'Tonal', color: 'primary', location: 'top end', text: 'Hay una nueva versión disponible.' },
  { variant: 'text', label: 'Text', color: 'primary', location: 'end center', text: 'Sincronizando tus archivos...' },
  { variant: 'outlined', label: 'Outlined', color: 'error', location: 'bottom end', text: 'No se pudo enviar el formulario.' },
  { variant: 'flat', label: 'Flat', color: 'error', location: 'bottom start', text: 'Se perdió la conexión.' },
]
const open = ref<Record<Variant, boolean>>({ elevated: false, tonal: false, text: false, outlined: false, flat: false })
</script>

<template>
  <div class="z-space-x">
    <VBtn v-for="o in options" :key="o.variant" @click="open[o.variant] = true">{{ o.label }}</VBtn>
  </div>
  <VSnackbar
    v-for="o in options"
    :key="o.variant"
    v-model="open[o.variant]"
    :variant="o.variant"
    :color="o.color"
    :location="o.location as any"
  >
    {{ o.text }}
  </VSnackbar>
</template>
