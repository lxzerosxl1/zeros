<script setup lang="ts">
import { onMounted, ref } from 'vue'

// Tarjeta con carga inicial: simula que trae datos al entrar
const initialLoading = ref(true)
onMounted(() => setTimeout(() => (initialLoading.value = false), 1600))

// Actualizar con llamada propia: llamas a `done()` cuando termina
const lastUpdate = ref(new Date())
function reload(done: () => void) {
  setTimeout(() => {
    lastUpdate.value = new Date()
    done()
  }, 1200)
}
const time = (d: Date) => d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

const removedCount = ref(0)
const actions = [
  { action: 'Contraer', icon: 'chevron-up', details: 'Oculta o muestra el contenido de la tarjeta.' },
  { action: 'Actualizar contenido', icon: 'refresh-cw', details: 'Muestra una capa de carga mientras se actualiza el contenido.' },
  { action: 'Quitar tarjeta', icon: 'x', details: 'Quita la tarjeta de la página con una transición.' },
]
</script>

<template>
  <h5 class="z-page-title">Actions Cards</h5>
  <VRow>
    <VCol cols="12">
      <ZCardActions title="Acciones de tarjeta" action-collapse action-refresh action-remove>
        <VTable class="text-no-wrap">
          <thead><tr><th>Acción</th><th>Ícono</th><th>Detalle</th></tr></thead>
          <tbody>
            <tr v-for="a in actions" :key="a.action">
              <td class="text-high-emphasis">{{ a.action }}</td>
              <td><VIcon :icon="a.icon" size="20" /></td>
              <td>{{ a.details }}</td>
            </tr>
          </tbody>
        </VTable>
      </ZCardActions>
    </VCol>

    <VCol cols="12" md="6">
      <ZCardActions v-model:loading="initialLoading" title="Carga inicial" action-refresh>
        <VCardText>
          <p>Con <code class="z-inline-code">v-model:loading</code> controlas la capa de carga desde tu código; útil mientras llegan los datos.</p>
          <p class="mb-0">Recarga la página para verlo otra vez.</p>
        </VCardText>
      </ZCardActions>
    </VCol>

    <VCol cols="12" md="6">
      <ZCardActions title="Contraíble" action-collapse>
        <VCardText>
          <p>Agrega la acción de contraer con la prop <code class="z-inline-code">action-collapse</code>.</p>
          <p class="mb-0">Haz clic en <VIcon icon="chevron-up" size="18" /> para verlo en acción.</p>
        </VCardText>
      </ZCardActions>
    </VCol>

    <VCol cols="12" md="6">
      <ZCardActions title="Actualizar contenido" action-refresh :on-refresh="reload">
        <VCardText>
          <p>Agrega la acción con <code class="z-inline-code">action-refresh</code> y escucha <code class="z-inline-code">@refresh</code>: la capa se quita cuando llamas a <code class="z-inline-code">done()</code>.</p>
          <p class="mb-0">Última actualización: <strong class="text-high-emphasis">{{ time(lastUpdate) }}</strong></p>
        </VCardText>
      </ZCardActions>
    </VCol>

    <VCol cols="12" md="6">
      <ZCardActions title="Quitar tarjeta" action-remove @remove="removedCount++">
        <VCardText>
          <p>Agrega la acción con <code class="z-inline-code">action-remove</code>; el evento <code class="z-inline-code">@remove</code> te avisa.</p>
          <p class="mb-0">Haz clic en <VIcon icon="x" size="18" /> para verlo en acción.</p>
        </VCardText>
      </ZCardActions>
    </VCol>

    <VCol cols="12" md="6">
      <ZCardActions title="Slots" action-collapse action-refresh action-remove>
        <template #before-actions>
          <VChip size="small" color="primary" variant="tonal" class="me-1">3 novedades</VChip>
        </template>
        <VCardText>
          <p><code class="z-inline-code">ZCardActions</code> también ofrece los slots <code class="z-inline-code">before-actions</code> y <code class="z-inline-code">after-actions</code>.</p>
          <p class="mb-0">Úsalos para agregar etiquetas o botones propios junto a las acciones.</p>
        </VCardText>
      </ZCardActions>
    </VCol>

    <VCol v-if="removedCount" cols="12">
      <p class="text-body-2 text-disabled mb-0">Tarjetas quitadas: {{ removedCount }}. Recarga la página para restaurarlas.</p>
    </VCol>
  </VRow>
</template>
