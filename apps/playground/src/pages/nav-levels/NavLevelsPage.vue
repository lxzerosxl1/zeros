<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

/** Página de destino de los ítems de "Nav Levels": muestra en qué nivel del menú estás y cómo se configura. */
const route = useRoute()
const level = computed(() => String(route.params.level ?? '2.1'))
const path = computed(() => (level.value.startsWith('3') ? ['Nav Levels', 'Level 2.2', `Level ${level.value}`] : ['Nav Levels', `Level ${level.value}`]))
const code = `{
  title: 'Nav Levels',            // nivel 1: grupo
  icon: 'menu',
  children: [
    { title: 'Level 2.1', to: '/nav-levels/2.1' },   // nivel 2: enlace
    {
      title: 'Level 2.2',                            // nivel 2: subgrupo
      children: [
        { title: 'Level 3.1', to: '/nav-levels/3.1' }, // nivel 3
        { title: 'Level 3.2', to: '/nav-levels/3.2' },
      ],
    },
  ],
},
{ title: 'Disabled Menu', icon: 'eye-off', disabled: true },            // deshabilitado
{ title: 'Sitio externo', icon: 'globe', href: 'https://ejemplo.com' },  // abre otra pestaña`
</script>

<template>
  <VRow>
    <VCol cols="12" md="5">
      <VCard class="h-100">
        <VCardText class="text-center pa-8">
          <VAvatar size="72" color="primary" variant="tonal" class="mb-4"><VIcon icon="layers" size="36" /></VAvatar>
          <h4 class="text-h4 mb-2">Nivel {{ level }}</h4>
          <VBreadcrumbs :items="path" class="justify-center pa-0 mb-4" divider="›" />
          <p class="mb-0">El menú lateral de Zeros admite hasta <b>tres niveles</b>: grupo → subgrupo → enlace. Los grupos se abren solos cuando contienen la página actual.</p>
        </VCardText>
      </VCard>
    </VCol>
    <VCol cols="12" md="7">
      <VCard title="Configuración del menú" class="h-100">
        <VCardText>
          <p class="text-body-2">El menú se define con datos en <code>navigation/index.ts</code>:</p>
          <ZCodeBlock :code="code" lang="ts" />
        </VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>
