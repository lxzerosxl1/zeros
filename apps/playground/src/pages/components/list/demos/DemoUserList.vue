<script setup lang="ts">
const images = Object.values(
  import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }),
)
const users = [
  { name: 'Ana Torres', status: 'En línea', color: 'success', time: 'hace 13 minutos' },
  { name: 'Luis Ramírez', status: 'Ausente', color: 'warning', time: 'hace 11 minutos' },
  { name: 'Jorge Díaz', status: 'Desconectado', color: 'secondary', time: 'hace 9 minutos' },
  { name: 'Camila Rojas', status: 'En reunión', color: 'error', time: 'hace 28 minutos' },
]
</script>

<template>
  <VList lines="two" border rounded>
    <template v-for="(u, i) in users" :key="u.name">
      <VDivider v-if="i" />
      <VListItem :title="u.name">
        <template #prepend>
          <VAvatar :image="images[i]" />
        </template>
        <template #subtitle>
          <div class="d-flex align-center ga-2 mt-1">
            <span class="z-status-dot" :class="`bg-${u.color}`" />
            <span>{{ u.status }}</span>
            <span class="text-caption text-disabled">{{ u.time }}</span>
          </div>
        </template>
        <template #append>
          <VBtn size="small">Agregar</VBtn>
        </template>
      </VListItem>
    </template>
  </VList>
</template>
