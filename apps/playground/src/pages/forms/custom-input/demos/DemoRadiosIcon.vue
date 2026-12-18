<script setup lang="ts">
import { ref } from 'vue'
import type { ZChoiceItem } from '@zeros/ui'

const items: ZChoiceItem[] = [
  { value: 'starter', title: 'Inicial', desc: 'Un comienzo simple para todos.', icon: 'rocket' },
  { value: 'standard', title: 'Estándar', desc: 'Para pequeñas y medianas empresas.', icon: 'user' },
  { value: 'enterprise', title: 'Empresa', desc: 'Solución para grandes organizaciones.', icon: 'crown' },
]

const selected = ref('starter')
</script>

<template>
  <ZCustomRadios v-model="selected" :items="items" :grid="{ cols: 12, sm: 4 }" />
</template>
