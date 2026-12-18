<script setup lang="ts">
import { reactive, ref } from 'vue'
import { requiredValidator } from '@zeros/ui'

/** Zonas de envío con sus tarifas. */
interface Rate { name: string; condition: string; price: string }
const zones = reactive([
  { name: 'Nacional', region: 'Perú', rates: [
    { name: 'Peso', condition: '5 kg – 10 kg', price: 'S/ 15' },
    { name: 'IGV', condition: '18 %', price: 'S/ 25' },
    { name: 'Aduanas', condition: '—', price: '—' },
  ] as Rate[] },
  { name: 'Internacional', region: 'América Latina', rates: [
    { name: 'Peso', condition: '5 kg – 10 kg', price: '$ 30' },
    { name: 'Impuestos', condition: '12 %', price: '$ 25' },
    { name: 'Aduanas', condition: 'Chile', price: '$ 49' },
  ] as Rate[] },
])

const dialog = ref(false)
const target = ref<typeof zones[number] | null>(null)
const draft = reactive<Rate>({ name: '', condition: '', price: '' })
const form = ref()
function openRate(z: typeof zones[number]) {
  target.value = z
  Object.assign(draft, { name: '', condition: '', price: '' })
  dialog.value = true
}
async function saveRate() {
  const { valid } = await form.value.validate()
  if (!valid || !target.value) return
  target.value.rates.push({ ...draft })
  dialog.value = false
}
const zoneDialog = ref(false)
const zoneDraft = reactive({ name: '', region: '' })
function saveZone() {
  if (!zoneDraft.name.trim()) return
  zones.push({ name: zoneDraft.name.trim(), region: zoneDraft.region.trim() || '—', rates: [] })
  Object.assign(zoneDraft, { name: '', region: '' })
  zoneDialog.value = false
}
</script>

<template>
  <ZCard title="Zonas de envío" subtitle="Define a dónde envías y cuánto cobras por el envío al pagar.">
    <template #append><VBtn variant="tonal" size="small" @click="zoneDialog = true">Crear zona</VBtn></template>
    <VCardText class="d-flex flex-column ga-8">
      <div v-for="z in zones" :key="z.name">
        <div class="d-flex align-center justify-space-between mb-3">
          <span class="d-flex align-center ga-3">
            <VAvatar variant="tonal" color="primary" size="38"><VIcon icon="map-pin" size="20" /></VAvatar>
            <span><span class="d-block text-body-1 text-high-emphasis font-weight-medium">{{ z.name }}</span><span class="text-body-2">{{ z.region }}</span></span>
          </span>
          <VBtn icon variant="text" color="default" size="small" :aria-label="`Eliminar zona ${z.name}`" @click="zones.splice(zones.indexOf(z), 1)"><VIcon icon="trash" size="20" /></VBtn>
        </div>
        <VTable class="z-bordered rounded" density="comfortable">
          <thead><tr><th>Tarifa</th><th>Condición</th><th>Precio</th><th class="text-end">Acciones</th></tr></thead>
          <tbody>
            <tr v-if="!z.rates.length"><td colspan="4" class="text-medium-emphasis">Sin tarifas todavía.</td></tr>
            <tr v-for="(r, i) in z.rates" :key="i">
              <td class="text-high-emphasis">{{ r.name }}</td><td>{{ r.condition }}</td><td>{{ r.price }}</td>
              <td class="text-end"><VBtn icon variant="text" color="default" size="small" :aria-label="`Eliminar tarifa ${r.name}`" @click="z.rates.splice(i, 1)"><VIcon icon="trash" size="18" /></VBtn></td>
            </tr>
          </tbody>
        </VTable>
        <VBtn variant="tonal" size="small" prepend-icon="plus" class="mt-3" @click="openRate(z)">Agregar tarifa</VBtn>
      </div>
    </VCardText>
  </ZCard>

  <ZDialog v-model="dialog" :title="`Nueva tarifa · ${target?.name ?? ''}`" size="sm">
    <VForm ref="form" class="d-flex flex-column ga-4" @submit.prevent="saveRate">
      <ZTextField v-model="draft.name" label="Nombre de la tarifa" :rules="[requiredValidator]" autofocus />
      <ZTextField v-model="draft.condition" label="Condición" placeholder="Ej.: 0 kg – 5 kg" />
      <ZTextField v-model="draft.price" label="Precio" :rules="[requiredValidator]" />
    </VForm>
    <template #actions>
      <VBtn variant="tonal" color="secondary" @click="dialog = false">Cancelar</VBtn>
      <VBtn @click="saveRate">Agregar</VBtn>
    </template>
  </ZDialog>
  <ZDialog v-model="zoneDialog" title="Nueva zona de envío" size="sm">
    <div class="d-flex flex-column ga-4">
      <ZTextField v-model="zoneDraft.name" label="Nombre de la zona" autofocus />
      <ZTextField v-model="zoneDraft.region" label="Países o regiones" />
    </div>
    <template #actions>
      <VBtn variant="tonal" color="secondary" @click="zoneDialog = false">Cancelar</VBtn>
      <VBtn :disabled="!zoneDraft.name.trim()" @click="saveZone">Crear</VBtn>
    </template>
  </ZDialog>
</template>
