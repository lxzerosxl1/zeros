<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { useDisplay } from 'vuetify'
import { ZMap, type ZMapMarker, type ZMapRoute } from '@zeros/ui/map'
import { fleet, pointAt } from '@/data/logistics'

const { mdAndUp } = useDisplay()
const map = ref<InstanceType<typeof ZMap>>()
const listOpen = ref(false)
const active = ref<string | null>(fleet[0]!.id)

// Avance de cada vehículo (0–1); se anima para simular el seguimiento en vivo
const progress = reactive<Record<string, number>>(Object.fromEntries(fleet.map(v => [v.id, v.progress])))
const position = (id: string) => pointAt(fleet.find(v => v.id === id)!.route, progress[id]!)

// Marcador: camión dibujado con nuestro propio SVG
const truck = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>'
const markers = computed<ZMapMarker[]>(() => fleet.map((v) => {
  const [lat, lng] = position(v.id)
  return { id: v.id, lat, lng, title: v.id, active: v.id === active.value, html: `<span class="z-truck">${truck}</span>` }
}))
const routes = computed<ZMapRoute[]>(() => fleet.map(v => ({ id: v.id, points: v.route, color: v.id === active.value ? 'primary' : 'secondary' })))

function select(id: string, fly = true) {
  active.value = active.value === id && !fly ? null : id
  if (fly) {
    const [lat, lng] = position(id)
    map.value?.flyTo(lat, lng, 15)
  }
  if (!mdAndUp.value) listOpen.value = false
}
function toggle(id: string) {
  if (active.value === id) active.value = null
  else select(id)
}

let timer = 0
onMounted(() => {
  map.value?.fitRoutes()
  // Avanza un poco cada segundo; al llegar al destino vuelve a empezar
  timer = window.setInterval(() => {
    if (document.hidden) return
    for (const v of fleet) progress[v.id] = progress[v.id]! >= 1 ? 0 : Math.min(1, progress[v.id]! + 0.004)
  }, 1000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <VCard class="z-chat z-fleet">
    <aside class="z-chat__side z-fleet__side" :class="{ 'is-open': listOpen }">
      <div class="d-flex align-center justify-space-between px-5 pt-5 pb-2">
        <h5 class="text-h5">Flota</h5>
        <VBtn class="d-md-none" icon variant="text" color="default" size="small" aria-label="Cerrar lista" @click="listOpen = false"><VIcon icon="x" /></VBtn>
      </div>
      <div class="z-chat-side__scroll px-2 pb-4">
        <VExpansionPanels :model-value="active" variant="accordion" class="z-fleet__panels" @update:model-value="v => v ? select(v as string) : (active = null)">
          <VExpansionPanel v-for="v in fleet" :key="v.id" :value="v.id" elevation="0">
            <VExpansionPanelTitle>
              <span class="d-flex align-center ga-3">
                <VAvatar variant="tonal" :color="active === v.id ? 'primary' : 'secondary'" size="38"><VIcon icon="truck" size="22" /></VAvatar>
                <span>
                  <span class="d-block text-body-1 font-weight-medium text-high-emphasis">{{ v.id }}</span>
                  <span class="d-block text-body-2 text-medium-emphasis">{{ v.location }}</span>
                </span>
              </span>
            </VExpansionPanelTitle>
            <VExpansionPanelText>
              <div class="d-flex justify-space-between text-body-2 mb-1">
                <span class="text-high-emphasis">Proceso de entrega</span>
                <span>{{ Math.round(progress[v.id]! * 100) }}%</span>
              </div>
              <VProgressLinear :model-value="progress[v.id]! * 100" color="primary" height="6" rounded class="mb-5" />
              <ul class="z-route-steps">
                <li v-for="e in v.events" :key="e.title">
                  <VIcon :icon="e.icon" :color="e.color" size="20" />
                  <div>
                    <p class="text-overline mb-0" :class="`text-${e.color}`">{{ e.title }}</p>
                    <p class="text-body-1 text-high-emphasis mb-0">{{ e.person }}</p>
                    <p class="text-body-2 text-medium-emphasis mb-0">{{ e.date }}</p>
                  </div>
                </li>
              </ul>
            </VExpansionPanelText>
          </VExpansionPanel>
        </VExpansionPanels>
      </div>
    </aside>
    <Transition name="fade-transition">
      <div v-if="listOpen" class="z-chat__scrim d-md-none" @click="listOpen = false" />
    </Transition>

    <section class="z-chat__main z-fleet__map">
      <ZMap ref="map" :center="[-12.1, -77.02]" :zoom="13" :markers="markers" :routes="routes" @marker-click="id => toggle(id as string)" />
      <VBtn class="d-md-none z-fleet__toggle" prepend-icon="truck" @click="listOpen = true">Ver flota</VBtn>
    </section>
  </VCard>
</template>
