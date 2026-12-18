/**
 * Tipos de gráfico adicionales para ZChart, en un punto de entrada aparte para no
 * engordar el bundle principal. Basta con importarlo una vez en la página que los use:
 *   import '@zeros/ui/chart-types'
 * Agrega: dispersión y burbujas (scatter), velas (candlestick), mapa de calor (heatmap),
 * coordenadas polares (barras radiales) y visualMap (escala de colores con leyenda).
 */
import { use } from 'echarts/core'
import { CandlestickChart, HeatmapChart, ScatterChart } from 'echarts/charts'
import { PolarComponent, VisualMapComponent } from 'echarts/components'

use([ScatterChart, CandlestickChart, HeatmapChart, PolarComponent, VisualMapComponent])
