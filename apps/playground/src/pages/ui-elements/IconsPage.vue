<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { lucideIconNames } from '@zeros/ui'

/**
 * Catálogo de los íconos de Zeros (Lucide). Busca, previsualiza el tamaño y color,
 * y haz clic en un ícono para copiar su código.
 */
const all = lucideIconNames()
const search = ref('')
const size = ref(24)
const color = ref<string>('default')
const colors = [
  { title: 'Predeterminado', value: 'default' },
  { title: 'Primario', value: 'primary' },
  { title: 'Éxito', value: 'success' },
  { title: 'Advertencia', value: 'warning' },
  { title: 'Error', value: 'error' },
  { title: 'Info', value: 'info' },
]

// Búsqueda sin tildes; "flecha arriba" también encuentra "arrow-up" gracias a un pequeño diccionario
const dict: Record<string, string> = {
  flecha: 'arrow', arriba: 'up', abajo: 'down', izquierda: 'left', derecha: 'right', casa: 'house', inicio: 'house',
  usuario: 'user', usuarios: 'users', correo: 'mail', buscar: 'search', calendario: 'calendar', reloj: 'clock',
  archivo: 'file', carpeta: 'folder', estrella: 'star', corazon: 'heart', candado: 'lock', llave: 'key',
  configuracion: 'settings', ajustes: 'settings', basura: 'trash', borrar: 'trash', editar: 'pencil', lapiz: 'pencil',
  carrito: 'cart', tarjeta: 'card', dinero: 'banknote', camion: 'truck', mapa: 'map', telefono: 'phone', celular: 'smartphone',
  camara: 'camera', imagen: 'image', foto: 'image', musica: 'music', video: 'video', nube: 'cloud', sol: 'sun', luna: 'moon',
  grafico: 'chart', mensaje: 'message', chat: 'message', campana: 'bell', escudo: 'shield', libro: 'book', copiar: 'copy',
  descargar: 'download', subir: 'upload', enlace: 'link', ojo: 'eye', mas: 'plus', menos: 'minus', cerrar: 'x', check: 'check',
}
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
const filtered = computed(() => {
  const words = plain(search.value).split(/\s+/).filter(Boolean).map(w => dict[w] ?? w)
  if (!words.length) return all
  const q = words.join('-')
  // Primero la coincidencia exacta, luego los que empiezan igual y después el resto (alfabético)
  const rank = (n: string) => (n === q ? 0 : n.startsWith(q) ? 1 : n.startsWith(words[0]!) ? 2 : 3)
  return all.filter(n => words.every(w => n.includes(w))).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
})

// Se muestran por bloques para no dibujar miles de íconos de golpe
const PAGE = 180
const shown = ref(PAGE)
watch(search, () => (shown.value = PAGE))
const visible = computed(() => filtered.value.slice(0, shown.value))

const selected = ref('house')
const snippet = computed(() => {
  const c = color.value === 'default' ? '' : ` color="${color.value}"`
  const s = size.value === 24 ? '' : ` size="${size.value}"`
  return `<VIcon icon="${selected.value}"${s}${c} />`
})
const usage = computed(() => [
  snippet.value,
  `<VBtn prepend-icon="${selected.value}">Botón</VBtn>`,
  `<ZTextField prepend-inner-icon="${selected.value}" />`,
].join('\n'))
const snack = ref(false)
async function pick(name: string) {
  selected.value = name
  try { await navigator.clipboard.writeText(snippet.value) } catch { /* sin permiso: queda visible abajo */ }
  snack.value = true
}
</script>

<template>
  <div>
    <VCard class="mb-6">
      <VCardText>
        <VRow align="center">
          <VCol cols="12" md="6">
            <ZTextField v-model="search" placeholder="Buscar íconos (en inglés o español: «flecha arriba», «user»…)" prepend-inner-icon="search" clearable aria-label="Buscar íconos" />
          </VCol>
          <VCol cols="7" md="3">
            <div class="text-body-2 mb-1">Tamaño: {{ size }} px</div>
            <VSlider v-model="size" :min="16" :max="40" :step="2" hide-details color="primary" aria-label="Tamaño del ícono" />
          </VCol>
          <VCol cols="5" md="3"><ZSelect v-model="color" :items="colors" label="Color" /></VCol>
        </VRow>
        <p class="text-body-2 mt-3 mb-0">
          {{ filtered.length.toLocaleString('es', { useGrouping: 'always' } as unknown as Intl.NumberFormatOptions) }} de
          {{ all.length.toLocaleString('es', { useGrouping: 'always' } as unknown as Intl.NumberFormatOptions) }} íconos · Haz clic en uno para copiar su código.
        </p>
      </VCardText>
    </VCard>

    <div v-if="visible.length" class="z-icon-grid" role="list">
      <VTooltip v-for="name in visible" :key="name" :text="name" location="top">
        <template #activator="{ props }">
          <button
            v-bind="props" type="button" role="listitem" class="z-icon-tile" :class="{ 'is-selected': name === selected }"
            :aria-label="`Copiar ícono ${name}`" @click="pick(name)"
          >
            <VIcon :icon="name" :size="size" :color="color === 'default' ? undefined : color" />
          </button>
        </template>
      </VTooltip>
    </div>
    <VCard v-else class="text-center pa-10">
      <VIcon icon="search-x" size="40" class="text-disabled mb-3" />
      <p class="mb-0">No encontramos íconos para «{{ search }}». Prueba con otra palabra en inglés.</p>
    </VCard>

    <div v-if="shown < filtered.length" class="text-center mt-6">
      <VBtn variant="tonal" @click="shown += PAGE">Mostrar más ({{ filtered.length - shown }} restantes)</VBtn>
    </div>

    <VCard class="mt-6" title="Cómo usarlos">
      <VCardText>
        <div class="d-flex align-center ga-4 mb-4">
          <VAvatar rounded size="56" color="primary" variant="tonal"><VIcon :icon="selected" size="28" /></VAvatar>
          <div>
            <div class="text-h6">{{ selected }}</div>
            <span class="text-body-2">Escribe el nombre en kebab-case en cualquier prop de ícono de Zeros.</span>
          </div>
        </div>
        <ZCodeBlock :code="usage" lang="vue" />`.replaceAll('&quot;', '&quot;'.length ? '\u0022' : '')" lang="vue" />
      </VCardText>
    </VCard>

    <VSnackbar v-model="snack" color="success" location="bottom end" :timeout="2000">Copiado: {{ snippet }}</VSnackbar>
  </div>
</template>
