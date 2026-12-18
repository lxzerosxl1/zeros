<script setup lang="ts">
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart, LineChart, PieChart, RadarChart } from 'echarts/charts'
import {
  GraphicComponent, GridComponent, LegendComponent, MarkLineComponent, RadarComponent, TooltipComponent,
} from 'echarts/components'
import type { EChartsOption } from 'echarts'
import VChart from 'vue-echarts'
import { useChartColors } from '../charts/useChartColors'

use([
  CanvasRenderer, BarChart, LineChart, PieChart, RadarChart,
  GridComponent, TooltipComponent, LegendComponent, RadarComponent, MarkLineComponent, GraphicComponent,
])

/**
 * Gráfico de Zeros basado en Apache ECharts (Apache-2.0).
 *   <ZChart :option="option" height="240" />
 * Aplica automáticamente los colores y la tipografía del tema; `option` es una
 * opción normal de ECharts (https://echarts.apache.org/en/option.html).
 */
const props = withDefaults(defineProps<{ option: EChartsOption; height?: number | string }>(), { height: 240 })

const colors = useChartColors()

// Tema construido a partir de los tokens del framework
const theme = computed(() => {
  const c = colors.value
  const axis = {
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: c.textMuted, fontSize: 13 },
    splitLine: { lineStyle: { color: c.border, type: 'dashed' } },
  }
  return {
    color: [c.primary, c.success, c.warning, c.info, c.error, c.secondary],
    backgroundColor: 'transparent',
    textStyle: { fontFamily: 'Inter, sans-serif', color: c.textMuted },
    categoryAxis: { ...axis, splitLine: { show: false } },
    valueAxis: axis,
    legend: { textStyle: { color: c.text, fontSize: 13 }, icon: 'circle', itemWidth: 10, itemHeight: 10 },
    tooltip: {
      backgroundColor: c.surface,
      borderWidth: 0,
      padding: [8, 12],
      textStyle: { color: c.text, fontSize: 13 },
      extraCssText: 'box-shadow: 0 4px 14px rgba(42,47,58,.16); border-radius: 6px;',
    },
  }
})

const style = computed(() => ({ height: typeof props.height === 'number' ? `${props.height}px` : props.height }))
</script>

<template>
  <VChart :option="option" :theme="theme" :style="style" autoresize class="z-chart" />
</template>
