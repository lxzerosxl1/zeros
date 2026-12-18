<script setup lang="ts">
import { computed } from 'vue'
import { type KanbanTask, labelColor, members } from '@/data/kanban'

const props = defineProps<{ task: KanbanTask }>()
const emit = defineEmits<{ open: []; duplicate: []; remove: [] }>()

const assigned = computed(() => props.task.members
  .map(id => members.find(m => m.id === id))
  .filter(m => !!m)
  .map(m => ({ image: m!.image, title: m!.name })))

const menu = [
  { title: 'Editar', value: 'open', icon: 'pencil' },
  { title: 'Duplicar', value: 'duplicate', icon: 'copy' },
  { title: 'Eliminar', value: 'remove', icon: 'trash' },
]
function onMenu(v: string | number) {
  if (v === 'open') emit('open')
  else if (v === 'duplicate') emit('duplicate')
  else emit('remove')
}
</script>

<template>
  <VCard class="z-kanban-card" role="button" :aria-label="`Abrir tarea ${task.title}`" @click="emit('open')">
    <VCardText>
      <div class="d-flex align-start justify-space-between ga-2">
        <div class="d-flex flex-wrap ga-2">
          <VChip v-for="l in task.labels" :key="l" :color="labelColor(l)" size="small" label>{{ l }}</VChip>
        </div>
        <div class="me-n2 mt-n1" @click.stop>
          <ZMoreMenu :items="menu" @select="onMenu" />
        </div>
      </div>
      <img v-if="task.image" :src="task.image" alt="" class="z-kanban-card__image" draggable="false">
      <p class="text-body-1 text-high-emphasis mb-0">{{ task.title }}</p>
      <div class="d-flex align-center justify-space-between">
        <div class="z-kanban-card__meta">
          <span v-if="task.attachments"><VIcon icon="paperclip" size="16" />{{ task.attachments }}</span>
          <span v-if="task.comments"><VIcon icon="message-circle" size="16" />{{ task.comments }}</span>
        </div>
        <ZAvatarGroup :items="assigned" :max="3" size="30" />
      </div>
    </VCardText>
  </VCard>
</template>
