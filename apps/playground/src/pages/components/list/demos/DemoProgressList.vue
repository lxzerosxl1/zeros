<script setup lang="ts">
const skills = [
  { title: 'Diseño de interfaces y experiencia de usuario', icon: 'palette', color: 'info', value: 90 },
  { title: 'Desarrollo frontend con Vue y TypeScript', icon: 'code', color: 'primary', value: 75 },
  { title: 'Bases de datos y modelado de información', icon: 'database', color: 'success', value: 65 },
  { title: 'Seguridad y buenas prácticas', icon: 'shield-check', color: 'error', value: 80 },
  { title: 'Automatización y despliegue continuo', icon: 'rocket', color: 'warning', value: 60 },
]
</script>

<template>
  <VList lines="two" border rounded>
    <template v-for="(s, i) in skills" :key="s.title">
      <VDivider v-if="i" />
      <VListItem :title="s.title">
        <template #prepend>
          <VAvatar size="36" rounded variant="tonal" :color="s.color" :icon="s.icon" />
        </template>
        <VProgressLinear :model-value="s.value" :color="s.color" height="6" rounded class="mt-2" />
      </VListItem>
    </template>
  </VList>
</template>
