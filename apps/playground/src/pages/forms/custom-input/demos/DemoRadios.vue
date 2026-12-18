<script setup lang="ts">
import { ref } from 'vue'
import type { ZChoiceItem } from '@zeros/ui'

const items: ZChoiceItem[] = [
  { value: 'basic', title: 'Básico', subtitle: '$10.000', desc: '2 proyectos con 2 miembros del equipo.' },
  { value: 'premium', title: 'Premium', subtitle: '$50.000', desc: '8 proyectos con 8 miembros del equipo.' },
]

const selected = ref('basic')
</script>

<template>
  <ZCustomRadios v-model="selected" :items="items" :grid="{ cols: 12, sm: 6 }" />
</template>
