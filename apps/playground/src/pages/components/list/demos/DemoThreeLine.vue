<script setup lang="ts">
const images = Object.values(
  import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }),
)
const messages = [
  { title: '¿Almorzamos el sábado?', from: 'Ana Torres', text: 'Estaré por tu barrio haciendo unas compras. ¿Te animas a almorzar y ponernos al día?' },
  { title: 'Parrillada de verano', from: 'para Luis, Jorge y Camila', text: 'Me encantaría ir, pero ese fin de semana viajo fuera de la ciudad. ¡Guárdenme un plato!' },
  { title: 'Viaje a Cusco', from: 'Sofía Paredes', text: '¿Tienes recomendaciones de lugares para visitar? Es mi primera vez y quiero aprovechar al máximo.' },
  { title: 'Regalo de cumpleaños', from: 'Mateo Ríos', text: '¿Alguna idea de qué regalarle a Valeria? Estaba pensando en un libro o una experiencia.' },
]
</script>

<template>
  <VList lines="three">
    <VListSubheader>Hoy</VListSubheader>
    <template v-for="(m, i) in messages" :key="m.title">
      <VDivider v-if="i" inset />
      <VListItem :title="m.title">
        <template #prepend>
          <VAvatar :image="images[i]" />
        </template>
        <template #subtitle>
          <span class="text-primary">{{ m.from }}</span> — {{ m.text }}
        </template>
      </VListItem>
    </template>
  </VList>
</template>
