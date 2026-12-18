<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const topics: [string, number, string][] = [
  ['Diseño UI', 35, 'primary'], ['Diseño UX', 20, 'info'], ['Música', 14, 'success'],
  ['Animación', 12, 'secondary'], ['Vue', 10, 'error'], ['SEO', 9, 'warning'],
]

const option = computed<EChartsOption>(() => {
  const c = colors.value as unknown as Record<string, string>
  return {
    grid: { left: 0, right: 8, top: 0, bottom: 0, containLabel: true },
    tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
    xAxis: { type: 'value', max: 35, interval: 7, axisLabel: { formatter: '{value}%' }, splitLine: { show: true, lineStyle: { type: 'dashed', color: c.border } } },
    yAxis: { type: 'category', inverse: true, data: topics.map((_, i) => String(topics.length - i)) },
    series: [{
      type: 'bar',
      barWidth: 22,
      data: topics.map(t => ({ value: t[1], name: t[0], itemStyle: { color: c[t[2]], borderRadius: 4 } })),
      label: { show: true, position: 'inside', formatter: '{b}', color: '#fff', fontSize: 12, fontWeight: 500 },
    }],
  }
})
</script>

<template>
  <ZCard title="Temas que te interesan" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText>
      <VRow>
        <VCol cols="12" sm="7"><ZChart :option="option" :height="270" /></VCol>
        <VCol cols="12" sm="5" class="d-flex align-center">
          <div class="z-topic-grid">
            <div v-for="t in topics" :key="t[0]" class="d-flex ga-2">
              <VIcon icon="circle" :color="t[2]" size="10" class="z-fill mt-2" />
              <div>
                <div class="text-body-2">{{ t[0] }}</div>
                <div class="text-h5">{{ t[1] }}%</div>
              </div>
            </div>
          </div>
        </VCol>
      </VRow>
    </VCardText>
  </ZCard>
</template>

<style scoped>
.z-topic-grid { display: grid; grid-template-columns: repeat(2, minmax(100px, 1fr)); gap: 24px 16px; inline-size: 100%; }
</style>
