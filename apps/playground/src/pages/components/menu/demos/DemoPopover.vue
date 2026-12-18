<script setup lang="ts">
import { ref } from 'vue'
import avatar from '@/assets/images/avatars/avatar-4.svg'

const open = ref(false)
</script>

<template>
  <VMenu v-model="open" location="top" :close-on-content-click="false">
    <template #activator="{ props }">
      <VBtn v-bind="props">Menú como popover</VBtn>
    </template>

    <VCard max-width="300">
      <VList>
        <VListItem title="Camila Rojas" subtitle="Diseñadora de producto">
          <template #prepend>
            <VAvatar :image="avatar" />
          </template>
        </VListItem>
      </VList>
      <VDivider />
      <VCardText>
        Trabaja en el equipo de experiencia de usuario. Puedes guardarla en tus contactos
        o marcarla como favorita para encontrarla más rápido.
      </VCardText>
      <VCardActions>
        <VBtn icon="heart" variant="text" @click="open = false" />
        <VBtn icon="bookmark" variant="text" @click="open = false" />
        <VBtn icon="thumbs-down" variant="text" @click="open = false" />
      </VCardActions>
    </VCard>
  </VMenu>
</template>
