<script setup lang="ts">
import { ref, watch } from 'vue'
import { requiredValidator } from '@zeros/ui'
import { ZEditor } from '@zeros/ui/editor'
import { type KanbanTask, labelColor, labels, members } from '@/data/kanban'

/** Panel lateral para editar una tarea. Trabaja sobre una copia hasta "Guardar". */
const open = defineModel<boolean>({ required: true })
const props = defineProps<{ task: KanbanTask | null }>()
const emit = defineEmits<{ save: [task: KanbanTask]; remove: [task: KanbanTask] }>()

const draft = ref<KanbanTask | null>(null)
const files = ref<File[]>([])
const form = ref()
watch(() => [open.value, props.task], () => {
  if (open.value && props.task) {
    draft.value = JSON.parse(JSON.stringify(props.task))
    files.value = []
  }
}, { immediate: true })

async function save() {
  const { valid } = await form.value.validate()
  if (!valid || !draft.value) return
  draft.value.attachments += files.value.length
  emit('save', draft.value)
  open.value = false
}
</script>

<template>
  <VNavigationDrawer v-model="open" location="end" temporary width="400" class="z-kanban-drawer">
    <div class="d-flex align-center justify-space-between pa-5 pb-3">
      <h5 class="text-h5">Editar tarea</h5>
      <VBtn icon variant="text" color="default" size="small" aria-label="Cerrar" @click="open = false"><VIcon icon="x" /></VBtn>
    </div>
    <VDivider />
    <VForm v-if="draft" ref="form" class="pa-5 d-flex flex-column ga-5" @submit.prevent="save">
      <ZTextField v-model="draft.title" label="Título" :rules="[requiredValidator]" />
      <ZTextField v-model="draft.dueDate" label="Fecha de entrega" type="date" />
      <ZSelect v-model="draft.labels" :items="labels.map(l => l.name)" label="Etiquetas" multiple>
        <template #chip="{ internalItem }">
          <VChip :color="labelColor(internalItem.title)" size="small" label>{{ internalItem.title }}</VChip>
        </template>
      </ZSelect>
      <ZAutocomplete v-model="draft.members" :items="members" item-title="name" item-value="id" label="Asignada a" multiple chips closable-chips>
        <template #chip="{ props: chipProps, internalItem }">
          <VChip v-bind="chipProps" :prepend-avatar="internalItem.raw.image" :text="internalItem.raw.name" size="small" />
        </template>
        <template #item="{ props: itemProps, internalItem }">
          <VListItem v-bind="itemProps" :prepend-avatar="internalItem.raw.image" />
        </template>
      </ZAutocomplete>
      <ZFileInput v-model="files" label="Adjuntar archivos" multiple chips :hint="`${draft.attachments} adjuntos`" persistent-hint />
      <div>
        <p class="text-body-2 text-high-emphasis mb-2">Descripción</p>
        <ZEditor v-model="draft.description" placeholder="Agrega detalles de la tarea…" :min-height="120" />
      </div>
      <div class="d-flex ga-3">
        <VBtn type="submit">Guardar</VBtn>
        <VBtn variant="outlined" color="error" @click="emit('remove', task!); open = false">Eliminar</VBtn>
      </div>
    </VForm>
  </VNavigationDrawer>
</template>
