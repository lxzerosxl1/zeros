<script setup lang="ts">
import { ref } from 'vue'
import { people } from '@/data/profile'

const list = ref(people.map(p => ({ ...p })))
const statLabels = ['Proyectos', 'Tareas', 'Conexiones']
const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toLocaleString('es', { maximumFractionDigits: 1 })} mil` : String(n))
</script>

<template>
  <VRow>
    <VCol v-for="p in list" :key="p.name" cols="12" sm="6" lg="4">
      <VCard class="h-100 position-relative">
        <div class="position-absolute" style="inset-block-start: 8px; inset-inline-end: 8px;">
          <ZMoreMenu :items="['Compartir conexión', 'Bloquear conexión', 'Eliminar']" />
        </div>
        <VCardText class="text-center pt-8">
          <VAvatar :image="p.avatar" size="100" class="mb-4" />
          <h5 class="text-h5">{{ p.name }}</h5>
          <p class="mb-3">{{ p.role }}</p>
          <div class="d-flex justify-center flex-wrap ga-2 mb-5">
            <VChip v-for="[tag, color] in p.tags" :key="tag" size="small" variant="tonal" :color="color">{{ tag }}</VChip>
          </div>
          <div class="d-flex justify-space-around mb-6">
            <div v-for="(s, i) in p.stats" :key="i">
              <h5 class="text-h5">{{ fmt(s) }}</h5>
              <span class="text-body-2">{{ statLabels[i] }}</span>
            </div>
          </div>
          <div class="d-flex justify-center ga-3">
            <VBtn :prepend-icon="p.connected ? 'user-check' : 'user-plus'" :variant="p.connected ? 'flat' : 'outlined'" @click="p.connected = !p.connected">
              {{ p.connected ? 'Conectado' : 'Conectar' }}
            </VBtn>
            <VBtn icon variant="outlined" color="secondary" aria-label="Enviar mensaje" rounded="lg"><VIcon icon="mail" /></VBtn>
          </div>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>
