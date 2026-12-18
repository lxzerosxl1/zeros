<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

/**
 * Mapa interactivo basado en Leaflet (licencia BSD-2).
 *   <ZMap :center="[-12.1, -77.03]" :zoom="13" :markers="vehiculos" :routes="rutas" @marker-click="ver" />
 *
 * - `markers`: `{ id, lat, lng, html?, title?, active? }`. `html` es el contenido del
 *   marcador (por defecto un punto); el activo se resalta.
 * - `routes`: `{ id, points: [lat, lng][], color? }` (color del tema: primary, success…).
 * - `tileUrl` / `attribution`: proveedor de mapas. Por defecto OpenStreetMap; para
 *   producción con mucho tráfico usa un proveedor propio o con licencia (su política
 *   de uso no permite cargas intensivas).
 * - Los mosaicos se muestran en escala de grises y se invierten en el tema oscuro.
 * - Expone `flyTo(lat, lng, zoom?)`, `fitRoutes()` y `map` (instancia de Leaflet).
 */
export interface ZMapMarker {
  id: string | number
  lat: number
  lng: number
  html?: string
  title?: string
  active?: boolean
}
export interface ZMapRoute {
  id: string | number
  points: [number, number][]
  color?: string
}

const props = withDefaults(defineProps<{
  center: [number, number]
  zoom?: number
  markers?: ZMapMarker[]
  routes?: ZMapRoute[]
  height?: number | string
  tileUrl?: string
  attribution?: string
}>(), {
  zoom: 13,
  markers: () => [],
  routes: () => [],
  height: '100%',
  tileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution: '&copy; colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
})
const emit = defineEmits<{ 'marker-click': [id: ZMapMarker['id']] }>()

const el = ref<HTMLElement>()
const map = shallowRef<L.Map>()
const markerLayers = new Map<ZMapMarker['id'], L.Marker>()
let routeLayer: L.LayerGroup | null = null
let resize: ResizeObserver | null = null

const themeColor = (name = 'primary') => `rgb(var(--v-theme-${name}))`
const icon = (m: ZMapMarker) => L.divIcon({
  className: `z-map-marker${m.active ? ' is-active' : ''}`,
  html: m.html ?? '<span class="z-map-marker__dot"></span>',
  iconSize: [40, 40],
  iconAnchor: [20, 20],
})

function syncMarkers() {
  const m = map.value
  if (!m) return
  const ids = new Set(props.markers.map(x => x.id))
  for (const [id, layer] of markerLayers) {
    if (!ids.has(id)) {
      layer.remove()
      markerLayers.delete(id)
    }
  }
  for (const mk of props.markers) {
    let layer = markerLayers.get(mk.id)
    if (!layer) {
      layer = L.marker([mk.lat, mk.lng], { icon: icon(mk), title: mk.title, keyboard: true, riseOnHover: true })
        .on('click', () => emit('marker-click', mk.id))
        .addTo(m)
      markerLayers.set(mk.id, layer)
    }
    else {
      layer.setLatLng([mk.lat, mk.lng])
      layer.setIcon(icon(mk))
      layer.setZIndexOffset(mk.active ? 1000 : 0)
    }
  }
}

function syncRoutes() {
  const m = map.value
  if (!m) return
  routeLayer?.remove()
  routeLayer = L.layerGroup(props.routes.map(r =>
    L.polyline(r.points, { color: themeColor(r.color), weight: 4, opacity: 0.85, lineCap: 'round' }))).addTo(m)
}

function fitRoutes() {
  const pts = props.routes.flatMap(r => r.points)
  if (pts.length) map.value?.fitBounds(L.latLngBounds(pts), { padding: [40, 40] })
}

onMounted(() => {
  map.value = L.map(el.value!, { zoomControl: true, attributionControl: true }).setView(props.center, props.zoom)
  map.value.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>')
  L.tileLayer(props.tileUrl, { attribution: props.attribution, maxZoom: 19 }).addTo(map.value)
  syncRoutes()
  syncMarkers()
  // Si el contenedor cambia de tamaño (menú lateral, responsive) Leaflet debe recalcular
  resize = new ResizeObserver(() => map.value?.invalidateSize())
  resize.observe(el.value!)
})
onBeforeUnmount(() => {
  resize?.disconnect()
  map.value?.remove()
})

watch(() => props.markers, syncMarkers, { deep: true })
watch(() => props.routes, syncRoutes, { deep: true })

defineExpose({
  flyTo: (lat: number, lng: number, zoom?: number) => map.value?.flyTo([lat, lng], zoom ?? map.value.getZoom(), { duration: 0.8 }),
  fitRoutes,
  map,
})
</script>

<template>
  <div ref="el" class="z-map" :style="{ height: typeof height === 'number' ? `${height}px` : height }" />
</template>
