<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const general = ref(['updates'])
const options = [
  { value: 'updates', title: 'Notificaciones', subtitle: 'Avísame cuando haya actualizaciones de mis proyectos' },
  { value: 'sound', title: 'Sonido', subtitle: 'Reproducir un sonido al recibir mensajes' },
  { value: 'backup', title: 'Copia automática', subtitle: 'Guardar una copia de seguridad cada noche' },
]
</script>

<template>
  <VBtn @click="open = true">Abrir diálogo</VBtn>

  <VDialog v-model="open" fullscreen transition="dialog-bottom-transition" :scrim="false">
    <VCard>
      <VToolbar color="primary">
        <VBtn icon="x" variant="text" color="white" @click="open = false" />
        <VToolbarTitle>Configuración</VToolbarTitle>
        <VSpacer />
        <VBtn variant="text" color="white" @click="open = false">Guardar</VBtn>
      </VToolbar>

      <VList lines="two">
        <VListSubheader>Controles de usuario</VListSubheader>
        <VListItem title="Filtro de contenido" subtitle="Define qué tipo de contenido pueden ver los miembros del equipo" />
        <VListItem title="Contraseña" subtitle="Pedir contraseña para acciones importantes" />
      </VList>

      <VDivider />

      <VList v-model:selected="general" lines="two" select-strategy="leaf">
        <VListSubheader>General</VListSubheader>
        <VListItem v-for="o in options" :key="o.value" :value="o.value" :title="o.title" :subtitle="o.subtitle" :active="false">
          <template #prepend="{ isSelected }">
            <VListItemAction start>
              <ZCheckbox :model-value="isSelected" hide-details />
            </VListItemAction>
          </template>
        </VListItem>
      </VList>
    </VCard>
  </VDialog>
</template>
