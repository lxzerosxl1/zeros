<script setup lang="ts">
import { ref } from 'vue'
import { teams } from '@/data/profile'

const liked = ref<Record<string, boolean>>({})
</script>

<template>
  <VRow>
    <VCol v-for="t in teams" :key="t.name" cols="12" md="6" lg="4">
      <VCard class="h-100">
        <VCardItem>
          <template #prepend>
            <VAvatar :color="t.color" variant="tonal" size="38" rounded><VIcon :icon="t.icon" size="22" /></VAvatar>
          </template>
          <VCardTitle>{{ t.name }}</VCardTitle>
          <template #append>
            <VBtn icon variant="text" size="small" :color="liked[t.name] ? 'error' : 'default'" :aria-label="liked[t.name] ? 'Quitar de favoritos' : 'Agregar a favoritos'" @click="liked[t.name] = !liked[t.name]">
              <VIcon icon="heart" :class="{ 'z-filled': liked[t.name] }" />
            </VBtn>
            <ZMoreMenu :items="['Renombrar equipo', 'Ver detalles', 'Agregar a favoritos', 'Eliminar equipo']" />
          </template>
        </VCardItem>
        <VCardText>
          <p class="mb-5">{{ t.text }}</p>
          <div class="d-flex align-center flex-wrap ga-2">
            <ZAvatarGroup :items="t.members" :max="4" size="32" :tooltip="false" />
            <VSpacer />
            <VChip v-for="[tag, color] in t.tags" :key="tag" size="small" variant="tonal" :color="color">{{ tag }}</VChip>
          </div>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>
