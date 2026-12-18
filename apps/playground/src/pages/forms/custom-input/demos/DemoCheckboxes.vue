<script setup lang="ts">
import { ref } from 'vue'
import type { ZChoiceItem } from '@zeros/ui'

const items: ZChoiceItem[] = [
  { value: 'discount', title: 'Descuento', subtitle: '20%', desc: '¡Obtén 20% de descuento en tu próxima compra!' },
  { value: 'updates', title: 'Novedades', subtitle: 'Gratis', desc: 'Recibe novedades sobre productos relacionados.' },
]

const selected = ref(['discount'])
</script>

<template>
  <ZCustomCheckboxes v-model="selected" :items="items" :grid="{ cols: 12, sm: 6 }" />
</template>
