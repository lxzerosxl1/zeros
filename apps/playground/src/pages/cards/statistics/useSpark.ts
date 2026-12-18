import type { EChartsOption } from '@zeros/ui'

/** Línea pequeña sin ejes (sparkline). */
export function sparkLine(data: number[], color: string, opts: { smooth?: boolean; area?: string; endDot?: boolean; dashedGrid?: string } = {}): EChartsOption {
  return {
    grid: { left: 4, right: 8, top: 10, bottom: 4 },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category', boundaryGap: false, data: data.map((_, i) => String(i)),
      axisLabel: { show: false },
      splitLine: opts.dashedGrid ? { show: true, lineStyle: { type: 'dashed', color: opts.dashedGrid } } : { show: false },
    },
    yAxis: { type: 'value', show: false },
    series: [{
      type: 'line',
      smooth: opts.smooth ?? true,
      data: opts.endDot ? data.map((v, i) => (i === data.length - 1 ? { value: v, symbolSize: 10 } : v)) : data,
      symbol: 'circle',
      symbolSize: 0,
      itemStyle: { color: '#fff', borderColor: color, borderWidth: 3 },
      lineStyle: { width: 3, color },
      ...(opts.area ? { areaStyle: { color: opts.area } } : {}),
    }],
  }
}

/** Dona con texto en el centro. */
export function donut(values: number[], colors: string[], center: string, centerColor: string, radius: [string, string] = ['70%', '88%']): EChartsOption {
  return {
    graphic: [{ type: 'text', left: 'center', top: 'middle', style: { text: center, fontSize: 15, fontWeight: 500, fill: centerColor, fontFamily: 'Inter' } }],
    series: [{ type: 'pie', radius, padAngle: 2, itemStyle: { borderRadius: 2 }, label: { show: false }, silent: true, data: values.map((v, i) => ({ value: v, itemStyle: { color: colors[i] } })) }],
  }
}
