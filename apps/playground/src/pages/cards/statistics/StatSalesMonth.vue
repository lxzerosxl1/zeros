<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors } from '@zeros/ui'
import { sparkLine } from './useSpark'

const c = useChartColors()
const option = computed(() => sparkLine([30, 42, 34, 46, 28, 30, 50, 52], c.value.primary, { smooth: false }))
</script>

<template>
  <VCard class="h-100">
    <VCardItem><VCardTitle>Ventas del mes</VCardTitle></VCardItem>
    <VCardText>
      <div class="text-body-1">Ventas totales este mes</div>
      <h5 class="text-h5 mb-2">$28.450</h5>
      <ZChart :option="option" :height="90" />
    </VCardText>
  </VCard>
</template>
